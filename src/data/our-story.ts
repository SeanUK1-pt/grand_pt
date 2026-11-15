import type { LocalizedText } from "./localized-text";

// DRAFT / PLACEHOLDER copy — written by Claude as a starting point for the
// Our Story page, not approved marketing copy. Replace with Algarve Boat
// Group's own account before this page goes live.
export const ourStory: {
  heading: LocalizedText;
  lead: LocalizedText;
  paragraphs: LocalizedText[];
} = {
  heading: {
    en: "Our story",
    pt: "A nossa história",
  },
  lead: {
    en: "Algarve Boat Group is the authorised Grand Boats dealer for Portugal.",
    pt: "A Algarve Boat Group é o representante autorizado da Grand Boats em Portugal.",
  },
  paragraphs: [
    {
      en: "We brought Grand Boats to the Algarve because we wanted to sell a RIB we'd genuinely stand behind — hand-laid hulls, Hypalon tubes, and a build quality that holds up against the conditions this coast actually produces. Grand has been building boats in Ukraine for over two decades, and it shows in the detail: the way a console sits, the finish on a tube, the fit of a hatch.",
      pt: "Trouxemos a Grand Boats para o Algarve porque queríamos vender um RIB em que genuinamente acreditássemos — cascos laminados à mão, tubos em Hypalon e uma qualidade de construção que resiste às condições reais desta costa. A Grand constrói barcos na Ucrânia há mais de duas décadas, e isso nota-se no detalhe: na forma como uma consola assenta, no acabamento de um tubo, no ajuste de uma escotilha.",
    },
    {
      en: "We're based at Marina de Lagos, in the heart of the Algarve, and we work with owners across Portugal — from first tenders for a weekend boat to flagship cruisers bought to be lived aboard. Every model that comes through us is one we'd choose for our own family, in our own harbour.",
      pt: "Estamos sediados na Marina de Lagos, no coração do Algarve, e trabalhamos com proprietários em todo o país — desde o primeiro tender para um barco de fim de semana até embarcações topo de gama compradas para se viver a bordo. Cada modelo que passa por nós é um que escolheríamos para a nossa própria família, no nosso próprio porto.",
    },
    {
      en: "If you're weighing up a Grand model, we'd rather talk it through properly than sell you the wrong boat — get in touch and we'll help you find the right one.",
      pt: "Se está a ponderar um modelo Grand, preferimos conversar como deve ser do que vender-lhe o barco errado — contacte-nos e ajudamo-lo a encontrar o modelo certo.",
    },
  ],
};

// Grand's 25th anniversary (2026). Facts and the quote are from Grand's
// anniversary press release (November 2026), shared with partners for local
// use; Portuguese is our translation.
export const anniversary = {
  eyebrow: { en: "2001 – 2026", pt: "2001 – 2026" } satisfies LocalizedText,
  heading: { en: "Grand turns 25", pt: "A Grand faz 25 anos" } satisfies LocalizedText,
  imageAlt: {
    en: "Grand Boats 25 years, 2001 to 2026 — a Grand RIB cutting through open water",
    pt: "Grand Boats 25 anos, 2001 a 2026 — um RIB Grand a cortar o mar aberto",
  } satisfies LocalizedText,
  paragraphs: [
    {
      en: "Grand began in 2001 building small inflatables in Ukraine. It has since grown into a manufacturer of fibreglass RIBs, with its Golden Line, Silver Line and Drive Line ranges, and has built more than 30,000 boats for owners in over 40 countries.",
      pt: "A Grand começou em 2001 a construir pequenos botes insufláveis na Ucrânia. Desde então tornou-se fabricante de RIBs em fibra de vidro, com as gamas Golden Line, Silver Line e Drive Line, e já construiu mais de 30 000 embarcações para proprietários em mais de 40 países.",
    },
    {
      en: "In its anniversary year Grand continues to build and develop in Ukraine, and has introduced its largest boat yet: the 10-metre G980, with a cabin for overnight stays.",
      pt: "No ano do aniversário, a Grand continua a construir e a desenvolver na Ucrânia e apresentou a sua maior embarcação até hoje: o G980, com 10 metros e uma cabina para pernoitar.",
    },
  ] satisfies LocalizedText[],
  stats: [
    { value: "2001", label: { en: "Founded", pt: "Fundada em" } },
    { value: "30,000+", valuePt: "30 000+", label: { en: "boats built", pt: "embarcações construídas" } },
    { value: "40+", label: { en: "countries", pt: "países" } },
    { value: "4", label: { en: "continents", pt: "continentes" } },
  ] as { value: string; valuePt?: string; label: LocalizedText }[],
  quote: {
    text: {
      en: "We started building boats in Ukraine in 2001. Twenty-five years later, our boats are on the water from Norway to Australia, and the G980 is the most ambitious boat we have built.",
      pt: "Começámos a construir barcos na Ucrânia em 2001. Vinte e cinco anos depois, os nossos barcos estão na água da Noruega à Austrália, e o G980 é a embarcação mais ambiciosa que já construímos.",
    } satisfies LocalizedText,
    by: "Dmitry Borodin",
    role: { en: "Commercial Director, Grand Boats", pt: "Diretor Comercial, Grand Boats" } satisfies LocalizedText,
  },
  g980Link: { en: "Discover the G980 →", pt: "Conheça o G980 →" } satisfies LocalizedText,
  // Short version for the home page.
  homeSummary: {
    en: "Since 2001 Grand has built more than 30,000 boats for owners in over 40 countries. In its anniversary year it has launched its largest yet: the 10-metre G980.",
    pt: "Desde 2001, a Grand construiu mais de 30 000 embarcações para proprietários em mais de 40 países. No ano do aniversário, lançou a maior de sempre: o G980, com 10 metros.",
  } satisfies LocalizedText,
  homeCta: { en: "Read our story", pt: "Ler a nossa história" } satisfies LocalizedText,
};
