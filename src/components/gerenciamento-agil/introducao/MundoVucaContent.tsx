import { Activity, Eye, GitBranch, HeartHandshake, HelpCircle, Lightbulb, Network, RefreshCw, ShieldCheck, Zap } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const vuca = [
  { icon: Zap, title: "V — Volatilidade", text: "Mudanças rápidas, frequentes e de intensidade difícil de prever. A velocidade da transformação altera prioridades e condições do projeto.", question: "O que está mudando e com que velocidade?", example: "Uma nova regra de financiamento estudantil exige rever o serviço de matrícula durante a campanha." },
  { icon: HelpCircle, title: "U — Incerteza", text: "Falta de informação suficiente sobre o presente e sobre os resultados das ações. O passado não garante uma previsão confiável.", question: "O que sabemos e o que ainda precisamos descobrir?", example: "A instituição não sabe se os alunos aceitarão um atendimento totalmente digital." },
  { icon: Network, title: "C — Complexidade", text: "Muitos fatores interdependentes influenciam a decisão. Uma intervenção em uma área produz efeitos em outras.", question: "Quais relações e dependências precisamos compreender?", example: "Matrícula envolve atendimento, financeiro, sistemas, docentes, documentação e legislação." },
  { icon: Eye, title: "A — Ambiguidade", text: "Eventos e informações admitem mais de uma interpretação; não há clareza sobre causas, significados ou critérios de sucesso.", question: "Que significados diferentes estamos atribuindo ao problema?", example: "‘Digitalizar a matrícula’ pode significar formulário on-line, automatizar decisões ou redesenhar toda a jornada." },
];

const bani = [
  { icon: ShieldCheck, title: "B — Frágil (Brittle)", text: "Sistemas que parecem eficientes podem quebrar repentinamente quando operam no limite e sem redundância.", response: "Capacidade e resiliência: margens, alternativas, competências distribuídas e recuperação rápida." },
  { icon: HeartHandshake, title: "A — Ansioso (Anxious)", text: "A sensação de perda de controle e o excesso de más notícias afetam escolhas, colaboração e bem-estar.", response: "Empatia e atenção: escuta, segurança psicológica, comunicação honesta e priorização do essencial." },
  { icon: GitBranch, title: "N — Não linear (Non-linear)", text: "Causa e efeito perdem proporção e previsibilidade; pequenas decisões podem gerar grandes consequências.", response: "Contexto e adaptatividade: experimentos pequenos, ciclos curtos e leitura das consequências." },
  { icon: Lightbulb, title: "I — Incompreensível (Incomprehensible)", text: "O excesso de dados e de conexões dificulta explicar o que acontece; mais informação não significa mais entendimento.", response: "Transparência e intuição informada: tornar o trabalho visível e combinar evidência, experiência e diálogo." },
];

