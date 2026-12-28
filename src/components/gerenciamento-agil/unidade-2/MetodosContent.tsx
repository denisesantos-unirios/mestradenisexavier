import { Compass, Gauge, Layers, Leaf, Repeat, Users, Workflow } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const MetodosContent = () => (
  <>
    <LessonSection id="panorama" kicker="Mapa da unidade" title="Quatro abordagens, propósitos complementares" description="O termo ‘ágil’ reúne valores e princípios; cada abordagem oferece uma resposta diferente. Framework define estrutura, método orienta um modo de trabalhar, filosofia oferece princípios e práticas de engenharia sustentam a qualidade.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <InfoCard icon={Repeat} title="Scrum" example="Uma equipe usa Sprints para aprender qual jornada de agendamento gera valor.">Framework leve com conta de responsabilidades, eventos e artefatos. Estrutura empirismo, metas e incrementos para problemas complexos.</InfoCard>
        <InfoCard icon={Users} title="XP" example="TDD, integração contínua e refatoração permitem mudar o agendamento sem acumular defeitos.">Extreme Programming reúne valores e práticas de desenvolvimento, colaboração e engenharia para feedback técnico rápido.</InfoCard>
        <InfoCard icon={Leaf} title="Lean" example="A clínica remove esperas e trabalho sem uso em todo o fluxo de atendimento.">Filosofia de valor, fluxo, eliminação de desperdício, aprendizagem, respeito e otimização do todo.</InfoCard>
        <InfoCard icon={Workflow} title="Kanban" example="Um quadro com limites de WIP reduz solicitações paradas e torna aprovações visíveis.">Método de melhoria evolutiva que parte do trabalho atual e gerencia fluxo por visualização, políticas e feedback.</InfoCard>
      </div>
      <KeyTakeaway title="Não existe campeão universal">Scrum não prescreve todas as práticas de engenharia; Kanban não exige Sprints; Lean não é apenas um quadro; XP não substitui a colaboração de produto. Combine a partir de necessidades reais e preserve os princípios de cada prática.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="comparativo" kicker="Semelhanças e diferenças" title="Comparar sem simplificar demais" description="Todas podem apoiar feedback, transparência e entrega de valor. As diferenças estão na estrutura prescrita, na cadência, no foco e no ponto de partida da mudança.">
      <ComparisonTable headers={["Dimensão", "Scrum", "XP", "Lean", "Kanban"]} rows={[
        ["Foco principal", "Produto complexo e trabalho empírico", "Qualidade e práticas de engenharia", "Valor e sistema completo", "Fluxo e evolução do serviço"],
        ["Cadência", "Sprint de um mês ou menos", "Iterações e releases pequenas", "Fluxo e ciclos de aprendizagem", "Contínua; cadências opcionais"],
        ["Papéis", "PO, Scrum Master e Developers", "Cliente e time com práticas colaborativas", "Não prescreve um conjunto único", "Respeita papéis atuais inicialmente"],
        ["Mudança de escopo", "Negociada no Sprint Backlog sem pôr em risco a Sprint Goal", "Planejamento e feedback frequentes", "Decisões no último momento responsável", "Reposicionamento conforme políticas e capacidade"],
        ["Mecanismo central", "Meta, incremento, inspeção e adaptação", "Testes, pares, integração e design simples", "Eliminar desperdício e ampliar aprendizagem", "Visualização, WIP e métricas de fluxo"],
        ["Ponto de partida", "Formar Scrum Team e empirismo", "Introduzir práticas com disciplina", "Compreender valor e desperdício", "Começar com o processo atual"],
      ]} />
    </LessonSection>

    <LessonSection id="selecao" kicker="Decisão contextual" title="Escolher pelo problema, não pela moda" description="Antes de implantar qualquer abordagem, observe o trabalho e defina o que precisa melhorar. Um diagnóstico simples evita adotar Scrum para resolver apenas fila de aprovação ou Kanban sem tratar qualidade técnica.">
      <div className="mb-8"><FlowSteps steps={[{ title: "Observar", detail: "Cliente, trabalho, filas e defeitos." }, { title: "Nomear o problema", detail: "Incerteza, qualidade, fluxo ou coordenação." }, { title: "Escolher o mínimo", detail: "Estrutura e práticas necessárias." }, { title: "Explicitar políticas", detail: "Responsabilidades, critérios e limites." }, { title: "Inspecionar e evoluir", detail: "Resultados e aprendizagem." }]} /></div>
      <ComparisonTable caption="Guia inicial, não uma regra automática" headers={["Situação", "Contribuição mais direta", "Combinação útil"]} rows={[
        ["Necessidade e solução muito incertas", "Scrum para metas, ciclos e feedback de produto.", "XP para qualidade; Lean para aprender sobre valor."],
        ["Muitos defeitos e medo de alterar código", "XP para testes, integração, refatoração e pares.", "Scrum para cadência; Kanban para fluxo de defeitos."],
        ["Longas esperas e muito trabalho iniciado", "Kanban para visualização, WIP e políticas.", "Lean para desperdícios e otimização do todo."],
        ["Otimização local entre departamentos", "Lean para visão sistêmica e fluxo de valor.", "Kanban para tornar dependências e filas visíveis."],
        ["Equipe sem cadência de feedback do cliente", "Scrum para Review e metas de Sprint.", "Kanban para fluxo; XP para releases pequenas."],
      ]} />
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Selecionar uma combinação coerente">
      <PracticeBlock title="Quatro problemas, uma decisão inicial" scenario={<p>A Clínica Vida+ possui dúvidas sobre a jornada do paciente, defeitos na integração com convênios, dez funcionalidades em andamento e uma aprovação semanal que segura releases. A diretoria quer ‘adotar Scrum’ porque ouviu que ele resolve todos os problemas.</p>} tasks={["Associe cada problema a uma contribuição de Scrum, XP, Lean ou Kanban.", "Escolha o menor conjunto inicial de práticas.", "Explique o que não deve ser copiado ou implantado de uma vez.", "Defina quatro evidências para revisar a decisão."]}>
        <div className="space-y-3"><p><strong>Associação:</strong> Scrum para descobrir a jornada; XP para defeitos e integração; Kanban para dez trabalhos paralelos e fila de releases; Lean para analisar valor e espera no sistema completo.</p><p><strong>Início possível:</strong> visualizar todo o fluxo e limitar WIP; selecionar uma meta de Sprint; integrar e testar continuamente; revisar um incremento com pacientes. A aprovação semanal deve ser revista como restrição, não apenas contornada.</p><p><strong>Evitar:</strong> criar todos os papéis e reuniões sem propósito, detalhar meses de backlog, implantar ferramentas antes das políticas ou medir apenas velocidade.</p><p><strong>Evidências:</strong> adoção e satisfação, defeitos escapados, trabalho em andamento e tempo desde a ideia até a disponibilização. Revise a combinação conforme a restrição e a incerteza mudarem.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default MetodosContent;
