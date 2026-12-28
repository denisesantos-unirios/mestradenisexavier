import { Code2, Eye, GitMerge, HeartHandshake, Lightbulb, MessageCircle, RefreshCw, TestTube2, Users } from "lucide-react";
import type { MethodConfig } from "./MethodLessonContent";

export const xpConfig: MethodConfig = {
  fundamentalsTitle: "Valores que sustentam mudança e qualidade",
  fundamentalsDescription: "Extreme Programming leva boas práticas a um nível disciplinado: se feedback e testes são úteis, obtenha-os cedo e frequentemente; se mudanças são esperadas, mantenha o design simples e melhorável.",
  fundamentals: [
    { icon: MessageCircle, title: "Comunicação e respeito", text: "Conversas frequentes, cliente próximo, conhecimento compartilhado e consideração pelas pessoas evitam decisões isoladas.", example: "Programação em pares e revisão coletiva em vez de conhecimento preso a um especialista." },
    { icon: Lightbulb, title: "Simplicidade e coragem", text: "Implementar o necessário agora e ter coragem para testar, refatorar, descartar ou comunicar más notícias.", example: "Rever uma estrutura complexa antes que ela impeça a próxima mudança." },
    { icon: Eye, title: "Feedback", text: "Testes, integração, pequenas releases e cliente fornecem informação rápida sobre código, design e valor.", example: "Um teste falha em minutos e o paciente avalia uma pequena entrega no mesmo ciclo." },
  ],
  takeaway: <>XP não é apenas programação em pares ou TDD. Seu resultado vem da <strong>combinação coerente de valores e práticas</strong>: simplicidade sem testes gera risco; testes sem colaboração podem virar apenas cobertura numérica.</>,
  elementsTitle: "Práticas de planejamento, colaboração e engenharia",
  elementsDescription: "As práticas se reforçam. Pequenas releases exigem integração; integração frequente exige testes; refatoração segura depende de feedback; propriedade coletiva depende de padrões e comunicação.",
  elements: [
    { icon: TestTube2, title: "TDD", text: "Desenvolvimento guiado por testes alterna escrever um teste que falha, fazê-lo passar com o mínimo e refatorar.", example: "Red → Green → Refactor preserva comportamento e melhora o design em pequenos passos." },
    { icon: Users, title: "Programação em pares", text: "Duas pessoas produzem e revisam juntas, alternando papéis e compartilhando contexto e decisões.", example: "Uma pessoa conduz o código; a outra revisa raciocínio, casos de borda e clareza." },
    { icon: GitMerge, title: "Integração contínua", text: "Mudanças pequenas são integradas frequentemente à linha principal e verificadas por build e testes.", example: "Evitar branches longas que acumulam conflitos até o final da iteração." },
    { icon: RefreshCw, title: "Refatoração e design simples", text: "Melhorar estrutura sem alterar comportamento, removendo duplicação e complexidade desnecessária.", example: "Extrair uma regra de convênio duplicada depois que os testes estão verdes." },
    { icon: Code2, title: "Propriedade coletiva e padrões", text: "Qualquer par pode melhorar qualquer parte do código, apoiada por convenções compartilhadas e testes.", example: "Ninguém precisa esperar o ‘dono’ do módulo para corrigir um defeito." },
    { icon: HeartHandshake, title: "Pequenas releases e ritmo sustentável", text: "Entregas pequenas, cliente próximo e planejamento por valor substituem grandes apostas e heroísmo.", example: "Entregar uma regra completa por vez, preservando qualidade e capacidade de continuar." },
  ],
  flowTitle: "Da história ao aprendizado técnico",
  flowDescription: "Um ciclo XP conecta valor e engenharia. O exemplo abaixo é uma sequência didática; as práticas ocorrem continuamente e podem se sobrepor.",
  flow: [{ title: "Compreender", detail: "Cliente, história e aceite." }, { title: "Testar primeiro", detail: "Exemplo executável falha." }, { title: "Implementar", detail: "Código mínimo em par." }, { title: "Refatorar e integrar", detail: "Design, build e testes." }, { title: "Entregar e aprender", detail: "Release pequena e feedback." }],
  tableCaption: "Práticas e evidências de que estão cumprindo seu propósito",
  tableHeaders: ["Prática", "Evidência útil", "Sinal de uso superficial"],
  tableRows: [
    [<strong>TDD</strong>, "Testes escritos antes orientam design e comportamento.", "Testes criados depois apenas para elevar cobertura."],
    [<strong>Pares</strong>, "Decisões e conhecimento são compartilhados.", "Uma pessoa digita enquanto a outra apenas observa sem participar."],
    [<strong>Integração</strong>, "Mudanças pequenas chegam à linha principal todos os dias.", "Branches isoladas por semanas com integração no fim."],
    [<strong>Refatoração</strong>, "Código melhora continuamente com testes verdes.", "Grandes reescritas sem proteção ou mudança de comportamento disfarçada."],
    [<strong>Cliente próximo</strong>, "Dúvidas de regra são resolvidas durante o ciclo.", "Cliente só aparece na entrega final."],
  ],
  practiceTitle: "Aplicar XP a uma regra de remarcação",
  practiceScenario: <p>Uma história permite remarcar consulta até 24 horas antes. A equipe pretende codificar toda a tela e todas as regras, integrar ao final da Sprint e escrever testes depois. Dois desenvolvedores possuem conhecimentos separados e não conversam com a recepção.</p>,
  practiceTasks: ["Escreva um exemplo de aceite para a regra das 24 horas.", "Descreva um ciclo Red–Green–Refactor.", "Use pares, integração contínua e cliente próximo para reduzir riscos.", "Explique por que a entrega deve ser pequena."],
  practiceAnswer: <div className="space-y-3"><p><strong>Aceite:</strong> dado que faltam 30 horas para a consulta, quando o paciente escolhe um horário disponível, então a remarcação é confirmada e a antiga vaga é liberada. Inclua casos de borda: exatamente 24 horas e menos de 24 horas.</p><p><strong>TDD:</strong> Red cria teste para 30 horas e observa falha; Green implementa a regra mínima; Refactor melhora nomes e remove duplicação mantendo todos os testes verdes. Repita para os demais exemplos.</p><p><strong>Colaboração:</strong> o par combina conhecimento técnico e de integração; a recepção esclarece exceções; cada pequena alteração é integrada e verificada, evitando surpresa no fim.</p><p><strong>Release pequena:</strong> implementar remarcação para uma especialidade ou regra antes de ampliar. O feedback chega cedo e a mudança fica mais fácil de testar, entender e reverter.</p></div>,
};