const MundoVucaContent = () => (
  <>
    <LessonSection id="contexto" kicker="Por que falar em agilidade?" title="Quando o amanhã deixa de repetir o ontem" description="Em ambientes estáveis, planejar detalhadamente antes de executar pode funcionar. Em ambientes mutáveis, o plano precisa conviver com descobertas, feedback e revisão de prioridades.">
      <blockquote className="max-w-4xl mx-auto text-center text-2xl font-medium text-foreground border-l-4 border-primary pl-6 py-4 mb-8">“É inútil tentar ignorar as mudanças e fingir que o amanhã será como ontem.”<footer className="text-sm text-muted-foreground mt-3">Peter Drucker, citado no material-base</footer></blockquote>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={Activity} title="Mudança contínua">Mercado, tecnologia, regulação e expectativas das pessoas evoluem ao mesmo tempo. O gerente de projetos deixa de proteger um plano estático e passa a proteger o <strong>valor pretendido</strong>.</InfoCard>
        <InfoCard icon={Network} title="Inovação colaborativa">Problemas complexos raramente são resolvidos por uma única especialidade. Ideação, diversidade de perspectivas e trabalho em equipe ampliam as alternativas antes da escolha.</InfoCard>
        <InfoCard icon={RefreshCw} title="Aprender para decidir">Na incerteza, não é possível eliminar todas as dúvidas na análise. É preciso criar evidências: observar, experimentar em pequena escala, medir e adaptar.</InfoCard>
      </div>
      <KeyTakeaway title="VUCA e BANI são lentes, não diagnósticos automáticos">Elas ajudam a formular perguntas melhores. Não substituem dados, contato com usuários, análise do contexto nem o julgamento da equipe. Um projeto também pode ter partes previsíveis e partes incertas, pedindo uma abordagem híbrida.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="vuca" kicker="Lente 1" title="VUCA: quatro desafios diferentes" description="A sigla reúne Volatility, Uncertainty, Complexity e Ambiguity. Separar os quatro elementos evita respostas genéricas: mais análise, mais experimentação e mais diálogo resolvem problemas diferentes.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        {vuca.map((item) => <InfoCard key={item.title} icon={item.icon} title={item.title} example={<>{item.example}<br /><strong className="text-foreground">Pergunta de diagnóstico:</strong> {item.question}</>}>{item.text}</InfoCard>)}
      </div>
      <ComparisonTable caption="Aplicação: lançamento de um novo atendimento acadêmico digital (cenário didático)" headers={["Dimensão", "Evidência no projeto", "Resposta gerencial útil"]} rows={[
        [<strong>Volatilidade</strong>, "Regras e volume de demanda mudam durante o lançamento.", "Ciclos curtos de decisão, backlog reordenado e margem de capacidade."],
        [<strong>Incerteza</strong>, "Não se sabe qual canal os estudantes preferirão.", "Protótipo, piloto com grupo pequeno e métricas de adoção."],
        [<strong>Complexidade</strong>, "Mudar um formulário afeta cobrança, documentos e sistemas legados.", "Mapear dependências e reunir equipe multidisciplinar ponta a ponta."],
        [<strong>Ambiguidade</strong>, "‘Bom atendimento’ significa coisas diferentes para alunos e gestores.", "Definir critérios observáveis de valor com os envolvidos."],
      ]} />
    </LessonSection>

    <LessonSection id="bani" kicker="Lente 2" title="BANI: a experiência de sistemas e pessoas" description="O material apresenta BANI como uma evolução da leitura do contexto: frágil, ansioso, não linear e incompreensível. A interpretação mais útil é complementar: VUCA destaca características do ambiente; BANI evidencia como sistemas e pessoas reagem a ele.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        {bani.map((item) => <InfoCard key={item.title} icon={item.icon} title={item.title} example={<><strong className="text-foreground">Resposta associada:</strong> {item.response}</>}>{item.text}</InfoCard>)}
      </div>
      <ComparisonTable headers={["Sinal no cotidiano", "Leitura BANI", "Conduta recomendada"]} rows={[
        ["Um único especialista domina todo o processo e sua ausência paralisa o serviço.", "Fragilidade", "Compartilhar conhecimento, documentar decisões e criar capacidade de substituição."],
        ["A equipe esconde problemas por medo de punição.", "Ansiedade", "Liderar com escuta, transparência e foco na aprendizagem, não na culpa."],
        ["Uma pequena alteração de regra interrompe várias áreas.", "Não linearidade", "Testar em escala limitada e observar efeitos antes de expandir."],
        ["Há dezenas de indicadores, mas ninguém sabe o que melhorar.", "Incompreensibilidade", "Selecionar poucas métricas ligadas ao valor e discutir seu significado."],
      ]} />
    </LessonSection>

    <LessonSection id="respostas" kicker="Do diagnóstico à ação" title="Gestão adaptativa sem abandonar responsabilidade" description="Ser adaptativo não é improvisar. O time mantém direção, limites, qualidade e transparência, mas revê o caminho com frequência à medida que aprende.">
      <div className="mb-8"><FlowSteps steps={[
        { title: "Perceber", detail: "Observar cliente, dados, ambiente e dependências." },
        { title: "Dar sentido", detail: "Discutir hipóteses e tornar incertezas explícitas." },
        { title: "Experimentar", detail: "Escolher o menor teste capaz de gerar evidência." },
        { title: "Medir", detail: "Comparar resultado, valor, risco e aprendizado." },
        { title: "Adaptar", detail: "Manter, ajustar ou interromper com transparência." },
      ]} /></div>
      <ComparisonTable headers={["Decisão de gestão", "Ênfase preditiva", "Ênfase adaptativa"]} rows={[
        ["Planejamento", "Detalhar antecipadamente o caminho conhecido.", "Planejar por horizontes e revisar com evidências."],
        ["Escopo", "Proteger requisitos estáveis e controlar alterações.", "Priorizar valor e negociar o que entra em cada ciclo."],
        ["Risco", "Reduzir desvios de um plano viável.", "Reduzir incerteza cedo por protótipos, pilotos e integração frequente."],
        ["Progresso", "Percentual de tarefas e marcos concluídos.", "Resultado utilizável, feedback, fluxo e valor percebido."],
        ["Liderança", "Coordenar especialidades e controlar exceções.", "Dar direção, remover impedimentos e criar condições para decisão próxima do trabalho."],
      ]} />
      <div className="mt-8"><KeyTakeaway title="Não existe ‘ágil’ para todo problema">Se requisitos, tecnologia e solução são estáveis e conhecidos, práticas preditivas podem ser econômicas. Se a necessidade ou a solução é incerta, ciclos empíricos ganham importância. A escolha deve ser explícita, por parte do trabalho, e revisada quando o contexto muda.</KeyTakeaway></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Diagnóstico de um projeto em ambiente mutável">
      <PracticeBlock title="Clínica Vida+: nova jornada de agendamento" scenario={<p>A clínica deseja implantar agendamento digital. O volume de pacientes varia após campanhas; ninguém sabe se o público mais velho usará o canal; recepção, médicos e convênios possuem regras diferentes; e ‘sucesso’ significa rapidez para a direção, mas facilidade e acolhimento para os pacientes.</p>} tasks={["Identifique uma evidência de cada letra do VUCA.", "Aponte um risco BANI para as pessoas ou para o sistema.", "Proponha um experimento pequeno e duas medidas de aprendizagem.", "Explique o que continuaria planejado e controlado, mesmo com abordagem adaptativa."]}>
        <div className="space-y-3">
          <p><strong>V:</strong> demanda variável após campanhas; <strong>U:</strong> adoção desconhecida pelo público; <strong>C:</strong> interdependência entre recepção, agenda, médicos e convênios; <strong>A:</strong> critérios de sucesso conflitantes.</p>
          <p><strong>BANI:</strong> o sistema pode ser frágil se depender apenas da recepcionista mais experiente; a equipe pode ficar ansiosa se temer substituição; uma falha de integração pode gerar efeitos não lineares; muitos dados podem tornar a jornada incompreensível.</p>
          <p><strong>Experimento:</strong> pilotar duas especialidades durante duas semanas, mantendo o atendimento presencial. Medir taxa de conclusão, tempo até a confirmação, necessidade de ajuda e satisfação por perfil de paciente. Revisar o fluxo com recepção e pacientes antes de expandir.</p>
          <p><strong>Controles preservados:</strong> privacidade, segurança, regras dos convênios, critérios de qualidade, orçamento e responsabilidade pelas decisões. Adaptação muda o modo de aprender, não elimina governança.</p>
        </div>
      </PracticeBlock>
    </LessonSection>
  </>
);

export default MundoVucaContent;
