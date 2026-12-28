import { Eye, Gamepad2, Leaf, Link, Network, RefreshCw, Repeat, TrendingDown, Users, Workflow } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const FundamentosContent = () => (
  <>
    <LessonSection id="iid" kicker="Desenvolvimento iterativo e incremental" title="Repetir ciclos e somar incrementos utilizáveis" description="Iterar é repetir um ciclo de trabalho e aprendizagem; incrementar é acrescentar uma parte funcional ao que já existe. O material relaciona cada iteração — e até reuniões diárias — a ciclos PDCA de melhoria contínua.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={Repeat} title="Iterativo" example="Na segunda iteração, a equipe melhora o cadastro após observar pacientes usando a primeira versão.">Repetir planejar, executar, inspecionar e adaptar permite refinar tanto a solução quanto a forma de trabalhar.</InfoCard>
        <InfoCard icon={Workflow} title="Incremental" example="Primeiro agendamento de uma especialidade; depois cancelamento, remarcação e novas especialidades.">Cada ciclo acrescenta valor utilizável e integrado aos incrementos anteriores, em vez de entregar partes que só funcionam juntas no final.</InfoCard>
      </div>
      <FlowSteps steps={[{ title: "Plan — Planejar", detail: "Meta, hipótese e critérios." }, { title: "Do — Executar", detail: "Produzir o incremento e testar." }, { title: "Check — Verificar", detail: "Resultado, cliente e fluxo." }, { title: "Act — Agir", detail: "Adaptar produto e processo." }]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8"><InfoCard icon={TrendingDown} title="Cone da incerteza">No início, estimativas de custo e prazo variam muito. Com iterações, decisões e evidências, a incerteza tende a diminuir. Planejamento evolucionário não promete precisão antes do aprendizado.</InfoCard><InfoCard icon={RefreshCw} title="Múltiplos níveis de PDCA">Visão, roadmap, release, iteração e trabalho diário possuem ciclos próprios. Uma adaptação diária não deve substituir a revisão de valor ao final da iteração.</InfoCard></div>
    </LessonSection>

    <LessonSection id="origens" kicker="Bases apresentadas no material" title="Seis fontes para compreender os métodos ágeis" description="Scrum e outras abordagens reúnem influências de desenvolvimento iterativo, manufatura enxuta, sistemas complexos, cooperação, restrições e desenvolvimento de novos produtos. Elas explicam por que os métodos combinam fluxo, pessoas e empirismo.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={Leaf} title="Lean Manufacturing" example="Visualizar esperas e retrabalho; melhorar o processo com quem executa.">Qualidade total, Stop-the-Line, JIT, eliminação de desperdício e melhoria contínua. A visão do todo utiliza o conhecimento dos trabalhadores.</InfoCard>
        <InfoCard icon={Users} title="The New New Product Development Game" example="Competências se sobrepõem e o time avança junto, como no rugby.">Takeuchi e Nonaka (1986) destacam times auto-organizados, fases sobrepostas, multiaprendizado, controle sutil e transferência de conhecimento.</InfoCard>
        <InfoCard icon={Network} title="Sistemas complexos e Teoria do Caos" example="Experimentar e observar em vez de presumir que o plano detalhado controlará todos os efeitos.">Em sistemas dinâmicos, pequenas variações e interações dificultam previsões. Processos empíricos aprendem por observação contínua.</InfoCard>
        <InfoCard icon={Gamepad2} title="Teoria dos Jogos" example="Metas coletivas e compartilhamento evitam otimizações individuais que prejudicam o todo.">O dilema do prisioneiro ilustra a tensão entre decisão individual e cooperação. Confiança, comprometimento e colaboração mudam os incentivos.</InfoCard>
        <InfoCard icon={Link} title="Teoria das Restrições" example="Melhorar a aprovação que limita todo o fluxo, em vez de acelerar uma etapa que já produz fila.">O desempenho do sistema é limitado por suas restrições. Fortalecer outro elo não melhora necessariamente o resultado completo.</InfoCard>
        <InfoCard icon={Repeat} title="Desenvolvimento iterativo e incremental" example="Cada iteração entrega software integrado e gera aprendizado para a próxima.">Entregas funcionais e reflexões regulares materializam a melhoria contínua e reduzem incerteza progressivamente.</InfoCard>
      </div>
      <KeyTakeaway title="Visão holística é o elo comum">Não otimize indivíduo, departamento ou métrica isolada às custas do produto e do cliente. O objetivo compartilhado, o fluxo e o aprendizado conectam essas bases teóricas.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="restricoes" kicker="Teoria das Restrições — TOC" title="Cinco passos para otimizar o sistema" description="Goldratt compara a organização a uma corrente: a restrição é o elo que limita o desempenho. O material associa a TOC à identificação coletiva de obstáculos e a ações discutidas em planejamentos, revisões e retrospectivas.">
      <div className="mb-8"><FlowSteps steps={[{ title: "1. Identificar", detail: "Onde o fluxo realmente trava?" }, { title: "2. Explorar", detail: "A restrição está produzindo sem perdas evitáveis?" }, { title: "3. Subordinar", detail: "As demais etapas evitam sobrecarregá-la?" }, { title: "4. Elevar", detail: "Como ampliar sua capacidade ou remover a limitação?" }, { title: "5. Repetir", detail: "A restrição mudou? Recomece sem criar inércia." }]} /></div>
      <ComparisonTable caption="Aplicação: aprovação de convênios limita o agendamento" headers={["Passo", "Ação no exemplo", "Erro evitado"]} rows={[
        ["Identificar", "Medir filas e descobrir que 70% das esperas estão na validação do convênio.", "Escolher a restrição por opinião ou hierarquia."],
        ["Explorar", "Padronizar dados necessários e evitar retrabalho da pessoa que valida.", "Dar mais trabalho ou interrupções à restrição."],
        ["Subordinar", "Só liberar pedidos completos para validação e ajustar o ritmo das etapas anteriores.", "Aumentar o estoque de solicitações incompletas."],
        ["Elevar", "Integrar consulta automática para casos elegíveis e treinar mais uma pessoa.", "Investir em etapas que não mudam a vazão total."],
        ["Repetir", "Medir novamente; talvez a disponibilidade médica se torne a nova restrição.", "Presumir que a primeira melhoria resolve para sempre."],
      ]} />
      <div className="mt-8"><KeyTakeaway title="Restrições exigem escolhas">Recursos, pessoas, infraestrutura, tempo, escopo e qualidade não podem ser todos maximizados simultaneamente. Margens e prioridades explícitas evitam projetos ‘urgentes e críticos’ em que tudo é fixo e a equipe paga o custo.</KeyTakeaway></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Aplicar IID, PDCA e TOC a um projeto">
      <PracticeBlock title="Clínica Vida+: fila de confirmação" scenario={<p>A clínica demora dez dias para lançar o agendamento completo. Na primeira versão, o registro digital produz muitos pedidos incompletos, a validação de convênio concentra retrabalho e a confirmação só ocorre no dia seguinte. A equipe propõe mais campanhas de divulgação antes de corrigir o fluxo.</p>} tasks={["Explique por que mais divulgação pode piorar o resultado.", "Defina um incremento para a primeira iteração.", "Descreve um ciclo PDCA com medidas de verificação.", "Aplique os cinco passos da TOC ao fluxo."]}>
        <div className="space-y-3"><p><strong>Sistema:</strong> divulgar mais aumenta a entrada antes da validação, que já parece ser a restrição. A fila e o retrabalho crescem sem melhorar a vazão de agendamentos concluídos.</p><p><strong>Incremento:</strong> permitir registro completo e confirmação de uma especialidade e um convênio, em vez de lançar todos os serviços. O resultado precisa ser utilizável pelo paciente.</p><p><strong>PDCA:</strong> planejar redução de pedidos incompletos; executar validação na entrada e piloto; verificar lead time, devoluções e confirmações; adaptar o formulário e expandir somente se o fluxo suportar.</p><p><strong>TOC:</strong> identificar validação; explorar com dados completos; subordinar campanhas e entrada à capacidade; elevar com integração ou capacitação; medir novamente para encontrar a próxima restrição.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default FundamentosContent;
