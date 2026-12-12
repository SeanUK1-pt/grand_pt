import type { LocalizedText } from "./localized-text";

// Grand's own 3D Configurator lives on grandboats.com, not on this site —
// this is a promo section that hands visitors off to it. Per Grand: any
// configuration where the customer selects Portugal as their dealer is
// emailed to Algarve Boat Group directly, so this doesn't need its own
// lead-capture or query-param wiring on our end (decodeBuilderLink.ts
// already exists for the day a deep-link-back integration is agreed).
export const CONFIGURATOR_URL = "https://grandboats.com/en/info/3D-8";

export const configuratorPromo = {
  eyebrow: {
    en: "Build Your Boat",
    pt: "Construa o Seu Barco",
  } satisfies LocalizedText,
  heading: {
    en: "Configure your Grand, in 3D",
    pt: "Configure o seu Grand, em 3D",
  } satisfies LocalizedText,
  body: {
    en: "Choose your colours and equipment and see every change in real time on Grand's own 3D model. When you're happy with it, send us the configuration and we'll take it from there.",
    pt: "Escolha as cores e o equipamento e veja cada alteração em tempo real no modelo 3D da Grand. Quando estiver satisfeito, envie-nos a configuração e tratamos do resto.",
  } satisfies LocalizedText,
  cta: {
    en: "Open the 3D Configurator →",
    pt: "Abrir o Configurador 3D →",
  } satisfies LocalizedText,
};
