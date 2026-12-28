import { Banknote, Building2, GraduationCap, Hammer, HeartHandshake, Megaphone, Network, RefreshCw, Scale, ShoppingCart, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const ondas = [
  { icon: Users, title: "1ª onda — Times ágeis", text: "O foco está em equipes que entregam valor por ciclos iterativos, colaboração e aprendizagem. Scrum, XP, Kanban e outras abordagens tornam o trabalho mais empírico.", question: "Como uma equipe entrega e aprende melhor?" },
  { icon: Network, title: "2ª onda — Ágil em escala", text: "O desafio passa a ser coordenar múltiplas equipes, dependências, produtos e portfólios sem perder foco no cliente nem recriar burocracia.", question: "Como alinhar vários times sem sufocar sua autonomia?" },
  { icon: Building2, title: "3ª onda — Business Agility", text: "A agilidade alcança estratégia, estrutura, liderança, orçamento, operações e funções de negócio. A organização inteira aprende a se adaptar e criar valor.", question: "Como a organização inteira responde e gera mudança?" },
];

const areas = [
  { icon: Megaphone, title: "Marketing", text: "Aprendizagem validada, campanhas iterativas, descoberta do cliente e muitos pequenos experimentos em vez de poucas grandes apostas.", example: "Testar duas mensagens em públicos pequenos, medir conversão e redistribuir o investimento semanalmente." },
  { icon: HeartHandshake, title: "Recursos Humanos", text: "Redes colaborativas, transparência, adaptabilidade, desenvolvimento contínuo e equipes autônomas substituem ações pontuais e foco exclusivamente burocrático.", example: "Melhorar a admissão em ciclos, com recém-contratados avaliando a jornada e o time ajustando etapas." },
  { icon: Scale, title: "Jurídico", text: "Clientes como parceiros, equipes multidisciplinares, entrega precoce de serviço valioso e flexibilidade diante de mudanças legais e sociais.", example: "Priorizar pareceres por risco, entregar orientações parciais úteis e visualizar esperas e retrabalho." },
  { icon: GraduationCap, title: "Educação", text: "Conteúdos em pequenas unidades, ciclos de prática e feedback, transparência de objetivos e colaboração entre estudantes.", example: "Dividir um projeto em entregas semanais, revisar aprendizagem e adaptar o plano de ensino às dificuldades observadas." },
  { icon: ShoppingCart, title: "Vendas", text: "Reuniões curtas, metas de curto prazo, adaptação ao mercado, registro das interações e métricas para acompanhar a jornada do cliente.", example: "Revisar semanalmente o funil, testar uma abordagem e aprender com perdas e objeções reais." },
  { icon: Hammer, title: "Engenharia e construção", text: "Priorização intensa, pacotes de trabalho, reuniões diárias, quadros visuais e coordenação de fornecedores para lidar com prazo e condições críticas.", example: "Organizar uma reforma por setores e entregas utilizáveis, inspecionando restrições no local todos os dias." },
  { icon: Banknote, title: "Finanças e bancos", text: "Cliente em primeiro lugar, decisões rápidas de canal, ciclos de testar–aprender–ajustar e integração entre canais físicos e digitais.", example: "Testar uma nova jornada de atendimento em poucas agências antes de alterar toda a rede." },
];

const EvolucaoAgilContent = () => (
  <>
    <LessonSection id="ondas" kicker="Expansão da agilidade" title="Três ondas: time, escala e negócio" description="As ondas representam ampliação do escopo de aplicação, não substituição de práticas anteriores. Business Agility ainda depende de times capazes de entregar e aprender; escala ainda exige coordenação e clareza de valor.">
      <div className="grid lg:grid-cols-3 gap-5 mb-8">{ondas.map((onda) => <InfoCard key={onda.title} icon={onda.icon} title={onda.title} example={<strong className="text-foreground">{onda.question}</strong>}>{onda.text}</InfoCard>)}</div>
      <KeyTakeaway title="Escalar não significa multiplicar cerimônias">Antes de criar novas camadas, verifique se o problema é realmente de coordenação. Muitas vezes, reduzir dependências, organizar equipes em torno de fluxos de valor e esclarecer objetivos produz mais agilidade do que adicionar controles.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="marcos" kicker="Linha do tempo do material" title="Marcos que ampliaram a conversa" description="A linha do tempo abaixo organiza os marcos citados no material. As datas indicam publicações ou lançamentos específicos, não o início absoluto de cada ideia. O Manifesto Ágil é de 2001, conforme a própria unidade apresenta anteriormente.">
      <ComparisonTable headers={["Ano", "Marco", "Contribuição para a evolução"]} rows={[
        [<strong>2001</strong>, "Publicação do Manifesto Ágil", "Valores e princípios comuns para abordagens ágeis de desenvolvimento."],
        [<strong>2007</strong>, "The Enterprise and Scrum", "A conversa sobre Scrum alcança a organização além de equipes isoladas."],
        [<strong>2008</strong>, "Escalando o Lean e o Desenvolvimento Ágil", "Lean e pensamento sistêmico ampliam a visão de fluxo e coordenação."],
        [<strong>2009</strong>, "The Principles of Product Development FLOW", "Fluxo, filas e economia do desenvolvimento orientam decisões de produto."],
        [<strong>2010</strong>, "Radical Management, Management 3.0 e Agile Coaching Institute", "Gestão, liderança e desenvolvimento de pessoas entram no centro da transformação."],
        [<strong>2011</strong>, "Lançamento da certificação PMI-ACP", "A agilidade ganha espaço na comunidade profissional de gerenciamento de projetos."],
        [<strong>2012</strong>, "Lançamento do SAFe", "Frameworks explícitos de escala estruturam coordenação entre equipes e portfólio."],
        [<strong>2013</strong>, "Why the Lean Startup Changes Everything", "Experimentação e aprendizagem validada aproximam agilidade, inovação e estratégia."],
        [<strong>A partir de 2016</strong>, "Business Agility no horizonte da unidade", "A agilidade passa a ser discutida como capacidade organizacional ampla."],
      ]} />
    </LessonSection>

    <LessonSection id="fora-ti" kicker="Transferência de princípios" title="Ágil para fora da TI" description="O objetivo não é copiar vocabulário ou papéis de software. Cada área traduz aprendizagem, colaboração, fluxo e feedback para seu próprio serviço, mantendo regulação, ética e características do trabalho.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">{areas.map((area) => <InfoCard key={area.title} icon={area.icon} title={area.title} example={area.example}>{area.text}</InfoCard>)}</div>
      <ComparisonTable caption="Perguntas para adaptar sem copiar" headers={["Pergunta", "Exemplo de resposta em RH"]} rows={[
        ["Quem é o cliente e qual valor recebe?", "Candidatos, pessoas contratadas, gestores e equipes; uma admissão clara, rápida e acolhedora."],
        ["Qual é a menor entrega útil?", "Um guia de primeiro dia testado com um grupo, antes de redesenhar toda a integração."],
        ["Quais feedbacks são necessários?", "Dúvidas, tempo de conclusão, retrabalho documental e percepção de acolhimento."],
        ["Que práticas ajudam o fluxo?", "Backlog visível, reunião curta de impedimentos e limite de processos simultâneos."],
        ["O que não pode ser sacrificado?", "Privacidade, legislação trabalhista, equidade e qualidade dos registros."],
      ]} />
    </LessonSection>

    <LessonSection id="casos" kicker="Exemplos do material" title="Da campanha iterativa à reconstrução prioritária" description="Os casos mostram que agilidade não depende de entregar software: depende de quebrar trabalho, coordenar pessoas, inspecionar resultados e adaptar decisões com disciplina.">
      <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2"><Megaphone className="w-5 h-5 text-primary" /> Marketing tradicional × marketing ágil</h3>
      <div className="mb-10"><ComparisonTable headers={["Dimensão", "Ênfase tradicional", "Ênfase ágil"]} rows={[
        ["Horizonte", "Planejamento longo, com campanha fechada.", "Leitura frequente do contexto e ajustes em ciclos curtos."],
        ["Cadência", "Poucas revisões ao longo do ano.", "Aprendizagem contínua, inclusive diária quando necessário."],
        ["Execução", "Plano predefinido e relativamente rígido.", "Criatividade e adaptação sustentadas por evidências."],
        ["Entrega", "Grande campanha concentrada.", "Pequenos experimentos e conteúdo atualizado."],
        ["Progresso", "Cumprimento do plano e entrega das peças.", "Aprendizagem validada e valor para o cliente."],
      ]} /></div>
      <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2"><Hammer className="w-5 h-5 text-primary" /> Reabilitação de um shopping em 30 dias</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">O material apresenta um projeto de reabilitação após desastre climático no Peru. O prazo era fechado, as condições eram caóticas e o trabalho foi dividido em cinco setores com doze lojas cada, além de banheiros, pisos, fachadas e serviços complementares. Backlog priorizado, pacotes de trabalho, Sprints, reuniões diárias e quadros visuais apoiaram a coordenação de engenheiros e subcontratados.</p>
      <ComparisonTable headers={["Decisão observada", "Princípio ágil", "Lição transferível"]} rows={[
        ["Setores e pacotes de trabalho", "Fatiamento e entregas menores", "Dividir sem perder a visão do resultado completo."],
        ["Prioridade muito alta para lojas e alta para instalações essenciais", "Foco no essencial e no valor", "Em prazo restrito, explicitar o que não cabe é tão importante quanto priorizar."],
        ["Reunião diária com campo e subcontratados", "Inspeção e adaptação", "Decisões próximas do trabalho real reduzem espera e informação desatualizada."],
        ["Kanban e mapa de compras visíveis", "Transparência de fluxo e dependências", "Visualizar fornecimento e bloqueios é parte do trabalho, não um relatório acessório."],
      ]} />
      <div className="mt-8"><FlowSteps steps={[
        { title: "Escolher um problema real", detail: "Evitar transformação genérica." },
        { title: "Formar uma rede piloto", detail: "Reunir as competências do fluxo." },
        { title: "Praticar ciclos curtos", detail: "Entregar, inspecionar e adaptar." },
        { title: "Aprender com evidências", detail: "Resultado, cliente e sistema de trabalho." },
        { title: "Expandir com critério", detail: "Sustentar o que funcionou e rever o restante." },
      ]} /></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Projetar uma aplicação ágil fora da TI">
      <PracticeBlock title="RH: melhorar a integração de novos colaboradores" scenario={<p>Uma empresa identifica que novos colaboradores levam semanas para obter acessos, compreender rotinas e conhecer as áreas parceiras. O RH deseja “usar Scrum” e propõe copiar todos os eventos de um time de software. A diretoria espera somente que o processo fique mais rápido.</p>} tasks={["Defina cliente, valor e uma entrega mínima para o primeiro ciclo.", "Escolha práticas úteis sem copiar o framework automaticamente.", "Proponha três indicadores de resultado e aprendizagem.", "Explique como o piloto pode evoluir para Business Agility."]}>
        <div className="space-y-3">
          <p><strong>Valor e entrega:</strong> o cliente inclui o novo colaborador e as áreas que o recebem. Um primeiro incremento pode ser a jornada de integração de uma única função, com checklist de acessos, encontro com parceiros e orientação de primeira semana.</p>
          <p><strong>Práticas:</strong> backlog de problemas e melhorias, reunião curta para impedimentos, quadro visível, revisão com novos colaboradores e retrospectiva do grupo multidisciplinar. Nomes e frequência podem ser adaptados; os propósitos não devem desaparecer.</p>
          <p><strong>Indicadores:</strong> tempo até os acessos essenciais, conclusão das atividades da primeira semana sem retrabalho e percepção de clareza/acolhimento. Também é possível medir dúvidas recorrentes para orientar melhoria.</p>
          <p><strong>Rumo à Business Agility:</strong> envolver tecnologia, facilities, gestores e finanças no fluxo completo; alinhar incentivos e orçamento; replicar somente após aprender; e revisar políticas que mantêm filas ou silos. A transformação deixa de ser um projeto isolado do RH.</p>
        </div>
      </PracticeBlock>
    </LessonSection>
  </>
);

export default EvolucaoAgilContent;
