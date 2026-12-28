import { ArrowRightLeft, Compass, Gauge, HeartHandshake, Network, RefreshCw, Rocket, Scale, Users, Lightbulb } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const leis = [
  { icon: Users, title: "1. Lei dos times pequenos", text: "Equipes pequenas, multidisciplinares e com autonomia trabalham em partes pequenas e ciclos curtos para entregar valor real. Menos repasses facilitam comunicação e responsabilidade compartilhada.", example: "Em vez de atendimento, documentação e sistemas trabalharem em filas separadas, um grupo resolve uma jornada completa de matrícula." },
  { icon: HeartHandshake, title: "2. Lei do cliente", text: "A organização direciona sua atenção a descobrir e aumentar continuamente o valor para quem recebe o produto ou serviço. Opiniões internas são testadas pela experiência do cliente.", example: "A secretaria mede conclusão e esforço do aluno, não somente quantidade de formulários processados." },
  { icon: Network, title: "3. Lei das redes", text: "O trabalho é coordenado como uma rede interativa, e não apenas por hierarquia. A competência e a inovação podem surgir em qualquer ponto da organização.", example: "Quem atende diariamente os alunos participa das decisões de melhoria junto de gestores e especialistas." },
];

const SerAgilContent = () => (
  <>
    <LessonSection id="conceito" kicker="Definição" title="Responder rápido, aprender e gerar valor" description="O material reúne definições complementares: agilidade envolve responder e criar mudanças, obter ganhos em ambientes turbulentos e produzir mais valor sem transformar pressa em sobrecarga.">
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={RefreshCw} title="Craig Larman">Capacidade de prover <strong>respostas rápidas e flexíveis às mudanças</strong>. Rapidez aparece junto de flexibilidade: mudar de direção sem perder o propósito.</InfoCard>
        <InfoCard icon={Compass} title="Jim Highsmith">Habilidade tanto de <strong>criar quanto de responder a mudanças</strong> para obter ganhos em um ambiente de negócios turbulento. A organização não apenas reage: ela experimenta e antecipa possibilidades.</InfoCard>
        <InfoCard icon={Lightbulb} title="Steve Denning">Trabalhar de forma mais inteligente, não simplesmente trabalhar mais: <strong>gerar mais valor com menos trabalho</strong>, eliminando filas, retrabalho e entregas que ninguém precisa.</InfoCard>
      </div>
      <KeyTakeaway title="O ágil muda a unidade de progresso">Em vez de perguntar apenas “quantas tarefas fizemos?”, pergunte “que resultado utilizável chegou ao cliente, o que aprendemos e o que faremos diferente?”. Entregar cedo reduz incerteza; aprender cedo evita escalar a solução errada.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="manifesto" kicker="Origem comum" title="Os quatro valores do Manifesto Ágil" description="O Manifesto de 2001 nasceu no desenvolvimento de software, mas seus valores podem orientar outros trabalhos. Em cada valor, os itens à direita continuam importantes; os itens à esquerda recebem maior ênfase.">
      <ComparisonTable headers={["Valor do Manifesto", "Como aparece na prática", "Interpretação incorreta a evitar"]} rows={[
        [<><strong>Indivíduos e interações</strong> mais que processos e ferramentas</>, "Conversas diretas, colaboração entre funções e ferramentas que apoiam o trabalho.", "Dispensar processos, critérios ou ferramentas; ou resolver tudo em reuniões sem registro das decisões."],
        [<><strong>Software em funcionamento</strong> mais que documentação abrangente</>, "Incremento utilizável e validado; fora da TI, serviço ou entrega que o cliente pode experimentar.", "Não documentar nada. Mantenha a documentação necessária para uso, segurança, regulação e continuidade."],
        [<><strong>Colaboração com o cliente</strong> mais que negociação de contratos</>, "Cliente participa da descoberta, priorização e feedback ao longo do trabalho.", "Ignorar limites comerciais ou aceitar mudanças sem avaliar impacto e responsabilidade."],
        [<><strong>Responder a mudanças</strong> mais que seguir um plano</>, "Revisar prioridades e caminho quando surgem evidências, mantendo objetivo e transparência.", "Mudar aleatoriamente, não ter direção ou confundir toda nova ideia com prioridade."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8">
        <InfoCard icon={Scale} title="Os dois lados têm valor">A frase “mais que” indica preferência diante de tensões reais. Processos, documentação, contratos e planos continuam necessários na medida adequada ao contexto.</InfoCard>
        <InfoCard icon={ArrowRightLeft} title="Traduzir, não copiar literalmente">Fora da TI, “software em funcionamento” pode significar campanha publicada em pequena escala, processo de admissão utilizável ou serviço testado com usuários reais.</InfoCard>
      </div>
    </LessonSection>

    <LessonSection id="leis" kicker="Organização orientada a valor" title="As três leis da agilidade nos negócios" description="A abordagem apresentada por Steve Denning no material conecta modo de trabalhar, foco no cliente e estrutura de coordenação. Usar somente práticas de equipe sem considerar as três dimensões limita o resultado.">
      <div className="grid lg:grid-cols-3 gap-5 mb-8">{leis.map((lei) => <InfoCard key={lei.title} icon={lei.icon} title={lei.title} example={lei.example}>{lei.text}</InfoCard>)}</div>
      <ComparisonTable caption="Como reconhecer as leis no cotidiano" headers={["Pergunta de verificação", "Sinal de presença", "Sinal de ausência"]} rows={[
        ["O time consegue concluir uma entrega sem longas filas externas?", "Competências necessárias próximas e trabalho pequeno.", "Muitos repasses, aprovações e dependências invisíveis."],
        ["Quem recebe o resultado participa do aprendizado?", "Feedback frequente e critérios de valor explícitos.", "Requisitos repassados uma vez e validação somente no final."],
        ["A informação circula para quem precisa decidir?", "Rede de colaboração e transparência.", "Decisões concentradas e comunicação somente vertical."],
      ]} />
    </LessonSection>

    <LessonSection id="velocidade" kicker="Distinção essencial" title="Agilidade não é sinônimo de velocidade" description="Velocidade mede quanto trabalho atravessa o sistema em determinado tempo. Agilidade inclui capacidade de perceber, escolher, adaptar e aprender. Acelerar na direção errada apenas produz desperdício mais cedo.">
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={Gauge} title="Velocidade sem direção">Mais tarefas por semana, jornadas maiores, vários trabalhos iniciados e pressão por ocupação máxima. Pode elevar defeitos, filas e desgaste sem melhorar o resultado.</InfoCard>
        <InfoCard icon={Rocket} title="Agilidade com controle">Pequenos lotes, limites de trabalho em andamento, qualidade incorporada, feedback rápido e coragem para interromper o que não gera valor.</InfoCard>
      </div>
      <ComparisonTable headers={["Situação", "Resposta focada só em velocidade", "Resposta verdadeiramente ágil"]} rows={[
        ["O cliente muda a necessidade.", "Manter tudo e pedir que a equipe corra mais.", "Reordenar, negociar capacidade e testar a nova hipótese."],
        ["O retrabalho aumenta.", "Cobrar maior produção para compensar.", "Investigar causas, melhorar qualidade e reduzir trabalho em andamento."],
        ["Uma entrega não é adotada.", "Lançar mais funcionalidades rapidamente.", "Observar o uso, conversar com clientes e rever a proposta de valor."],
        ["Há dependência de outra área.", "Pressionar por prioridade informal.", "Mapear o fluxo e redesenhar a colaboração ponta a ponta."],
      ]} />
      <div className="mt-8"><FlowSteps steps={[
        { title: "Compreender valor", detail: "Quem se beneficia e de qual resultado?" },
        { title: "Fatiar", detail: "Qual é a menor entrega útil e testável?" },
        { title: "Entregar", detail: "Produzir com qualidade e transparência." },
        { title: "Obter feedback", detail: "Observar uso, dados e percepção." },
        { title: "Melhorar continuamente", detail: "Adaptar produto e sistema de trabalho." },
      ]} /></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Transformar pressa em aprendizagem">
      <PracticeBlock title="Secretaria Acadêmica: projeto de matrícula" scenario={<p>Estudantes aguardam dias pela análise de documentos e muitos desistem. A direção propõe horas extras para “agilizar” e quer medir a equipe pelo número de documentos processados. O projeto reúne atendimento, financeiro e tecnologia, mas cada área trabalha isoladamente.</p>} tasks={["Explique por que horas extras não representam, sozinhas, agilidade.", "Descreva uma entrega pequena que gere valor e aprendizado.", "Aplique as três leis: time, cliente e rede.", "Proponha três indicadores alinhados ao resultado, não à ocupação."]}>
        <div className="space-y-3">
          <p><strong>Diagnóstico:</strong> horas extras podem elevar temporariamente o volume processado sem remover filas, erros ou desistências. O problema parece estar no fluxo e na fragmentação, não apenas na capacidade individual.</p>
          <p><strong>Entrega pequena:</strong> testar a análise digital de um único curso e um tipo de documento, com acompanhamento assistido. Assim o grupo aprende sobre adesão, dúvidas e regras antes de automatizar toda a operação.</p>
          <p><strong>Três leis:</strong> formar equipe pequena com atendimento, financeiro e tecnologia; envolver estudantes na definição e no teste; criar uma rede de decisão com quem conhece o trabalho, em vez de sucessivos repasses hierárquicos.</p>
          <p><strong>Indicadores:</strong> lead time entre solicitação e conclusão, percentual de matrículas concluídas sem retrabalho e desistência ou satisfação dos estudantes. Documentos processados pode permanecer como dado operacional, mas não como objetivo isolado.</p>
        </div>
      </PracticeBlock>
    </LessonSection>
  </>
);

export default SerAgilContent;
