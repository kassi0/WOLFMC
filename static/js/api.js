export const DEFAULT_CLUB_INFO = {
  name: "Wolf Motorcycle Club",
  short_name: "Wolf MC",
  motto: "WFFW",
  support_number: "23",
  founded_year: 2014,
  founded_city: "Salvador-BA",
  covil_year: 2019,
  previous_hq: "Sede Vale dos Lagos",
  about_summary:
    "O Wolf Motorcycle Club nasceu em Salvador-BA, no ano de 2014, e segue as linhas tradicionais do motociclismo internacional, prezando valores como irmandade, lealdade, disciplina, família e, claro, a vida sobre uma motocicleta.",
  covil_summary:
    "Após 3 anos na primeira sede do Wolf Moto Clube, conhecida como Sede Vale dos Lagos, em 2019 inauguramos a sede atual, o nosso Covil. Localizada na praia de Ipitanga, nossa sede oferece a infraestrutura completa para os integrantes e visitantes com segurança, estacionamento privativo, sinuca, o bom rock 'n roll e a venda de comidas gostosas e bebidas geladas.",
  address: {
    street: "Rua Walter da Silva Maia, 442",
    neighborhood: "Ipitanga",
    city: "Lauro de Freitas",
    state: "BA",
    cep: "42706-740",
    full_line: "Rua Walter da Silva Maia, 442 - Ipitanga, Lauro de Freitas - BA",
    maps_embed_url:
      "https://maps.google.com/maps?output=embed&q=Rua%20Walter%20da%20Silva%20Maia%2C%20442%2C%20Ipitanga%2C%20Lauro%20de%20Freitas%20-%20BA&z=15&t=m",
    maps_link_url:
      "https://www.google.com/maps/search/?api=1&query=Rua+Walter+da+Silva+Maia+442+Ipitanga+Lauro+de+Freitas+BA",
  },
  next_event: {
    title: "Open Covil",
    subtitle: "Aniversário do Presidente",
    date_label: "14/03 - A partir das 13H",
    location: "Covil Wolf MC • Ipitanga",
  },
  values: [
    {
      id: "irmandade",
      title: "Irmandade",
      description:
        "União verdadeira dentro e fora das estradas, sustentada pelo respeito mútuo e pela sigla WFFW.",
    },
    {
      id: "lealdade",
      title: "Lealdade",
      description:
        "Compromisso inabalável com o clube, com as cores do brasão e com cada irmão de estrada.",
    },
    {
      id: "disciplina",
      title: "Disciplina",
      description:
        "Conduta alinhada às linhas tradicionais do motociclismo internacional e à hierarquia do motoclube.",
    },
    {
      id: "familia",
      title: "Família",
      description:
        "O Covil é casa aberta para fortalecer laços familiares, amigos e a vida sobre duas rodas.",
    },
  ],
  amenities: [
    "Segurança",
    "Estacionamento Privativo",
    "Sinuca",
    "Bom Rock 'n Roll",
    "Comidas & Bebidas Geladas",
  ],
  socials: {
    facebook: "https://facebook.com/wolfmotoclube",
    instagram: "https://instagram.com/wolfmotoclube",
  },
  copyright:
    "Wolf Motorcycle Club, a sigla WFFW e os Brasões são marcas registradas. © 2014 - 2026",
};

export async function fetchClubInfo() {
  try {
    const res = await fetch("/api/club-info", {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return DEFAULT_CLUB_INFO;
    return await res.json();
  } catch {
    return DEFAULT_CLUB_INFO;
  }
}

async function postJson(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Não foi possível enviar a sua solicitação.");
  }
  return data;
}

export function submitInscricao(payload) {
  return postJson("/api/inscricao", payload);
}

export function submitContato(payload) {
  return postJson("/api/contato", payload);
}

export function maskCpf(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

export function maskPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function maskDate(value) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
