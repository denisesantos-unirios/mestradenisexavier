import { Brain, Compass, Eye, FlaskConical, HeartHandshake, ListChecks, RefreshCw, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const camadas = [
  { icon: Brain, title: "Mindset", text: "Modo de interpretar desafios, pessoas, incerteza e aprendizagem. É a lente que influencia escolhas mesmo quando nenhum manual oferece resposta pronta.", example: "Diante de um erro na entrega, a primeira pergunta é “o que o sistema de trabalho nos ensina?”, e não “quem será culpado?”." },
  { icon: HeartHandshake, title: "Valores", text: "Definem o que importa: colaboração, respeito, coragem, foco, abertura, comprometimento e valor para o cliente orientam preferências.", example: "Transparência significa mostrar um atraso cedo, com contexto e alternativas, em vez de maquiar o indicador." },
  { icon: Compass, title: "Princípios", text: "Guiam decisões recorrentes: entregar cedo, acolher mudanças, manter ritmo sustentável, simplificar e refletir regularmente sobre como melhorar.", example: "Para reduzir risco, a equipe escolhe validar a maior incerteza na próxima semana, não no encerramento do projeto." },
  { icon: ListChecks, title: "Práticas", text: "Tornam valores e princípios observáveis: backlog, Kanban, reuniões curtas, revisões, retrospectivas, testes e limites de trabalho em andamento.", example: "Uma retrospectiva só expressa mindset quando gera mudança real e acompanhamento, e não apenas uma lista de queixas." },
];

const MindsetAgilContent = () => (
  <>
    <LessonSection id="estrutura" kicker="Modelo do material" title="Valores definem, princípios guiam, práticas manifestam" description="Ágil é mais do que métodos, ferramentas ou eventos. Uma prática visível pode reproduzir antigos comportamentos de comando e controle; por isso, é necessário observar o motivo e o efeito de cada prática.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">{camadas.map((camada) => <InfoCard key={camada.title} icon={camada.icon} title={camada.title} example={camada.example}>{camada.text}</InfoCard>)}</div>
      <FlowSteps steps={[
        { title: "Mindset", detail: "Como interpretamos o trabalho e a mudança." },
        { title: "Valores", detail: "O que escolhemos priorizar." },
        { title: "Princípios", detail: "Como orientamos decisões." },
        { title: "Práticas", detail: "O que fazemos repetidamente." },
        { title: "Resultados", detail: "Valor e aprendizagem observáveis." },
      ]} />
      <div className="mt-8"><KeyTakeaway title="A relação também funciona no sentido inverso">Práticas bem conduzidas produzem experiências que ajudam a revisar crenças. Não é preciso “mudar a cultura” inteiramente antes de começar: comece com comportamentos concretos, aprenda com eles e consolide novos hábitos.</KeyTakeaway></div>
    </LessonSection>

    <LessonSection id="doing-being" kicker="Distinção essencial" title="Doing Agile × Being Agile" description="Fazer ágil é adotar práticas; ser ágil é incorporar aprendizagem, adaptação, autonomia e valores às decisões. O primeiro pode ser o ponto de partida, mas não deve ser confundido com a transformação completa.">
      <ComparisonTable headers={["Aspecto", "Doing Agile — fazer", "Being Agile — ser"]} rows={[
        ["Práticas", "Seguir o roteiro do Scrum, preencher quadro e realizar reuniões.", "Compreender por que a prática existe e adaptá-la sem perder seu propósito."],
        ["Mudança", "Executar o que foi planejado e tratar mudança como exceção.", "Inspecionar, experimentar e acolher mudanças com critérios."],
        ["Autonomia", "Aguardar instruções e usar o evento para prestar contas ao chefe.", "Assumir responsabilidade, colaborar e tomar boas decisões próximas do trabalho."],
        ["Erro", "Esconder falhas ou repetir o mesmo problema.", "Tornar o erro seguro para análise e transformar aprendizado em nova prática."],
        ["Sucesso", "Calendário cumprido e ferramentas implantadas.", "Valor entregue, fluxo saudável, cliente atendido e melhoria contínua."],
      ]} />
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        <InfoCard icon={Eye} title="Transparência real">O quadro mostra bloqueios, dívida técnica e trabalho não concluído. A informação não é editada para produzir uma aparência positiva.</InfoCard>
        <InfoCard icon={FlaskConical} title="Abertura a experimentar">A equipe formula hipóteses, testa em pequena escala e aceita rever decisões. “Sempre fizemos assim” deixa de ser evidência suficiente.</InfoCard>
        <InfoCard icon={Users} title="Empoderamento responsável">Autonomia vem com objetivo claro, competências, limites de decisão, diálogo e responsabilidade pelo resultado — não com abandono da equipe.</InfoCard>
      </div>
    </LessonSection>

    <LessonSection id="cultura" kicker="Transformação pelo comportamento" title="Novas experiências mudam antigas crenças" description="O modelo de Shook apresentado no material inverte a ideia de que basta mudar discursos para mudar condutas: aquilo que fazemos diariamente transforma valores e atitudes e, consequentemente, a cultura.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={RefreshCw} title="Modelo antigo de transformação">“Mudar o pensamento para mudar o comportamento.” Campanhas, slogans e treinamentos conceituais são úteis, mas insuficientes se o sistema continuar premiando culpa, silos e urgência permanente.</InfoCard>
        <InfoCard icon={Sparkles} title="Nova abordagem">“Mudar o comportamento para mudar o pensamento.” Praticar transparência, colaboração e revisão de prioridades cria evidências vivenciadas que sustentam novos valores.</InfoCard>
      </div>
      <ComparisonTable caption="Quatro experimentos culturais observáveis" headers={["Comportamento atual", "Experimento de 30 dias", "Evidência de mudança"]} rows={[
        ["Problemas aparecem tarde.", "Toda reunião começa por impedimentos e riscos, sem buscar culpados.", "Bloqueios são registrados antes e resolvidos mais cedo."],
        ["Muitas tarefas simultâneas.", "Limitar o trabalho em andamento e priorizar conclusão.", "Menos itens parados e menor tempo de ciclo."],
        ["Cliente participa só no final.", "Revisar uma entrega pequena com usuários a cada ciclo.", "Decisões de backlog registram evidências de uso."],
        ["Retrospectiva sem ação.", "Escolher uma melhoria, responsável e data de verificação.", "A ação anterior é revista e seu efeito discutido."],
      ]} />
    </LessonSection>

    <LessonSection id="lideranca" kicker="Papel da liderança" title="Direção e ambiente, não comando e controle" description="O mindset ágil não elimina liderança. Ele desloca sua ênfase: definir propósito, remover obstáculos, desenvolver pessoas e criar condições para que decisões competentes aconteçam em toda a rede.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <InfoCard icon={Compass} title="Dar contexto">Explicar estratégia, cliente, restrições e critérios de sucesso para que a autonomia tenha direção.</InfoCard>
        <InfoCard icon={ShieldCheck} title="Criar segurança">Permitir discordância, dúvidas e exposição de erros sem humilhação ou retaliação.</InfoCard>
        <InfoCard icon={Users} title="Desenvolver capacidade">Investir em aprendizagem, colaboração e competências distribuídas, reduzindo dependência de heróis.</InfoCard>
        <InfoCard icon={RefreshCw} title="Inspecionar o sistema">Observar fluxo, incentivos e estrutura; não atribuir às pessoas problemas criados pelo desenho do trabalho.</InfoCard>
      </div>
      <ComparisonTable headers={["Pergunta tradicional de controle", "Pergunta de liderança ágil"]} rows={[
        ["Por que você ainda não terminou?", "O que impede a conclusão e como posso ajudar a remover?"],
        ["Quem autorizou essa mudança?", "Que evidência temos, qual o impacto e quem precisa participar da decisão?"],
        ["Todos estão 100% ocupados?", "O trabalho está fluindo e estamos entregando o que mais importa?"],
        ["Quem é o responsável pelo erro?", "Que condições permitiram o erro e o que mudaremos no sistema?"],
      ]} />
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Diagnosticar o ‘falso ágil’ e propor uma mudança">
      <PracticeBlock title="Equipe que tem rituais, mas não aprende" scenario={<p>Uma equipe realiza reuniões diárias, usa um quadro Kanban e faz retrospectivas. Mesmo assim, a gerente distribui cada tarefa, proíbe mudanças durante o ciclo, exige que todos trabalhem em vários itens e encerra a retrospectiva sem nenhuma ação. Ao final, cobra apenas velocidade.</p>} tasks={["Classifique três comportamentos como Doing sem Being e justifique.", "Identifique valores e princípios contraditos pela gerente.", "Desenhe um experimento de 30 dias com comportamento observável.", "Defina duas evidências que mostrariam evolução do mindset, além da velocidade."]}>
        <div className="space-y-3">
          <p><strong>Doing sem Being:</strong> a reunião virou prestação de contas; o quadro apenas exibe tarefas distribuídas; a retrospectiva reproduz conversa sem adaptação. As práticas existem, mas seus propósitos de auto-organização, fluxo e melhoria não se realizam.</p>
          <p><strong>Contradições:</strong> falta respeito e confiança na distribuição rígida; abertura ao impedir mudanças e ocultar aprendizado; foco e ritmo sustentável com excesso de trabalho em andamento; coragem e melhoria quando a retrospectiva não gera ação.</p>
          <p><strong>Experimento:</strong> durante 30 dias, a equipe seleciona o próximo trabalho dentro de uma meta comum, adota limite de WIP e escolhe uma ação por retrospectiva. A gerente fornece contexto e remove impedimentos. As decisões e efeitos ficam visíveis.</p>
          <p><strong>Evidências:</strong> redução do tempo de ciclo e do número de itens parados; bloqueios comunicados mais cedo; ações de retrospectiva efetivamente concluídas; maior participação dos membros nas decisões e feedback de cliente incorporado ao backlog.</p>
        </div>
      </PracticeBlock>
    </LessonSection>
  </>
);

export default MindsetAgilContent;
