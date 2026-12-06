use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AddressInfo {
    pub street: String,
    pub neighborhood: String,
    pub city: String,
    pub state: String,
    pub cep: String,
    pub full_line: String,
    pub maps_embed_url: String,
    pub maps_link_url: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct EventInfo {
    pub title: String,
    pub subtitle: String,
    pub date_label: String,
    pub location: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ValueItem {
    pub id: String,
    pub title: String,
    pub description: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SocialLinks {
    pub facebook: String,
    pub instagram: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ClubInfo {
    pub name: String,
    pub short_name: String,
    pub motto: String,
    pub support_number: String,
    pub founded_year: u16,
    pub founded_city: String,
    pub covil_year: u16,
    pub previous_hq: String,
    pub about_summary: String,
    pub covil_summary: String,
    pub address: AddressInfo,
    pub next_event: EventInfo,
    pub values: Vec<ValueItem>,
    pub amenities: Vec<String>,
    pub socials: SocialLinks,
    pub copyright: String,
}

impl Default for ClubInfo {
    fn default() -> Self {
        Self {
            name: "Wolf Motorcycle Club".to_string(),
            short_name: "Wolf MC".to_string(),
            motto: "WFFW".to_string(),
            support_number: "23".to_string(),
            founded_year: 2014,
            founded_city: "Salvador-BA".to_string(),
            covil_year: 2019,
            previous_hq: "Sede Vale dos Lagos".to_string(),
            about_summary: "O Wolf Motorcycle Club nasceu em Salvador-BA, no ano de 2014, e segue as linhas tradicionais do motociclismo internacional, prezando valores como irmandade, lealdade, disciplina, família e, claro, a vida sobre uma motocicleta.".to_string(),
            covil_summary: "Após 3 anos na primeira sede do Wolf Moto Clube, conhecida como Sede Vale dos Lagos, em 2019 inauguramos a sede atual, o nosso Covil. Localizada na praia de Ipitanga, nossa sede oferece a infraestrutura completa para os integrantes e visitantes com segurança, estacionamento privativo, sinuca, o bom rock 'n roll e a venda de comidas gostosas e bebidas geladas.".to_string(),
            address: AddressInfo {
                street: "Rua Walter da Silva Maia, 442".to_string(),
                neighborhood: "Ipitanga".to_string(),
                city: "Lauro de Freitas".to_string(),
                state: "BA".to_string(),
                cep: "42706-740".to_string(),
                full_line: "Rua Walter da Silva Maia, 442 - Ipitanga, Lauro de Freitas - BA".to_string(),
                maps_embed_url: "https://maps.google.com/maps?output=embed&q=Rua%20Walter%20da%20Silva%20Maia%2C%20442%2C%20Ipitanga%2C%20Lauro%20de%20Freitas%20-%20BA&z=15&t=m".to_string(),
                maps_link_url: "https://www.google.com/maps/search/?api=1&query=Rua+Walter+da+Silva+Maia+442+Ipitanga+Lauro+de+Freitas+BA".to_string(),
            },
            next_event: EventInfo {
                title: "Open Covil".to_string(),
                subtitle: "Aniversário do Presidente".to_string(),
                date_label: "14/03 - A partir das 13H".to_string(),
                location: "Covil Wolf MC • Ipitanga".to_string(),
            },
            values: vec![
                ValueItem {
                    id: "irmandade".to_string(),
                    title: "Irmandade".to_string(),
                    description: "União verdadeira dentro e fora das estradas, sustentada pelo respeito mútuo e pela sigla WFFW.".to_string(),
                },
                ValueItem {
                    id: "lealdade".to_string(),
                    title: "Lealdade".to_string(),
                    description: "Compromisso inabalável com o clube, com as cores do brasão e com cada irmão de estrada.".to_string(),
                },
                ValueItem {
                    id: "disciplina".to_string(),
                    title: "Disciplina".to_string(),
                    description: "Conduta alinhada às linhas tradicionais do motociclismo internacional e à hierarquia do motoclube.".to_string(),
                },
                ValueItem {
                    id: "familia".to_string(),
                    title: "Família".to_string(),
                    description: "O Covil é casa aberta para fortalecer laços familiares, amigos e a vida sobre duas rodas.".to_string(),
                },
            ],
            amenities: vec![
                "Segurança".to_string(),
                "Estacionamento Privativo".to_string(),
                "Sinuca".to_string(),
                "Bom Rock 'n Roll".to_string(),
                "Comidas & Bebidas Geladas".to_string(),
            ],
            socials: SocialLinks {
                facebook: "https://facebook.com/wolfmotoclube".to_string(),
                instagram: "https://instagram.com/wolfmotoclube".to_string(),
            },
            copyright: "Wolf Motorcycle Club, a sigla WFFW e os Brasões são marcas registradas. © 2014 - 2026".to_string(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct InscricaoRequest {
    pub nome: String,
    pub email: String,
    pub data_nascimento: String,
    pub cpf: String,
    pub telefone: String,
    #[serde(default)]
    pub tempo_habilitacao: u8,
    #[serde(default)]
    pub sem_habilitacao: bool,
    pub motocicleta: String,
    pub porque_ser_wolf: String,
    pub aceita_armazenar: bool,
    pub ciente: bool,
}

impl InscricaoRequest {
    /// Validates all required fields, email format, 11-digit CPF, and legal consents.
    pub fn validate(&self) -> Result<(), String> {
        if self.nome.trim().is_empty() {
            return Err("Informe o seu nome completo.".to_string());
        }
        if !is_valid_email(&self.email) {
            return Err("Informe um endereço de email válido.".to_string());
        }
        if self.data_nascimento.trim().is_empty() {
            return Err("Informe a sua data de nascimento.".to_string());
        }
        let cpf_digits: String = self.cpf.chars().filter(|c| c.is_ascii_digit()).collect();
        if cpf_digits.len() != 11 {
            return Err("O CPF deve conter 11 dígitos numéricos.".to_string());
        }
        let phone_digits: String = self.telefone.chars().filter(|c| c.is_ascii_digit()).collect();
        if phone_digits.len() < 10 {
            return Err("Informe um telefone com DDD válido.".to_string());
        }
        if self.motocicleta.trim().is_empty() {
            return Err("Informe a marca e o modelo da sua motocicleta.".to_string());
        }
        if self.porque_ser_wolf.trim().is_empty() {
            return Err("Conte-nos por que você deseja ser um Wolf.".to_string());
        }
        if !self.aceita_armazenar {
            return Err("É necessário autorizar o armazenamento dos dados pessoais e de contato.".to_string());
        }
        if !self.ciente {
            return Err("Confirme que está ciente dos termos de avaliação do clube.".to_string());
        }
        Ok(())
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ContatoRequest {
    pub nome: String,
    pub email: String,
    pub whatsapp: String,
    pub mensagem: String,
}

impl ContatoRequest {
    /// Validates contact fields before saving.
    pub fn validate(&self) -> Result<(), String> {
        if self.nome.trim().is_empty() {
            return Err("Informe o seu nome.".to_string());
        }
        if !is_valid_email(&self.email) {
            return Err("Informe um endereço de email válido.".to_string());
        }
        let phone_digits: String = self.whatsapp.chars().filter(|c| c.is_ascii_digit()).collect();
        if phone_digits.len() < 10 {
            return Err("Informe um WhatsApp/telefone com DDD válido.".to_string());
        }
        if self.mensagem.trim().is_empty() {
            return Err("Escreva a sua mensagem antes de enviar.".to_string());
        }
        Ok(())
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SubmissionResponse {
    pub ok: bool,
    pub protocol: String,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ErrorResponse {
    pub ok: bool,
    pub error: String,
}

fn is_valid_email(email: &str) -> bool {
    let trimmed = email.trim();
    if let Some((local, domain)) = trimmed.split_once('@') {
        !local.is_empty() && domain.contains('.') && !domain.starts_with('.') && !domain.ends_with('.')
    } else {
        false
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample_inscricao() -> InscricaoRequest {
        InscricaoRequest {
            nome: "João Silva".to_string(),
            email: "joao@wolfmotoclube.com.br".to_string(),
            data_nascimento: "10/05/1990".to_string(),
            cpf: "123.456.789-01".to_string(),
            telefone: "(71) 99999-8888".to_string(),
            tempo_habilitacao: 5,
            sem_habilitacao: false,
            motocicleta: "Harley-Davidson Iron 883".to_string(),
            porque_ser_wolf: "Admiro a irmandade e disciplina do clube.".to_string(),
            aceita_armazenar: true,
            ciente: true,
        }
    }

    #[test]
    fn valid_inscricao_passes() {
        assert!(sample_inscricao().validate().is_ok());
    }

    #[test]
    fn invalid_cpf_fails_inscricao() {
        let mut req = sample_inscricao();
        req.cpf = "123.456".to_string();
        assert!(req.validate().is_err());
    }

    #[test]
    fn missing_consent_fails_inscricao() {
        let mut req = sample_inscricao();
        req.aceita_armazenar = false;
        assert!(req.validate().is_err());

        let mut req2 = sample_inscricao();
        req2.ciente = false;
        assert!(req2.validate().is_err());
    }

    #[test]
    fn valid_contato_passes() {
        let req = ContatoRequest {
            nome: "Maria".to_string(),
            email: "maria@exemplo.com".to_string(),
            whatsapp: "(71) 98888-7777".to_string(),
            mensagem: "Gostaria de visitar o Covil no próximo evento.".to_string(),
        };
        assert!(req.validate().is_ok());
    }

    #[test]
    fn invalid_email_fails_contato() {
        let req = ContatoRequest {
            nome: "Maria".to_string(),
            email: "email-invalido".to_string(),
            whatsapp: "(71) 98888-7777".to_string(),
            mensagem: "Olá".to_string(),
        };
        assert!(req.validate().is_err());
    }
}
