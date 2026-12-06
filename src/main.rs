mod models;
mod storage;

use axum::{
    extract::State,
    http::{header, StatusCode},
    response::{Html, IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use models::{ClubInfo, ContatoRequest, ErrorResponse, InscricaoRequest, SubmissionResponse};
use serde_json::json;
use std::net::SocketAddr;
use std::path::PathBuf;
use tower_http::{
    compression::CompressionLayer,
    services::ServeDir,
    trace::TraceLayer,
};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[derive(Clone)]
pub struct AppState {
    pub data_dir: PathBuf,
}

impl Default for AppState {
    fn default() -> Self {
        Self {
            data_dir: PathBuf::from("data"),
        }
    }
}

pub fn build_app(state: AppState) -> Router {
    Router::new()
        .route("/api/health", get(health_handler))
        .route("/api/club-info", get(club_info_handler))
        .route("/api/inscricao", post(inscricao_handler))
        .route("/api/contato", post(contato_handler))
        .route("/sitemap.xml", get(sitemap_handler))
        .route("/", get(spa_handler))
        .route("/index.html", get(spa_handler))
        .route("/inicio.html", get(spa_handler))
        .route("/inscricao", get(spa_handler))
        .route("/inscricao.html", get(spa_handler))
        .route("/contato", get(spa_handler))
        .route("/contato.html", get(spa_handler))
        .nest_service("/images", ServeDir::new("static/images"))
        .nest_service("/static", ServeDir::new("static"))
        .layer(CompressionLayer::new())
        .layer(TraceLayer::new_for_http())
        .with_state(state)
}

async fn health_handler() -> Json<serde_json::Value> {
    Json(json!({
        "status": "ok",
        "service": "wolfmc-web"
    }))
}

async fn club_info_handler() -> Json<ClubInfo> {
    Json(ClubInfo::default())
}

async fn inscricao_handler(
    State(state): State<AppState>,
    Json(payload): Json<InscricaoRequest>,
) -> Response {
    if let Err(err) = payload.validate() {
        return (
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                ok: false,
                error: err,
            }),
        )
            .into_response();
    }

    let protocol = storage::generate_protocol("INS");
    let target = state.data_dir.join("inscricoes.jsonl");

    if let Err(err) = storage::append_jsonl(&target, &protocol, &payload).await {
        tracing::error!("Erro ao salvar inscrição: {err}");
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(ErrorResponse {
                ok: false,
                error: "Não foi possível registrar a sua inscrição agora. Tente novamente mais tarde."
                    .to_string(),
            }),
        )
            .into_response();
    }

    tracing::info!(protocol = %protocol, nome = %payload.nome, "Nova inscrição recebida");

    (
        StatusCode::CREATED,
        Json(SubmissionResponse {
            ok: true,
            protocol,
            message: "Obrigado! A sua inscrição foi registrada com sucesso. Aguarde o nosso contato para entrevista.".to_string(),
        }),
    )
        .into_response()
}

async fn contato_handler(
    State(state): State<AppState>,
    Json(payload): Json<ContatoRequest>,
) -> Response {
    if let Err(err) = payload.validate() {
        return (
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                ok: false,
                error: err,
            }),
        )
            .into_response();
    }

    let protocol = storage::generate_protocol("CNT");
    let target = state.data_dir.join("contatos.jsonl");

    if let Err(err) = storage::append_jsonl(&target, &protocol, &payload).await {
        tracing::error!("Erro ao salvar contato: {err}");
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(ErrorResponse {
                ok: false,
                error: "Não foi possível enviar a sua mensagem agora. Tente novamente mais tarde."
                    .to_string(),
            }),
        )
            .into_response();
    }

    tracing::info!(protocol = %protocol, nome = %payload.nome, "Nova mensagem de contato recebida");

    (
        StatusCode::CREATED,
        Json(SubmissionResponse {
            ok: true,
            protocol,
            message: "Obrigado! A sua mensagem foi enviada com sucesso.".to_string(),
        }),
    )
        .into_response()
}

async fn sitemap_handler() -> Response {
    let xml = r#"<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://wolfmotoclube.com.br/inicio.html</loc>
        <lastmod>2026-12-06T00:00:00-03:00</lastmod>
    </url>
    <url>
        <loc>https://wolfmotoclube.com.br/index.html</loc>
        <lastmod>2026-12-06T00:00:00-03:00</lastmod>
    </url>
    <url>
        <loc>https://wolfmotoclube.com.br/inscricao.html</loc>
        <lastmod>2026-12-06T00:00:00-03:00</lastmod>
    </url>
    <url>
        <loc>https://wolfmotoclube.com.br/contato.html</loc>
        <lastmod>2026-12-06T00:00:00-03:00</lastmod>
    </url>
</urlset>"#;

    (
        StatusCode::OK,
        [(header::CONTENT_TYPE, "application/xml; charset=utf-8")],
        xml,
    )
        .into_response()
}

