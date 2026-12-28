import { BookOpen, ClipboardCheck, Compass, FileText, MessageCircle, Repeat, Search, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const OrientacoesContent = () => (
  <>
    <LessonSection id="trilha" kicker="Como estudar" title="Uma trilha do conceito à aplicação" description="Estude as abordagens na ordem proposta, mas não as memorize como receitas isoladas. Em cada aula, procure propósito, valores, práticas, evidências e condições de uso. O objetivo é conseguir escolher e adaptar com discernimento.">
      <div className="mb-8"><FlowSteps steps={[{ title: "1. Visão geral", detail: "Compare propósitos e diferenças." }, { title: "2. Scrum", detail: "Estrutura empírica de trabalho." }, { title: "3. XP", detail: "Práticas de engenharia e feedback." }, { title: "4. Lean", detail: "Valor, desperdício e sistema." }, { title: "5. Kanban", detail: "Fluxo, WIP e evolução." }]} /></div>
      <div className="grid md:grid-cols-3 gap-5">
        <InfoCard icon={Search} title="Antes de estudar" example="Que problema você observa: requisitos incertos, defeitos, filas ou excesso de trabalho?">Leia os objetivos e registre uma pergunta própria. Uma pergunta concreta orienta a leitura e facilita transferir o conceito para seu contexto.</InfoCard>
        <InfoCard icon={BookOpen} title="Durante" example="Como essa prática criaria transparência, qualidade ou feedback na Clínica Vida+?">Compare os exemplos, reconstrua os fluxos sem olhar e anote diferenças entre práticas que parecem semelhantes.</InfoCard>
        <InfoCard icon={Repeat} title="Depois" example="Qual pequeno experimento você faria e qual medida mostraria seu efeito?">Realize a atividade, explique a escolha para outra pessoa e revise os erros. Recuperar e aplicar consolida mais do que reler.</InfoCard>
      </div>
    </LessonSection>

    <LessonSection id="roteiro" kicker="Estudo ativo" title="Roteiro sugerido para cada aula" description="Adapte o tempo à sua disponibilidade. O importante é alternar compreensão, recuperação, aplicação e feedback, produzindo um artefato pequeno em cada encontro.">
      <ComparisonTable headers={["Etapa", "Sugestão", "Produto de aprendizagem"]} rows={[
        ["1. Preparar — 10 min", "Ler objetivos, escrever dúvidas e recordar o que já sabe.", "Duas perguntas e uma hipótese inicial."],
        ["2. Compreender — 25 min", "Estudar conceitos, exemplos e tabelas; identificar relações.", "Mapa com propósito, práticas e evidências."],
        ["3. Recuperar — 10 min", "Fechar o material e explicar o tema com suas palavras.", "Resumo falado ou escrito sem consulta."],
        ["4. Aplicar — 30 min", "Resolver a atividade e justificar decisões.", "Artefato do projeto: Sprint, ciclo XP, fluxo Lean ou quadro Kanban."],
        ["5. Revisar — 15 min", "Comparar com o encaminhamento e discutir com colegas.", "Correções, dúvidas restantes e próximo passo."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8"><InfoCard icon={Users} title="Estudo em grupo">Cada pessoa assume uma perspectiva — cliente, equipe, operação ou gestão — e questiona a solução. Compare escolhas sem transformar preferência pessoal em regra.</InfoCard><InfoCard icon={MessageCircle} title="Explicar para compreender">Apresente em cinco minutos: qual problema a abordagem trata, como funciona, o que não resolve e qual evidência mostraria aprendizagem.</InfoCard></div>
    </LessonSection>

    <LessonSection id="comparativo" kicker="Guia de consulta" title="O que observar em cada abordagem" description="Use o quadro como índice de revisão. As abordagens podem ser combinadas: Scrum não elimina práticas de engenharia; Kanban não impede cadência; Lean influencia todas as demais.">
      <ComparisonTable headers={["Abordagem", "Pergunta central", "Artefato da atividade"]} rows={[
        [<strong>Scrum</strong>, "Como organizar um time empírico em torno de uma meta e um incremento?", "Sprint Goal, seleção de backlog, eventos e critérios de Done."],
        [<strong>XP</strong>, "Como sustentar mudanças com qualidade técnica e feedback rápido?", "Pequena história, testes, TDD, integração e refatoração."],
        [<strong>Lean</strong>, "O que gera valor e onde estão desperdício, aprendizado e restrição?", "Mapa de fluxo, desperdícios e experimento de melhoria."],
        [<strong>Kanban</strong>, "Como tornar o trabalho atual visível e melhorar seu fluxo evolutivamente?", "Quadro, políticas, limites de WIP e métricas de fluxo."],
      ]} />
      <div className="mt-8"><KeyTakeaway title="Não avalie apenas presença de práticas">Um quadro existe, mas há limite de WIP? Uma Sprint existe, mas há incremento? TDD existe, mas os testes guiam o design? A evidência do propósito vale mais que o nome da prática.</KeyTakeaway></div>
    </LessonSection>

    <LessonSection id="avaliacao" kicker="Evidências de aprendizagem" title="Autoavaliação e síntese da unidade">
      <div className="grid md:grid-cols-3 gap-5 mb-8"><InfoCard icon={Compass} title="Compreendo">Explico propósito e diferenças sem depender de definições decoradas.</InfoCard><InfoCard icon={FileText} title="Aplico">Construo um artefato coerente com um problema e justifico minhas escolhas.</InfoCard><InfoCard icon={ClipboardCheck} title="Reflito">Reconheço riscos, limites e evidências; proponho melhoria e reviso minha resposta.</InfoCard></div>
      <PracticeBlock title="Síntese: escolha e combine com justificativa" scenario={<p>Escolha um projeto real ou use a Clínica Vida+. A equipe possui requisitos mutáveis, defeitos recorrentes e longas filas de aprovação. A direção deseja adotar um único método que resolva tudo imediatamente.</p>} tasks={["Descreva o problema antes de nomear uma abordagem.", "Escolha uma estrutura inicial e duas práticas complementares.", "Defina o artefato que produzirá e o que observará em 30 dias.", "Explique o que a combinação ainda não resolverá sem apoio organizacional."]}>
        <div className="space-y-3"><p><strong>Encaminhamento:</strong> uma resposta possível é Scrum para ciclos de valor, XP para testes/integração e Kanban para visualizar aprovações e limitar WIP, com Lean orientando a análise do fluxo. Outras combinações são válidas se a justificativa partir dos problemas.</p><p><strong>Evidências:</strong> incrementos utilizáveis, defeitos, tempo de espera, trabalho em andamento e feedback dos usuários. Não escolha apenas quantidade de reuniões ou velocidade.</p><p><strong>Limites:</strong> políticas de aprovação, contratos rígidos, orçamento e incentivos individuais podem exigir mudança organizacional. A equipe não deve ser responsabilizada por restrições que não controla.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default OrientacoesContent;
