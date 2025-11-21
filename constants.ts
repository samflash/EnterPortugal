import { Translations } from './types';

export const APP_TRANSLATIONS: Translations = {
  en: {
    title: "LusoRoots",
    subtitle: "Trace the lineage and history of your Portuguese family name.",
    inputPlaceholder: "Enter a surname (e.g., Silva, Moreira)",
    buttonSearch: "Trace Lineage",
    buttonLoading: "Consulting Archives...",
    errorGeneric: "Unable to retrieve name history. Please check your key or try again.",
    errorEmpty: "Please enter a surname.",
    labelInfluence: "Historical Lineage & Influence",
    labelMeaning: "Meaning",
    labelOrigin: "Etymology",
    labelContext: "Historical Note & Context"
  },
  pt: {
    title: "LusoRaízes",
    subtitle: "Rastreie a linhagem e história do seu apelido de família.",
    inputPlaceholder: "Insira um apelido (ex: Silva, Moreira)",
    buttonSearch: "Rastrear Linhagem",
    buttonLoading: "Consultando Arquivos...",
    errorGeneric: "Não foi possível obter a história. Verifique a chave ou tente novamente.",
    errorEmpty: "Por favor, insira um apelido.",
    labelInfluence: "Linhagem Histórica e Influência",
    labelMeaning: "Significado",
    labelOrigin: "Etimologia",
    labelContext: "Nota Histórica e Contexto"
  }
};

export const DEFAULT_SAMPLE_NAME = "Caeiro";