async fn spa_handler() -> Response {
    match tokio::fs::read_to_string("static/index.html").await {
        Ok(html) => Html(html).into_response(),
        Err(err) => {
            tracing::error!("Erro ao ler static/index.html: {err}");
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Erro ao carregar a interface do Wolf Motorcycle Club.",
            )
                .into_response()
        }
    }
}

#[tokio::main]
async fn main() {
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "wolfmc_web=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let host = std::env::var("HOST").unwrap_or_else(|_| "127.0.0.1".to_string());
    let port: u16 = std::env::var("PORT")
        .ok()
        .and_then(|v| v.parse().ok())
        .unwrap_or(5003);

    let addr: SocketAddr = format!("{host}:{port}")
        .parse()
        .expect("Endereço HOST:PORT inválido");

    let app = build_app(AppState::default());

    tracing::info!("Wolf Motorcycle Club server rodando em http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("Falha ao abrir porta TCP");

    axum::serve(listener, app)
        .await
        .expect("Erro fatal no servidor HTTP");
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::Request;
    use http_body_util::BodyExt;
    use tower::ServiceExt;

    fn test_state(name: &str) -> AppState {
        let dir = std::env::temp_dir().join(format!("wolfmc_test_{name}_{}", uuid::Uuid::new_v4()));
        AppState { data_dir: dir }
    }

    #[tokio::test]
    async fn health_and_club_info_and_sitemap_work() {
        let state = test_state("info");
        let app = build_app(state.clone());

        let res = app
            .clone()
            .oneshot(Request::builder().uri("/api/health").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK);
        let bytes = res.into_body().collect().await.unwrap().to_bytes();
        let json: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(json["status"], "ok");

        let res = app
            .clone()
            .oneshot(Request::builder().uri("/api/club-info").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK);
        let bytes = res.into_body().collect().await.unwrap().to_bytes();
        let club: ClubInfo = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(club.name, "Wolf Motorcycle Club");
        assert_eq!(club.founded_year, 2014);

        let res = app
            .oneshot(Request::builder().uri("/sitemap.xml").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK);
        let ct = res.headers().get(header::CONTENT_TYPE).unwrap().to_str().unwrap();
        assert!(ct.contains("application/xml"));
        let bytes = res.into_body().collect().await.unwrap().to_bytes();
        let body = String::from_utf8_lossy(&bytes);
        assert!(body.contains("inscricao.html"));
        assert!(body.contains("contato.html"));

        let _ = std::fs::remove_dir_all(state.data_dir);
    }

    #[tokio::test]
    async fn post_inscricao_valid_and_invalid() {
        let state = test_state("inscricao");
        let app = build_app(state.clone());

        let valid_body = json!({
            "nome": "Carlos Andrade",
            "email": "carlos@exemplo.com",
            "data_nascimento": "22/08/1988",
            "cpf": "123.456.789-00",
            "telefone": "(71) 99123-4567",
            "tempo_habilitacao": 7,
            "sem_habilitacao": false,
            "motocicleta": "Triumph Bonneville T120",
            "porque_ser_wolf": "Busco irmandade verdadeira na estrada.",
            "aceita_armazenar": true,
            "ciente": true
        });

        let res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/inscricao")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(valid_body.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::CREATED);
        let bytes = res.into_body().collect().await.unwrap().to_bytes();
        let resp: SubmissionResponse = serde_json::from_slice(&bytes).unwrap();
        assert!(resp.ok);
        assert!(resp.protocol.starts_with("WMC-INS-"));

        let invalid_body = json!({
            "nome": "Carlos Andrade",
            "email": "invalido",
            "data_nascimento": "22/08/1988",
            "cpf": "123",
            "telefone": "(71) 99123-4567",
            "tempo_habilitacao": 7,
            "sem_habilitacao": false,
            "motocicleta": "Triumph",
            "porque_ser_wolf": "Teste",
            "aceita_armazenar": true,
            "ciente": true
        });

        let res = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/inscricao")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(invalid_body.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::BAD_REQUEST);

        let _ = std::fs::remove_dir_all(state.data_dir);
    }

    #[tokio::test]
    async fn post_contato_valid() {
        let state = test_state("contato");
        let app = build_app(state.clone());

        let body = json!({
            "nome": "Lucas Mendes",
            "email": "lucas@exemplo.com",
            "whatsapp": "(71) 98765-4321",
            "mensagem": "Qual o horário do Open Covil?"
        });

        let res = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/contato")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(body.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::CREATED);
        let bytes = res.into_body().collect().await.unwrap().to_bytes();
        let resp: SubmissionResponse = serde_json::from_slice(&bytes).unwrap();
        assert!(resp.ok);
        assert!(resp.protocol.starts_with("WMC-CNT-"));

        let _ = std::fs::remove_dir_all(state.data_dir);
    }
}
