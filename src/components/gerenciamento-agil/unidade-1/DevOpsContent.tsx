import { Bot, Gauge, HeartHandshake, Leaf, RefreshCw, Share2, ShieldCheck, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const calms = [
  { icon: HeartHandshake, title: "C — Cultura", text: "Responsabilidade compartilhada por entrega e operação, colaboração, segurança para expor falhas e foco no cliente.", example: "Desenvolvimento e operação analisam juntos um incidente sem buscar culpados." },
  { icon: Bot, title: "A — Automação", text: "Automatizar passos repetíveis e verificações para reduzir erro e obter feedback rápido, sem automatizar um processo ruim.", example: "Testes, build, verificações de segurança e implantação executados pelo pipeline." },
  { icon: Leaf, title: "L — Lean", text: "Pequenos lotes, limites de trabalho, eliminação de esperas e otimização do fluxo ponta a ponta.", example: "Uma mudança pequena atravessa o pipeline em vez de um pacote acumulado por meses." },
  { icon: Gauge, title: "M — Medição", text: "Dados de fluxo, qualidade, entrega e experiência orientam decisões e revelam consequências.", example: "Tempo de lead, falhas de mudança, disponibilidade e comportamento dos usuários." },
  { icon: Share2, title: "S — Compartilhamento", text: "Conhecimento, responsabilidade, ferramentas e lições circulam entre equipes.", example: "Runbooks, decisões e incidentes documentados e acessíveis a todos." },
];

const DevOpsContent = () => (
  <>
    <LessonSection id="devops" kicker="Conteúdo complementar à unidade" title="Agile decide e aprende; DevOps conecta entrega e operação" description="Agile enfatiza descoberta de valor, colaboração com cliente e adaptação. DevOps é uma abordagem cultural e de engenharia que aproxima desenvolvimento, operações, segurança e demais funções para entregar e operar serviços de forma confiável. Juntas, as abordagens encurtam o ciclo completo de aprendizagem.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={RefreshCw} title="Agile" example="O cliente testa agendamento em uma Sprint e o backlog muda com o aprendizado.">Trabalha com valor, necessidades, backlog, ciclos curtos e incrementos. Responde à pergunta: estamos construindo a coisa certa e aprendendo rápido?</InfoCard>
        <InfoCard icon={Users} title="DevOps" example="A mesma mudança é integrada, testada, implantada e monitorada por um fluxo confiável.">Trabalha com colaboração, fluxo de entrega, automação, operação e feedback técnico. Responde também: conseguimos construir, entregar e operar corretamente?</InfoCard>
      </div>
      <KeyTakeaway title="Incremento pronto não é necessariamente valor em produção">Uma Sprint pode terminar com um incremento utilizável e a organização ainda levar semanas para liberá-lo por filas manuais. DevOps ajuda a remover essa descontinuidade; o feedback do uso real retorna ao backlog e fecha o ciclo.</KeyTakeaway>
      <div className="mt-8"><ComparisonTable headers={["Sem integração Agile + DevOps", "Com integração"]} rows={[
        ["Equipe de desenvolvimento entrega para operação por repasse.", "Responsabilidade compartilhada pelo serviço e suas consequências."],
        ["Muitas mudanças acumuladas para uma liberação grande.", "Pequenas mudanças, testadas e rastreáveis."],
        ["Feedback limitado à revisão de requisitos.", "Feedback do cliente, pipeline, produção e operação."],
        ["Falha gera disputa entre áreas.", "Falha gera aprendizado, recuperação e melhoria do sistema."],
      ]} /></div>
    </LessonSection>

    <LessonSection id="calms" kicker="Referência de organização" title="CALMS: cinco dimensões do DevOps" description="CALMS reúne Cultura, Automação, Lean, Medição e Compartilhamento. A sigla evita reduzir DevOps à compra de ferramentas: automação só produz resultado sustentável quando comportamento, fluxo e aprendizagem também mudam.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{calms.map((item) => <InfoCard key={item.title} icon={item.icon} title={item.title} example={item.example}>{item.text}</InfoCard>)}</div>
    </LessonSection>

    <LessonSection id="pipeline" kicker="Entrega e operação" title="Um fluxo contínuo de evidências" description="Integração contínua verifica mudanças frequentemente; entrega ou implantação contínua automatiza o caminho até ambientes de uso, conforme a estratégia adotada. Telemetria e observabilidade ajudam a compreender o comportamento do serviço e orientar novas decisões.">
      <div className="mb-8"><FlowSteps steps={[{ title: "Priorizar", detail: "Valor e hipótese" }, { title: "Integrar", detail: "Mudança pequena e revisão" }, { title: "Validar", detail: "Build, testes e segurança" }, { title: "Entregar", detail: "Release e implantação controlada" }, { title: "Operar e aprender", detail: "Telemetria, usuário e backlog" }]} /></div>
      <ComparisonTable caption="Métricas em conjunto: velocidade e estabilidade" headers={["Métrica", "O que informa", "Cuidado de interpretação"]} rows={[
        ["Frequência de implantação", "Com que regularidade mudanças chegam ao ambiente de uso.", "Mais deploys não significam mais valor se a necessidade estiver errada."],
        ["Lead time para mudanças", "Tempo desde o compromisso da mudança até sua disponibilização.", "Defina o ponto inicial; não confunda com todo o lead time desde a ideia."],
        ["Taxa de falha de mudança", "Percentual de mudanças que exigem correção ou causam degradação.", "Analise severidade e contexto, não apenas o percentual."],
        ["Tempo de recuperação", "Quanto tempo leva para restaurar o serviço após uma falha.", "Recuperação rápida não elimina a necessidade de prevenção e aprendizado."],
        ["Disponibilidade e experiência", "Confiabilidade percebida e resultado para quem usa.", "Combine dados técnicos com comportamento e satisfação do cliente."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8"><InfoCard icon={ShieldCheck} title="Qualidade e segurança no fluxo">Testes, análise de vulnerabilidades, gestão de configuração, rollback ou recuperação e critérios de liberação fazem parte do trabalho. Velocidade sustentável depende de confiança.</InfoCard><InfoCard icon={Gauge} title="Evitar competição de métricas">Não use frequência de deploy para ranquear indivíduos. As medidas servem para inspecionar o sistema de entrega, identificar restrições e aprender com resultados.</InfoCard></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Conectar a Sprint ao valor em operação">
      <PracticeBlock title="Clínica Vida+: releases acumuladas" scenario={<p>A equipe conclui incrementos a cada duas semanas, mas a operação agrupa liberações a cada três meses. A implantação manual ocorre à noite, poucos testes são automatizados e os erros chegam por telefone à recepção. Desenvolvimento afirma que seu trabalho terminou quando o código foi entregue.</p>} tasks={["Explique a descontinuidade entre agilidade e entrega de valor.", "Proponha uma melhoria para cada dimensão do CALMS.", "Desenhe um pipeline mínimo com pontos de feedback.", "Escolha quatro métricas e explique como evitar seu uso punitivo."]}>
        <div className="space-y-3"><p><strong>Descontinuidade:</strong> o ciclo de duas semanas aprende com revisões internas, mas o paciente só recebe mudanças após meses. O risco se acumula e o feedback real chega tarde.</p><p><strong>CALMS:</strong> cultura com responsabilidade conjunta; automação de build, testes e deploy; Lean com pequenas releases e menos fila; medição de fluxo e falhas; compartilhamento de runbooks e incidentes.</p><p><strong>Pipeline:</strong> mudança pequena → revisão → build e testes → verificações de segurança → ambiente de validação → implantação controlada → monitoramento e feedback ao backlog. Critérios de privacidade e recuperação devem estar incluídos.</p><p><strong>Métricas:</strong> frequência de implantação, lead time para mudanças, taxa de falha e tempo de recuperação, combinadas com disponibilidade e experiência do paciente. Analise tendências do sistema, nunca produtividade individual.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default DevOpsContent;
