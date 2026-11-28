import type { Verification } from "./company";
import type { MediaItem } from "./media";

export type Service = {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  image: MediaItem;
  whatsappMessage: string;
  verification: Verification;
};

/**
 * Aplicações típicas de uma marmoraria de mármores e granitos.
 * Nenhuma foi confirmada pela Parogi ainda: todas ficam "a-validar" e só
 * aparecem no modo prévia. Remova ou ajuste conforme a resposta da empresa.
 */
export const services: Service[] = [
  {
    id: "cozinhas",
    number: "01",
    title: "Cozinhas e bancadas",
    summary:
      "Bancadas sob medida para pia, cooktop e preparo, com recortes e acabamento de borda definidos no projeto.",
    details: ["Bancadas de pia", "Recortes para cuba e cooktop", "Frontões e saias"],
    image: { alt: "Bancada de cozinha em pedra natural", ratio: 4 / 5, tone: "light" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e quero um orçamento de bancada para cozinha.",
    verification: "a-validar",
  },
  {
    id: "ilhas",
    number: "02",
    title: "Ilhas e áreas gourmet",
    summary:
      "Peças de grande formato para ilhas, churrasqueiras e balcões de convivência, pensadas para o uso diário.",
    details: ["Ilhas de cozinha", "Bancadas gourmet", "Balcões e aparadores"],
    image: { alt: "Ilha de cozinha em pedra natural", ratio: 4 / 5, tone: "dark" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e quero um orçamento para ilha ou área gourmet.",
    verification: "a-validar",
  },
  {
    id: "banheiros",
    number: "03",
    title: "Banheiros e lavatórios",
    summary:
      "Lavatórios, nichos e bancadas de banheiro com cuba esculpida ou de apoio, conforme o projeto.",
    details: ["Bancadas de banheiro", "Lavatórios", "Nichos e prateleiras"],
    image: { alt: "Lavatório em pedra natural", ratio: 4 / 5, tone: "warm" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e quero um orçamento para banheiro ou lavatório.",
    verification: "a-validar",
  },
  {
    id: "escadas",
    number: "04",
    title: "Escadas e pisos",
    summary:
      "Degraus, espelhos e pisos em pedra, com medidas tiradas no local para um encaixe preciso.",
    details: ["Degraus e espelhos", "Pisos", "Rodapés"],
    image: { alt: "Escada revestida em pedra natural", ratio: 4 / 5, tone: "dark" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e quero um orçamento para escada ou piso.",
    verification: "a-validar",
  },
  {
    id: "soleiras",
    number: "05",
    title: "Soleiras, peitoris e revestimentos",
    summary:
      "Os acabamentos que fecham a obra: soleiras, peitoris, filetes e paredes revestidas em pedra.",
    details: ["Soleiras", "Peitoris", "Revestimentos de parede"],
    image: { alt: "Peitoril e soleira em pedra natural", ratio: 4 / 5, tone: "light" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e quero um orçamento de soleiras, peitoris ou revestimento.",
    verification: "a-validar",
  },
  {
    id: "personalizados",
    number: "06",
    title: "Projetos personalizados",
    summary:
      "Peças fora do padrão, desenvolvidas a partir da planta do arquiteto ou de uma referência sua.",
    details: ["Mesas e tampos", "Peças especiais", "Projetos de arquitetos"],
    image: { alt: "Peça personalizada em pedra natural", ratio: 4 / 5, tone: "warm" },
    whatsappMessage:
      "Olá! Vi o site da Marmoraria Parogi e tenho um projeto personalizado para orçar.",
    verification: "a-validar",
  },
];
