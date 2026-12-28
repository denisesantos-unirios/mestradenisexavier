import { Brain, Building2, Code2, Eye, HeartHandshake, RefreshCw, Settings, ShieldCheck, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const MindsetContent = () => (
  <>
    <LessonSection id="mindset" kicker="Pessoas e ambiente" title="Mindset é a forma de decidir e agir" description="O material encerra a unidade reforçando que não se deve culpar a ferramenta: pessoas tomam decisões. Valores, postura, sentido de equipe, comunicação, iteração real e colaboração precisam aparecer no cotidiano.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <InfoCard icon={Brain} title="Aprender" example="Uma hipótese refutada altera o backlog; o time não esconde o resultado para proteger o plano.">Reconhecer que nem todas as respostas estão disponíveis e usar evidência para adaptar.</InfoCard>
        <InfoCard icon={HeartHandshake} title="Confiar e colaborar" example="Problemas são apresentados cedo e outras competências ajudam a resolvê-los.">Criar segurança para discordar, pedir ajuda e compartilhar conhecimento sem medo de punição.</InfoCard>
        <InfoCard icon={Users} title="Pensar como equipe" example="O resultado pertence ao grupo; ninguém otimiza sua tarefa deixando uma fila para o próximo.">Substituir competição individual por objetivo comum, responsabilidade coletiva e medidas do todo.</InfoCard>
        <InfoCard icon={RefreshCw} title="Iterar de verdade" example="Cada ciclo produz resultado utilizável, revisão e uma adaptação observável.">Realizar eventos não basta: o trabalho e a forma de trabalhar precisam mudar com o que foi inspecionado.</InfoCard>
      </div>
      <KeyTakeaway title="Comportamento = f(P, E)">A referência a Kurt Lewin no material expressa que comportamento depende da personalidade e do ambiente. Não basta pedir coragem se a organização pune más notícias; não basta pedir colaboração se os incentivos premiam apenas resultados individuais.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="equipes" kicker="Equipes que sustentam agilidade" title="Autonomia com propósito e interfuncionalidade" description="A unidade destaca transcendência, autonomia, interfuncionalidade e equipes pequenas. O desempenho do time tem maior impacto que a busca por desempenho individual isolado.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={Eye} title="Transcendência" example="O agendamento deixa de ser ‘tarefa de TI’ e passa a ser uma jornada de acesso do paciente.">Um objetivo maior que a tarefa individual inspira colaboração e dá significado às escolhas.</InfoCard>
        <InfoCard icon={Users} title="Autonomia e interfuncionalidade" example="Negócio, recepção, tecnologia e operação conseguem concluir um incremento juntos.">A equipe decide e improvisa dentro de limites claros, com as competências necessárias para concluir o trabalho.</InfoCard>
      </div>
      <ComparisonTable headers={["Sistema antigo", "Mudança de ambiente", "Comportamento esperado"]} rows={[
        ["Erro gera busca por culpado.", "Análise sem culpa e foco nas condições do sistema.", "Falhas e riscos aparecem cedo."],
        ["Cada área tem meta local.", "Meta de valor e fluxo compartilhada.", "Pessoas ajudam na restrição, mesmo fora de sua especialidade."],
        ["Chefe decide detalhes técnicos.", "Líder dá contexto e limites; equipe decide o como.", "Decisões mais rápidas e maior responsabilidade."],
        ["Conhecimento fica com especialistas.", "Pares, revisão, demonstrações e registros compartilhados.", "Menos dependência e mais aprendizado."],
      ]} />
    </LessonSection>

    <LessonSection id="desafios" kicker="Diagnóstico do material" title="Quatro níveis de impedimentos" description="Os desafios finais do PDF separam processo, práticas dos envolvidos, engenharia de produtos e questões organizacionais. Essa separação ajuda a agir na causa correta, sem esperar que a equipe resolva sozinha restrições institucionais.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={Settings} title="1. Processo" example="Reuniões longas, atrasos, microgerenciamento e quadro desatualizado.">Inspecionar se eventos e artefatos cumprem seus propósitos; remover burocracia e recuperar transparência.</InfoCard>
        <InfoCard icon={Users} title="2. Práticas dos envolvidos" example="Interrupções, trabalho fora da iteração e pessoas distribuídas em muitos projetos.">Proteger foco, estabilizar colaboração e negociar entradas com visibilidade de capacidade.</InfoCard>
        <InfoCard icon={Code2} title="3. Engenharia de produtos" example="Produto não testado na iteração, integração ausente, PO distante e backlog sem refinamento.">Integrar, testar e refinar continuamente; aproximar PO e cliente do trabalho.</InfoCard>
        <InfoCard icon={Building2} title="4. Questões organizacionais" example="Escopo, preço e prazo fixos; políticas ineficazes e recompensas individuais.">Rever governança, contratos, orçamento e incentivos que contradizem aprendizagem e valor.</InfoCard>
      </div>
      <FlowSteps steps={[{ title: "Observar", detail: "Fatos e efeitos, não rótulos." }, { title: "Localizar", detail: "Qual dos quatro níveis contém a causa?" }, { title: "Experimentar", detail: "Uma mudança pequena e segura." }, { title: "Medir", detail: "Comportamento, fluxo e resultado." }, { title: "Institucionalizar", detail: "Compartilhar e ajustar políticas." }]} />
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Mudar o ambiente, não apenas cobrar atitude">
      <PracticeBlock title="Retrospectiva que sempre culpa a equipe" scenario={<p>O time não conclui testes na iteração porque integração depende de outra área e seus membros participam de quatro projetos. A alta gestão mantém preço, prazo e escopo fixos, premia produtividade individual e afirma que ‘falta mindset’. O líder técnico determina cada decisão e o quadro só é atualizado antes da revisão.</p>} tasks={["Classifique os impedimentos nos quatro níveis.", "Explique por que exigir mindset não resolve o problema.", "Proponha um experimento de 30 dias com apoio da organização.", "Defina evidências comportamentais e de engenharia para avaliar o efeito."]}>
        <div className="space-y-3"><p><strong>Quatro níveis:</strong> microgerenciamento e quadro artificial no processo; múltiplos projetos nas práticas dos envolvidos; testes e integração incompletos na engenharia; restrições fixas e prêmio individual na organização.</p><p><strong>Ambiente:</strong> o sistema gera interrupção, dependência e competição. Exigir atitude sem alterar essas condições produz culpa e ocultação, não agilidade.</p><p><strong>Experimento:</strong> reduzir alocação paralela, estabelecer integração contínua com a área parceira, permitir decisões técnicas da equipe e revisar uma meta coletiva com a gestão. Negociar escopo por valor se prazo e orçamento permanecerem fixos.</p><p><strong>Evidências:</strong> incrementos integrados e testados por iteração, número de projetos simultâneos por pessoa, decisões tomadas pela equipe, trabalho visível atualizado, defeitos, tempo de espera pela integração e colaboração entre áreas.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default MindsetContent;
