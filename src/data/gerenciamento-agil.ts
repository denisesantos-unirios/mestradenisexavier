export interface AgileLessonSection {
  id: string;
  title: string;
}

export interface AgileLesson {
  number: number;
  slug: string;
  path: string;
  menuTitle: string;
  title: string;
  subtitle: string;
  description: string;
  objectives: string[];
  sections: AgileLessonSection[];
}

export const AGILE_COURSE_TITLE = "Gerenciamento Ágil de Projetos";

export const AGILE_LESSONS: AgileLesson[] = [
  {
    number: 1,
    slug: "mundo-vuca",
    path: "/gerenciamento-agil/introducao/mundo-vuca",
    menuTitle: "Introdução - 1. Mundo VUCA",
    title: "Mundo VUCA",
    subtitle: "Como volatilidade, incerteza, complexidade e ambiguidade mudam a forma de gerenciar projetos — e onde o BANI amplia essa leitura.",
    description: "VUCA, BANI e respostas adaptativas para projetos",
    objectives: [
      "Diagnosticar os quatro elementos do VUCA em situações reais.",
      "Relacionar o BANI a respostas humanas e organizacionais.",
      "Escolher práticas de gestão adequadas ao nível de incerteza.",
    ],
    sections: [
      { id: "hero", title: "Início" },
      { id: "contexto", title: "Contexto" },
      { id: "vuca", title: "VUCA" },
      { id: "bani", title: "BANI" },
      { id: "respostas", title: "Resposta ágil" },
      { id: "pratica", title: "Prática" },
    ],
  },
  {
    number: 2,
    slug: "ser-agil",
    path: "/gerenciamento-agil/introducao/ser-agil",
    menuTitle: "Introdução - 2. O que é ser ágil",
    title: "O que é ser ágil",
    subtitle: "Agilidade como capacidade de criar e responder a mudanças, gerar valor e aprender continuamente — não apenas trabalhar mais rápido.",
    description: "Manifesto Ágil, valor, adaptação e as três leis",
    objectives: [
      "Explicar agilidade a partir de valor, adaptação e aprendizagem.",
      "Aplicar os quatro valores do Manifesto sem criar falsos opostos.",
      "Distinguir velocidade de entrega de agilidade organizacional.",
    ],
    sections: [
      { id: "hero", title: "Início" },
      { id: "conceito", title: "Conceito" },
      { id: "manifesto", title: "Manifesto" },
      { id: "leis", title: "3 leis" },
      { id: "velocidade", title: "Agilidade × velocidade" },
      { id: "pratica", title: "Prática" },
    ],
  },
  {
    number: 3,
    slug: "mindset-agil",
    path: "/gerenciamento-agil/introducao/mindset-agil",
    menuTitle: "Introdução - 3. Mindset ágil",
    title: "Mindset ágil",
    subtitle: "Da execução de rituais à mudança de comportamento: valores definem, princípios orientam e práticas tornam o mindset visível.",
    description: "Doing Agile, Being Agile, cultura e liderança",
    objectives: [
      "Diferenciar fazer ágil de verdadeiramente ser ágil.",
      "Reconhecer comportamentos que sustentam ou bloqueiam o mindset.",
      "Planejar experimentos de mudança cultural por meio da prática.",
    ],
    sections: [
      { id: "hero", title: "Início" },
      { id: "estrutura", title: "Valores → práticas" },
      { id: "doing-being", title: "Doing × Being" },
      { id: "cultura", title: "Cultura" },
      { id: "lideranca", title: "Liderança" },
      { id: "pratica", title: "Prática" },
    ],
  },
  {
    number: 4,
    slug: "evolucao-agil",
    path: "/gerenciamento-agil/introducao/evolucao-agil",
    menuTitle: "Introdução - 4. Evolução do ágil e exemplos fora da TI",
    title: "Evolução do ágil e exemplos fora da TI",
    subtitle: "Das equipes de desenvolvimento à agilidade em escala e aos negócios: aplicações em marketing, RH, educação, vendas, engenharia e outros setores.",
    description: "Três ondas do ágil e aplicações fora da tecnologia",
    objectives: [
      "Situar as três ondas de expansão da agilidade.",
      "Adaptar princípios ágeis a contextos fora da TI sem copiar receitas.",
      "Avaliar uma transformação como jornada de aprendizagem contínua.",
    ],
    sections: [
      { id: "hero", title: "Início" },
      { id: "ondas", title: "3 ondas" },
      { id: "marcos", title: "Marcos" },
      { id: "fora-ti", title: "Fora da TI" },
      { id: "casos", title: "Casos" },
      { id: "pratica", title: "Prática" },
    ],
  },
  {
    number: 5,
    slug: "business-agility-fluxo-valor",
    path: "/gerenciamento-agil/introducao/business-agility-fluxo-valor",
    menuTitle: "Introdução - 5. Business Agility e Mapeamento de fluxo de valor",
    title: "Business Agility e Fluxo de Valor",
    subtitle: "Como alinhar estratégia, pessoas e operações para entregar valor ao cliente com menor lead time, menos desperdício e aprendizagem constante.",
    description: "Agilidade nos negócios, VSM, lead time e desperdícios",
    objectives: [
      "Explicar Business Agility como capacidade de toda a organização.",
      "Mapear um fluxo do gatilho ao valor entregue ao cliente.",
      "Medir lead time e eficiência do fluxo para priorizar melhorias.",
    ],
    sections: [
      { id: "hero", title: "Início" },
      { id: "business", title: "Business Agility" },
      { id: "fluxo", title: "Fluxo de valor" },
      { id: "metricas", title: "Métricas" },
      { id: "desperdicios", title: "Desperdícios" },
      { id: "pratica", title: "Prática" },
    ],
  },
];
