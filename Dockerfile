# syntax=docker/dockerfile:1

FROM rust:1-bookworm AS builder
WORKDIR /app

# Cache de dependencias antes de copiar o codigo-fonte real
COPY Cargo.toml Cargo.lock ./
RUN mkdir -p src && echo "fn main() {}" > src/main.rs && cargo build --release && rm -rf src

# Compila o binario final em modo release
COPY src ./src
RUN touch src/main.rs && cargo build --release

FROM debian:bookworm-slim AS runtime
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --system --create-home --home-dir /app wolfmc

COPY --from=builder /app/target/release/wolfmc-web /app/wolfmc-web
COPY static ./static

RUN mkdir -p /app/data && chown -R wolfmc:wolfmc /app

ENV HOST=0.0.0.0 \
    PORT=5003 \
    RUST_LOG=wolfmc_web=info,tower_http=info

EXPOSE 5003

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD curl -fsS "http://127.0.0.1:${PORT:-5003}/api/health" || exit 1

USER wolfmc
CMD ["/app/wolfmc-web"]
