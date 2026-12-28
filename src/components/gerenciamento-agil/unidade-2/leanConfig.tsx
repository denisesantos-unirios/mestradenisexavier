import { BookOpen, Clock, Eye, Gauge, Leaf, RefreshCw, Trash2, Users } from "lucide-react";
import type { MethodConfig } from "./MethodLessonContent";

export const leanConfig: MethodConfig = {
  fundamentalsTitle: "Valor, aprendizagem e otimização do todo",
  fundamentalsDescription: "Lean Software Development adapta o pensamento enxuto ao trabalho de conhecimento. O foco não é cortar pessoas ou acelerar cada tarefa, mas entregar valor com menos desperdício e melhorar continuamente o sistema.",
  fundamentals: [
    { icon: Eye, title: "Ver o sistema inteiro", text: "Uma área rápida pode produzir fila em outra. Otimize o resultado do cliente e o fluxo completo.", example: "Reduzir o tempo da validação que restringe o agendamento, não produzir mais formulários incompletos." },
    { icon: BookOpen, title: "Aprender continuamente", text: "Experimentos, feedback e disseminação de conhecimento reduzem incerteza e evitam repetir erros.", example: "Testar uma hipótese com pacientes e compartilhar a decisão com todas as equipes." },
    { icon: Users, title: "Respeitar e desenvolver pessoas", text: "Quem realiza o trabalho participa da solução; liderança desenvolve capacidade e remove impedimentos.", example: "Recepção e operação ajudam a redesenhar o processo em vez de receber um procedimento pronto." },
  ],
  takeaway: <>Lean não significa ‘fazer mais com menos pessoas’. Significa <strong>encontrar a solução certa com menos desperdício</strong>, ampliar aprendizagem e criar condições para que as pessoas melhorem o sistema.</>,
  elementsTitle: "Sete princípios do Lean Software Development",
  elementsDescription: "Os princípios se equilibram: entregar rápido sem integridade gera defeito; decidir tarde sem aprendizado vira indecisão; autonomia sem visão do todo pode criar otimização local.",
  elements: [
    { icon: Trash2, title: "1. Eliminar desperdícios", text: "Remover trabalho parcial, recursos desnecessários, esperas, repasses e defeitos que não contribuem para valor.", example: "Eliminar relatório nunca lido e aprovação duplicada." },
    { icon: BookOpen, title: "2. Ampliar aprendizagem", text: "Usar ciclos curtos, testes e feedback para descobrir necessidade e solução.", example: "Prototipar duas jornadas antes de escolher uma arquitetura definitiva." },
    { icon: Clock, title: "3. Decidir no momento responsável", text: "Adiar decisões irreversíveis até haver informação suficiente, sem atrasar o que já é conhecido.", example: "Manter opções de integração abertas enquanto as regras dos convênios são investigadas." },
    { icon: Gauge, title: "4. Entregar rapidamente", text: "Pequenos lotes encurtam feedback e reduzem estoque de trabalho e mudança acumulada.", example: "Disponibilizar uma funcionalidade útil por vez em vez de um grande pacote trimestral." },
    { icon: Users, title: "5. Empoderar a equipe", text: "Dar contexto e autoridade a quem possui conhecimento do trabalho, com responsabilidade pelo resultado.", example: "Equipe decide como simplificar a etapa e mede o efeito no fluxo." },
    { icon: RefreshCw, title: "6. Construir integridade", text: "Qualidade percebida e técnica são incorporadas, não inspecionadas apenas no final.", example: "Testes, acessibilidade, coerência da jornada e arquitetura evoluem juntos." },
    { icon: Leaf, title: "7. Ver o todo", text: "Otimizar produto, fluxo e organização, evitando que métricas locais prejudiquem o cliente.", example: "Medir agendamento concluído, não tarefas produzidas por cada área." },
  ],
  flowTitle: "Do valor ao próximo experimento",
  flowDescription: "Uma melhoria Lean começa pelo que o cliente precisa, observa o estado atual, reduz perdas e aprende com o resultado. A melhoria nunca termina na primeira otimização.",
  flow: [{ title: "Definir valor", detail: "Resultado útil para o cliente." }, { title: "Mapear fluxo", detail: "Trabalho, espera e retrabalho." }, { title: "Identificar perdas", detail: "Desperdício e restrição." }, { title: "Experimentar", detail: "Pequeno estado futuro." }, { title: "Medir e compartilhar", detail: "Resultado e novo aprendizado." }],
  tableCaption: "Desperdícios traduzidos para software e serviços",
  tableHeaders: ["Desperdício", "Exemplo", "Pergunta de melhoria"],
  tableRows: [
    ["Trabalho parcial", "Funcionalidade iniciada e não integrada.", "Como concluir antes de iniciar outra?"],
    ["Funcionalidades extras", "Recurso construído sem necessidade validada.", "Que evidência justifica este escopo?"],
    ["Reaprendizagem", "Conhecimento perdido e redescoberto repetidamente.", "Como compartilhar contexto e decisões?"],
    ["Repasses", "Trabalho atravessa várias equipes e perde contexto.", "Quais competências podem colaborar no mesmo fluxo?"],
    ["Esperas", "Aprovação semanal segura trabalho pronto.", "A espera é necessária ou a política pode mudar?"],
    ["Troca de contexto", "Pessoas alternam entre vários projetos.", "Como reduzir trabalho simultâneo?"],
    ["Defeitos", "Correção e retrabalho depois da entrega.", "Como construir qualidade na origem?"],
  ],
  practiceTitle: "Eliminar desperdício sem cortar qualidade",
  practiceScenario: <p>A clínica quer reduzir custos. O gestor propõe diminuir testes, acelerar o atendimento e medir cada pessoa por tarefas realizadas. Existem oito funcionalidades incompletas, duas aprovações iguais e vários pedidos devolvidos por dados incompletos.</p>,
  practiceTasks: ["Identifique quatro desperdícios.", "Explique por que cortar testes e acelerar pessoas pode aumentar o custo total.", "Escolha um experimento Lean e uma restrição a observar.", "Proponha métricas do todo e de aprendizagem."],
  practiceAnswer: <div className="space-y-3"><p><strong>Desperdícios:</strong> trabalho parcial, excesso de funcionalidades em andamento, processamento desnecessário nas aprovações duplicadas, defeitos/retrabalho nas devoluções e espera entre aprovações.</p><p><strong>Custo total:</strong> menos testes aumentam defeitos e retrabalho; pressão individual eleva troca de contexto e filas. O sistema pode produzir mais tarefas e menos agendamentos válidos.</p><p><strong>Experimento:</strong> limitar novas entradas, concluir os itens mais valiosos, validar dados na origem e remover uma aprovação duplicada. Observe onde a fila se desloca para não apenas mudar a restrição de lugar.</p><p><strong>Métricas:</strong> lead time, agendamentos concluídos sem devolução, defeitos, trabalho em andamento e aprendizados incorporados. Compare o resultado completo antes e depois.</p></div>,
};
