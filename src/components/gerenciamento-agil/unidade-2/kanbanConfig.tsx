import { BookOpen, Columns3, Eye, FileText, Gauge, MessageCircle, RefreshCw, SlidersHorizontal, Users, Workflow } from "lucide-react";
import type { MethodConfig } from "./MethodLessonContent";

export const kanbanConfig: MethodConfig = {
  fundamentalsTitle: "Mudança evolutiva e gerenciamento do fluxo",
  fundamentalsDescription: "Kanban começa com o que a organização faz agora, respeita papéis e processos existentes e busca mudanças incrementais. O quadro é uma ferramenta; o método envolve políticas, limites, feedback e melhoria colaborativa.",
  fundamentals: [
    { icon: Eye, title: "Comece com o trabalho atual", text: "Visualize fluxo, demanda e regras reais antes de desenhar uma organização ideal.", example: "Mapear pedidos, validação, agenda e confirmação como acontecem hoje." },
    { icon: RefreshCw, title: "Evolua incrementalmente", text: "Mudanças pequenas e experimentais reduzem resistência e permitem aprender com cada efeito.", example: "Introduzir primeiro um limite de WIP na etapa mais congestionada." },
    { icon: Users, title: "Liderança em todos os níveis", text: "Papéis e responsabilidades iniciais são respeitados; qualquer pessoa pode propor e liderar melhoria.", example: "Recepção identifica envelhecimento e propõe nova política de entrada." },
  ],
  takeaway: <>Um quadro com ‘A fazer, Fazendo, Feito’ <strong>não é suficiente para caracterizar o método Kanban</strong>. Sem limites de WIP, políticas explícitas, gerenciamento do fluxo e ciclos de feedback, ele apenas lista trabalho.</>,
  elementsTitle: "Seis práticas gerais do Kanban",
  elementsDescription: "As práticas transformam trabalho invisível em um sistema gerenciável. Comece simples, colete dados e refine políticas conforme a equipe aprende.",
  elements: [
    { icon: Columns3, title: "1. Visualizar", text: "Mostrar etapas, tipos de trabalho, bloqueios, dependências e critérios de pronto.", example: "Colunas representam estados reais; cartões mostram idade, responsável e impedimento." },
    { icon: SlidersHorizontal, title: "2. Limitar WIP", text: "Restringir itens em andamento para favorecer conclusão, colaboração e exposição de gargalos.", example: "Com limite dois em validação, o terceiro item aguarda e o grupo ajuda a desbloquear." },
    { icon: Workflow, title: "3. Gerenciar fluxo", text: "Observar movimento, tempo, filas, bloqueios e previsibilidade, agindo antes do acúmulo.", example: "Discutir itens parados e envelhecidos, não somente quem está ocupado." },
    { icon: FileText, title: "4. Explicitar políticas", text: "Definir entrada, saída, priorização, classes de serviço e tratamento de bloqueios.", example: "Um item só entra em validação com documentos completos e critério de aceite." },
    { icon: MessageCircle, title: "5. Implementar feedback", text: "Criar cadências para revisar trabalho, risco, fluxo, serviço e melhoria.", example: "Revisão diária do quadro e análise mensal de métricas e políticas." },
    { icon: BookOpen, title: "6. Melhorar colaborativamente", text: "Evoluir com modelos, dados e experimentos compartilhados, não por imposição.", example: "Testar novo WIP por duas semanas e comparar tempo de ciclo e qualidade." },
  ],
  flowTitle: "Do quadro atual à melhoria do serviço",
  flowDescription: "O fluxo não precisa ter Sprints. Cadências de reposição, revisão e retrospectiva podem existir sem transformar Kanban em Scrum; políticas definem quando novos itens entram.",
  flow: [{ title: "Mapear", detail: "Etapas e políticas atuais." }, { title: "Visualizar", detail: "Cartões, filas e bloqueios." }, { title: "Limitar", detail: "WIP e critérios de entrada." }, { title: "Medir", detail: "Tempo, vazão e idade." }, { title: "Evoluir", detail: "Feedback e experimentos." }],
  tableCaption: "Métricas de fluxo para decisões do sistema",
  tableHeaders: ["Métrica", "Definição", "Uso responsável"],
  tableRows: [
    [<strong>Tempo de ciclo</strong>, "Tempo entre início e conclusão do trabalho.", "Analise distribuição e percentis; não use somente a média."],
    [<strong>Lead time</strong>, "Tempo desde a solicitação até a entrega.", "Inclui espera antes do início; deixe os pontos de medição explícitos."],
    [<strong>Vazão</strong>, "Quantidade concluída por período.", "Observe tendência e tipo de trabalho, sem comparar indivíduos."],
    [<strong>WIP</strong>, "Quantidade de trabalho iniciado e não concluído.", "Relacione com tempo e bloqueios; mais WIP costuma alongar espera."],
    [<strong>Idade do trabalho</strong>, "Tempo decorrido desde que um item em andamento começou.", "Ajuda a agir antes que o item atrase, em vez de olhar só para itens concluídos."],
    [<strong>CFD</strong>, "Áreas acumuladas de itens por estado ao longo do tempo.", "Bandas que crescem indicam acúmulo; interprete junto com WIP e vazão."],
  ],
  practiceTitle: "Desenhar um sistema Kanban para a clínica",
  practiceScenario: <p>A clínica possui 18 solicitações em andamento, validações paradas e relatórios urgentes que entram sem critério. O quadro atual tem apenas três colunas e todos consideram ‘Fazendo’ um espaço sem limite. Ninguém mede há quanto tempo os cartões estão parados.</p>,
  practiceTasks: ["Desenhe colunas que representem o fluxo real.", "Defina duas políticas explícitas e dois limites de WIP iniciais.", "Escolha três métricas e um evento de feedback.", "Descreva um experimento evolutivo de duas semanas."],
  practiceAnswer: <div className="space-y-3"><p><strong>Fluxo possível:</strong> Solicitado → Dados completos → Em validação → Aguardando agenda → Em confirmação → Concluído, com bloqueios e filas diferenciados. O desenho deve ser validado por quem executa.</p><p><strong>Políticas e WIP:</strong> só entra em validação com dados completos; urgências exigem critério e substituem explicitamente outro item. Limites iniciais: três em validação e dois em confirmação, ajustados com dados.</p><p><strong>Métricas e feedback:</strong> tempo de ciclo, WIP e idade do trabalho, discutidos diariamente; vazão e distribuição revisadas quinzenalmente. Ação prioriza cartões envelhecidos e bloqueados.</p><p><strong>Experimento:</strong> aplicar os limites por duas semanas e revisar tempo, conclusões, defeitos e filas. Se a restrição mudar, alterar uma política por vez e registrar o aprendizado.</p></div>,
};
