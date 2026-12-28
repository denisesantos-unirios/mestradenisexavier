import { BookOpen, Compass, FolderKanban, Layers, Lightbulb, PackageCheck, RefreshCw, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const IntroducaoContent = () => (
  <>
    <LessonSection id="projetos" kicker="Ponto de partida" title="Gerenciar projetos para entregar resultados" description="Um projeto é um esforço temporário para criar um produto, serviço ou resultado único. A gestão coordena pessoas, recursos, prazos, riscos e decisões; no contexto ágil, também cria condições para aprender antes que todas as respostas estejam disponíveis.">
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={FolderKanban} title="Projeto" example="Implantar o agendamento digital da Clínica Vida+ em seis meses.">Tem início e fim, objetivo e resultado singular. O término do projeto não significa o fim da evolução do produto.</InfoCard>
        <InfoCard icon={PackageCheck} title="Produto ou serviço" example="O agendamento continua sendo usado, medido, mantido e melhorado depois da implantação.">Tem ciclo de vida voltado a usuários e valor. Releases, melhorias e operação podem continuar por vários projetos e ciclos.</InfoCard>
        <InfoCard icon={Compass} title="Gerenciamento ágil" example="Uma meta orienta cada ciclo; pacientes e recepção inspecionam entregas e influenciam as próximas prioridades.">Define direção e limites, visualiza trabalho, entrega cedo e adapta o caminho com evidências, sem abandonar qualidade ou governança.</InfoCard>
      </div>
      <KeyTakeaway title="Projeto e produto exigem conversas diferentes">No projeto, perguntamos sobre objetivo, restrições e entrega. No produto, perguntamos sobre necessidade, uso, resultado e evolução. Uma implantação concluída no prazo pode fracassar se ninguém usar; por isso, tarefas concluídas não bastam como medida de sucesso.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="abordagens" kicker="Escolha consciente" title="Preditivo, ágil ou híbrido?" description="A abordagem depende da estabilidade dos requisitos, da tecnologia, das dependências, do risco e da necessidade de feedback. O material destaca que, em sistemas complexos e dinâmicos, processos empíricos e iterativos ajudam a lidar com a imprevisibilidade.">
      <ComparisonTable headers={["Dimensão", "Abordagem preditiva", "Abordagem ágil"]} rows={[
        ["Necessidade", "Conhecida e relativamente estável.", "Descoberta e refinada com o cliente."],
        ["Planejamento", "Mais detalhamento antecipado.", "Horizontes de planejamento e revisões frequentes."],
        ["Entrega", "Resultado concentrado em marcos maiores.", "Incrementos utilizáveis em ciclos curtos."],
        ["Mudança", "Controle formal de desvios e alterações.", "Mudança incorporada à priorização, com impacto transparente."],
        ["Progresso", "Marcos, tarefas e entregáveis concluídos.", "Resultado utilizável, feedback, valor e fluxo."],
        ["Risco", "Analisar e planejar respostas antes da execução.", "Reduzir incerteza cedo por experimentos e integração frequente."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8">
        <InfoCard icon={Layers} title="Híbrido não é bagunça">Um projeto pode contratar escopo e prazo de forma preditiva e descobrir a solução digital com Sprints. Cada parte precisa de regras claras de decisão, integração e aceite.</InfoCard>
        <InfoCard icon={RefreshCw} title="Ágil não é ausência de plano">Visão, roadmap, release, iteração e plano diário continuam existindo. A diferença é o nível de detalhe e a frequência com que o plano aprende com a realidade.</InfoCard>
      </div>
      <div className="mt-8"><FlowSteps steps={[{ title: "Visão", detail: "Por que e para quem?" }, { title: "Roadmap", detail: "Que resultados e em qual ordem?" }, { title: "Ciclo", detail: "Qual incremento aprende e entrega valor?" }, { title: "Feedback", detail: "O que os fatos mostram?" }, { title: "Adaptação", detail: "O que muda no próximo ciclo?" }]} /></div>
    </LessonSection>

    <LessonSection id="competencias" kicker="Competências do material" title="Analisar, contextualizar e criar" description="A unidade propõe senso crítico, capacidade de contextualização, identificação e solução de problemas e criação de novas ideias e conhecimentos. Essas competências se desenvolvem com prática, evidências e reflexão — não pela memorização de nomes de cerimônias.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <InfoCard icon={BookOpen} title="Senso crítico">Questionar premissas, diferenciar fatos de opiniões e avaliar se a prática escolhida realmente resolve o problema.</InfoCard>
        <InfoCard icon={Compass} title="Contextualização">Considerar cliente, cultura, regulação, tecnologia e restrições antes de copiar um framework.</InfoCard>
        <InfoCard icon={Users} title="Solucionar problemas">Investigar causas com quem executa e recebe o trabalho; experimentar e medir o efeito da mudança.</InfoCard>
        <InfoCard icon={Lightbulb} title="Criar conhecimento">Registrar decisões, compartilhar lições e transformar experiências em novas práticas organizacionais.</InfoCard>
      </div>
      <ComparisonTable caption="Perguntas que acompanham qualquer projeto ágil" headers={["Momento", "Perguntas de aprendizagem", "Evidência"]} rows={[
        ["Antes do ciclo", "Qual problema e qual hipótese são mais importantes?", "Meta, critérios de valor e riscos explícitos."],
        ["Durante", "O que está bloqueando o fluxo e o que estamos descobrindo?", "Trabalho visível, impedimentos e decisões atualizadas."],
        ["Na revisão", "O incremento funciona e atende à necessidade?", "Demonstração, uso, dados e feedback."],
        ["Na retrospectiva", "Que mudança no sistema de trabalho testaremos?", "Uma ação, responsável e data de inspeção."],
      ]} />
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Escolher a abordagem e o primeiro aprendizado">
      <PracticeBlock title="Clínica Vida+: implantação do agendamento" scenario={<p>A clínica precisa integrar agendas de médicos, regras de convênios e atendimento aos pacientes. As regras de segurança são conhecidas, mas a melhor jornada digital ainda não foi validada. A direção quer toda a solução detalhada antes de conversar com usuários.</p>} tasks={["Separe os elementos conhecidos dos incertos.", "Escolha uma abordagem para cada parte do trabalho.", "Defina o primeiro incremento e a evidência de valor.", "Indique como as quatro competências seriam exercitadas."]}>
        <div className="space-y-3"><p><strong>Conhecido:</strong> privacidade, autenticação, regras de convênios e integridade da agenda. <strong>Incerto:</strong> preferência de canal, dúvidas dos pacientes, ordem das etapas e esforço de integração.</p><p><strong>Abordagem:</strong> critérios regulatórios e arquitetura mínima podem ser planejados antecipadamente; a jornada deve ser descoberta iterativamente. A combinação é híbrida, com integração e aceite contínuos.</p><p><strong>Primeiro incremento:</strong> agendar uma especialidade com um convênio, para um grupo pequeno. Medir conclusão, tempo, erros e necessidade de ajuda antes de ampliar.</p><p><strong>Competências:</strong> questionar a premissa de detalhar tudo; contextualizar por perfil de paciente; resolver a maior incerteza; registrar e compartilhar o aprendizado com a organização.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default IntroducaoContent;
