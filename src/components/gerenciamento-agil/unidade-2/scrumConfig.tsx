import { Eye, FileCheck2, Focus, RefreshCw, Search, ShieldCheck, Target, Users } from "lucide-react";
import type { MethodConfig } from "./MethodLessonContent";

export const scrumConfig: MethodConfig = {
  fundamentalsTitle: "Empirismo, valores e responsabilidade coletiva",
  fundamentalsDescription: "Scrum é deliberadamente incompleto: define responsabilidades, eventos e artefatos, enquanto as técnicas de construção são escolhidas pelo time. Seus pilares são transparência, inspeção e adaptação.",
  fundamentals: [
    { icon: Eye, title: "Transparência", text: "Trabalho, metas, riscos e incremento são visíveis e compartilham significado comum.", example: "Backlog, impedimentos e Definition of Done acessíveis a quem trabalha e recebe." },
    { icon: Search, title: "Inspeção", text: "Progresso e produto são examinados frequentemente, sem transformar eventos em vigilância.", example: "Daily inspeciona a Sprint Goal; Review inspeciona resultado com stakeholders." },
    { icon: RefreshCw, title: "Adaptação", text: "Quando a inspeção revela desvios ou descobertas, backlog, plano ou forma de trabalhar são ajustados.", example: "Reordenar o Product Backlog após feedback sem perder a Meta do Produto." },
  ],
  takeaway: <>Os valores <strong>comprometimento, foco, abertura, respeito e coragem</strong> dão vida aos pilares. Sem eles, os eventos podem existir formalmente enquanto problemas continuam escondidos.</>,
  elementsTitle: "Scrum Team, eventos, artefatos e compromissos",
  elementsDescription: "O Scrum Team é pequeno, tipicamente dez pessoas ou menos, e contém as competências necessárias para criar um incremento. Não há subequipes nem hierarquia interna de comando.",
  elements: [
    { icon: Target, title: "Product Owner", text: "Maximiza o valor do produto, gerencia o Product Backlog e torna sua ordenação e conteúdo transparentes.", example: "Define que a próxima descoberta é reduzir desistências no agendamento, não apenas entregar mais telas." },
    { icon: ShieldCheck, title: "Scrum Master", text: "Promove a efetividade do Scrum Team servindo à equipe, ao Product Owner e à organização; facilita e remove impedimentos.", example: "Ajuda a organização a rever uma aprovação que impede todo incremento de chegar aos usuários." },
    { icon: Users, title: "Developers", text: "Planejam o Sprint Backlog, criam o incremento, adaptam o plano diariamente e mantêm a qualidade exigida pela Definition of Done.", example: "Recepção, design e engenharia colaboram na construção; no Scrum, Developers são todos que produzem o incremento." },
    { icon: RefreshCw, title: "Cinco eventos", text: "A Sprint contém Sprint Planning, Daily Scrum, Sprint Review e Sprint Retrospective. Cada evento tem propósito e timebox.", example: "A Sprint é um mês ou menos; eventos formais reduzem reuniões e decisões fora do fluxo." },
    { icon: FileCheck2, title: "Três artefatos", text: "Product Backlog, Sprint Backlog e Incremento representam trabalho e valor, tornando o empirismo possível.", example: "Backlog do Produto, plano da Sprint e resultado integrado e utilizável." },
    { icon: Focus, title: "Três compromissos", text: "Product Goal compromete o Product Backlog; Sprint Goal, o Sprint Backlog; Definition of Done, o Incremento.", example: "A Sprint Goal dá coerência às escolhas; a DoD torna explícito o que significa pronto." },
  ],
  flowTitle: "Uma Sprint orientada pela meta",
  flowDescription: "A Sprint é um contêiner de duração fixa. Ao terminar uma, outra começa. O trabalho pode ser replanejado com o Product Owner, mas a Sprint Goal não deve ser colocada em risco e a qualidade não diminui.",
  flow: [{ title: "Sprint Planning", detail: "Por quê, o quê e como." }, { title: "Sprint", detail: "Executar e aprender." }, { title: "Daily Scrum", detail: "15 min para adaptar o plano." }, { title: "Sprint Review", detail: "Incremento e próximos passos." }, { title: "Retrospective", detail: "Melhorar eficácia e qualidade." }],
  tableCaption: "Timeboxes máximos para uma Sprint de um mês; Sprints mais curtas costumam ter eventos mais curtos",
  tableHeaders: ["Evento", "Timebox", "Resultado esperado"],
  tableRows: [
    [<strong>Sprint Planning</strong>, "Até 8 horas", "Sprint Goal, itens selecionados e plano inicial."],
    [<strong>Daily Scrum</strong>, "15 minutos", "Plano atualizado para as próximas 24 horas."],
    [<strong>Sprint Review</strong>, "Até 4 horas", "Resultado inspecionado e Product Backlog adaptado."],
    [<strong>Sprint Retrospective</strong>, "Até 3 horas", "Melhorias concretas para aumentar qualidade e eficácia."],
    [<strong>Sprint</strong>, "Um mês ou menos", "Incremento utilizável que atende à Definition of Done."],
  ],
  practiceTitle: "Planejar uma Sprint da Clínica Vida+",
  practiceScenario: <p>O Product Backlog contém agendamento, remarcação, cancelamento, campanhas e relatórios gerenciais. Pacientes abandonam o agendamento, e a equipe tem duas semanas. A direção pede que todos os itens entrem para aumentar a velocidade.</p>,
  practiceTasks: ["Formule uma Sprint Goal coerente.", "Selecione os itens mínimos e explique o que fica de fora.", "Associe cada artefato ao seu compromisso.", "Defina como Review e Retrospective produzirão adaptações diferentes."],
  practiceAnswer: <div className="space-y-3"><p><strong>Sprint Goal:</strong> permitir que pacientes de uma especialidade concluam o agendamento digital sem ajuda da recepção. O objetivo orienta o escopo e evita misturar campanhas e relatórios.</p><p><strong>Seleção:</strong> registro, escolha de horário e confirmação para uma especialidade. Remarcação e cancelamento podem aguardar se não forem necessários ao objetivo; critérios regulatórios e de qualidade permanecem.</p><p><strong>Compromissos:</strong> Product Goal orienta o Product Backlog; Sprint Goal orienta o Sprint Backlog; Definition of Done assegura incremento integrado, testado e utilizável.</p><p><strong>Adaptações:</strong> Review examina produto e valor com usuários e ajusta o Product Backlog; Retrospective examina colaboração, ferramentas e processo e escolhe melhorias para a próxima Sprint.</p></div>,
};
