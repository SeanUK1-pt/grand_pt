import type { LocalizedText } from "./localized-text";

export type RangeAccent = "golden" | "silver" | "drive";

export type Range = {
  slug: "golden-line" | "silver-line" | "drive-line";
  accent: RangeAccent;
  name: string;
  tagline: LocalizedText;
  voiceLine: LocalizedText;
  philosophy: LocalizedText;
};

export const ranges: Range[] = [
  {
    slug: "golden-line",
    accent: "golden",
    name: "Golden Line",
    tagline: {
      en: "Premium liveaboard flagship — the top of the range.",
      pt: "A embarcação insígnia premium — o topo da gama.",
    },
    voiceLine: {
      en: "Built to be lived aboard.",
      pt: "Construída para se viver a bordo.",
    },
    philosophy: {
      en: "The Golden Line is built for days that earn their place in memory — long runs to empty beaches, anchoring in a cove, swimming off the back, arriving somewhere worth arriving. These are boats that fit a life on the water, not just a marina berth. The smaller models make exceptional tenders for larger vessels; the bigger hulls are genuinely capable cruisers with the fit and finish to match. Every one is hand-laid in Grand's Ukrainian yard, and it shows in the detail — the way the console sits, the quality of the upholstery, the finish on the tubes.",
      pt: "A Golden Line é construída para dias que ficam na memória — longas saídas para praias desertas, fundear numa enseada, nadar pela popa fora, chegar a sítios que merecem a viagem. São embarcações que se encaixam numa vida no mar, não apenas num lugar de marina. Os modelos mais pequenos são tenders excecionais para embarcações maiores; os cascos maiores são embarcações genuinamente capazes, com o acabamento e a qualidade que o preço justifica. Cada um é laminado à mão no estaleiro da Grand na Ucrânia, e isso nota-se nos detalhes — na forma como a consola assenta, na qualidade da estofagem, no acabamento dos tubos.",
    },
  },
  {
    slug: "silver-line",
    accent: "silver",
    name: "Silver Line",
    tagline: {
      en: "Approachable family and day-boat range — clean and calm.",
      pt: "Gama familiar e de passeio acessível — limpa e equilibrada.",
    },
    voiceLine: {
      en: "The boat that says yes to a normal Tuesday.",
      pt: "O barco que diz sim a uma terça-feira normal.",
    },
    philosophy: {
      en: "The Silver Line does one thing without compromise: gets you to and from your yacht cleanly, reliably, and with enough style that you don't have to apologise for it. These are serious tenders — built to handle real coastal conditions, carry a full load of passengers and bags, and sit well on davits or a swim platform. We sell them as working auxiliaries, and they perform like it. Simple, proven, well-made.",
      pt: "A Silver Line faz uma coisa sem compromisso: leva-o de e para o seu iate de forma limpa, fiável e com estilo suficiente para não ter de se desculpar por isso. São tenders a sério — construídos para lidar com condições costeiras reais, transportar uma carga completa de passageiros e bagagem, e assentar bem em davits ou plataformas de banho. Vendemo-los como auxiliares de trabalho, e é assim que funcionam. Simples, comprovados, bem construídos.",
    },
  },
  {
    slug: "drive-line",
    accent: "drive",
    name: "Drive Line",
    tagline: {
      en: "A fast, durable hull with a deck that can be laid out many ways.",
      pt: "Um casco rápido e resistente, com um convés que pode ser organizado de muitas formas.",
    },
    voiceLine: {
      en: "Deep-V, raised tube, no apology.",
      pt: "Deep-V, tubo elevado, sem desculpas.",
    },
    philosophy: {
      en: "The Drive Line is built around a fast, high-performance deep-V hull with an extra-durable work-boat build and a deck that can be configured in many ways. It is used for recreation, for support and patrol work, and for commercial service. The D600 comes in three layouts — Active, Drive and Lux — with a choice of seats and console positions on each. The D950 is the larger boat: a 9.5 m commercial-built hull with a two-stepped deep-V, adjustable for exploring, diving, fishing and service use.",
      pt: "A Drive Line assenta num casco deep-V rápido e de alto desempenho, com uma construção de barco de trabalho extradurável e um convés que pode ser configurado de muitas formas. É usada em lazer, em apoio e patrulha, e em serviço comercial. O D600 tem três layouts — Active, Drive e Lux — com escolha de bancos e de posições da consola em cada um. O D950 é o barco maior: um casco de 9,5 m de construção comercial, com deep-V de dois degraus, adaptável para exploração, mergulho, pesca e serviço.",
    },
  },
];

export function getRangeBySlug(slug: Range["slug"]): Range | undefined {
  return ranges.find((r) => r.slug === slug);
}
