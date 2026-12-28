import { AlertTriangle, BookOpen, Clock, MessageCircle, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { ComparisonTable, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const MotivacaoContent = () => (
  <>
    <LessonSection id="dificuldades" kicker="Por que mudar?" title="Problemas recorrentes não são apenas falhas individuais" description="O material lista falta de planejamento, prazo inviável, mudança de escopo, falha de comunicação e autoritarismo. A resposta ágil não elimina essas dificuldades por decreto: ela as torna visíveis e cria ciclos para tratá-las.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={BookOpen} title="Planejamento sem aprendizagem" example="Dividir a descoberta em ciclos e revisar o plano com evidências.">Detalhar meses de trabalho pode produzir falsa segurança quando necessidade e solução ainda são desconhecidas.</InfoCard>
        <InfoCard icon={Clock} title="Prazo inviável" example="Negociar escopo por valor e usar dados de fluxo para previsões.">Fixar simultaneamente escopo, prazo, custo e qualidade sem margem gera horas extras, defeitos e ocultação de riscos.</InfoCard>
        <InfoCard icon={MessageCircle} title="Comunicação fragmentada" example="Aproximar negócio, tecnologia, operação e cliente durante o trabalho.">Documentos e repasses não garantem entendimento; feedback frequente reduz a distância entre o desejado e o construído.</InfoCard>
        <InfoCard icon={Users} title="Autoritarismo" example="Liderança dá propósito, contexto e suporte, com responsabilidade coletiva.">Comando e controle desestimulam iniciativa e fazem problemas chegarem tarde à liderança.</InfoCard>
        <InfoCard icon={TrendingUp} title="Funcionalidades sem uso" example="Observar adoção e resultado antes de ampliar o backlog.">O estudo Standish citado no material é um recorte histórico: 64% das funcionalidades eram raramente ou nunca usadas e 20% frequentemente. Use-o como alerta, não como estatística atual universal.</InfoCard>
      </div>
      <KeyTakeaway title="Detecte o real problema antes da solução">Trocar nomes de reuniões não resolve prazo imposto, dívida técnica, falta de autoridade do Product Owner ou ausência de confiança. A unidade recomenda compreender a origem das dificuldades, os critérios de adoção e as mudanças realmente necessárias.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="comunicacao" kicker="Comunicação e tamanho da equipe" title="Mais pessoas podem significar mais coordenação" description="A comunicação precisa ser intencional. Em uma rede totalmente conectada, o número de canais possíveis entre pessoas cresce por n × (n − 1) ÷ 2. Nem todos os canais precisam ser usados, mas a fórmula mostra por que simplesmente adicionar pessoas pode aumentar a complexidade.">
      <ComparisonTable caption="Exemplo com a fórmula de canais potenciais" headers={["Pessoas", "Cálculo", "Canais possíveis"]} rows={[["3", "3 × 2 ÷ 2", "3"], ["5", "5 × 4 ÷ 2", "10"], ["8", "8 × 7 ÷ 2", "28"], ["10", "10 × 9 ÷ 2", "45"]]} />
      <div className="grid md:grid-cols-3 gap-5 mt-8">
        <InfoCard icon={Users} title="Equipes pequenas">Reduzem repasses e facilitam objetivo compartilhado. Se o trabalho exige muitas competências, organize colaboração e dependências em vez de formar um grupo indefinidamente grande.</InfoCard>
        <InfoCard icon={MessageCircle} title="Comunicação osmótica">No conceito de Cockburn citado na unidade, informações circulam pelo ambiente de trabalho. Em equipes distribuídas, canais abertos, decisões visíveis e conversas rápidas cumprem função semelhante.</InfoCard>
        <InfoCard icon={ShieldCheck} title="Confiança e clareza">Transparência não é excesso de mensagens. São objetivo, responsabilidades, estado do trabalho e critérios de decisão compreensíveis para todos.</InfoCard>
      </div>
    </LessonSection>

    <LessonSection id="adocao" kicker="Novos desafios" title="Adoção superficial ou transformação disciplinada" description="O material alerta para certificações sem prática, microestimativas, dívida técnica, comando e controle e promessas vazias. Agile exige disciplina, ambiente de confiança, aprendizado organizacional, ferramentas de colaboração e preparação da organização.">
      <ComparisonTable headers={["Sinal de adoção superficial", "Causa provável", "Mudança necessária"]} rows={[
        ["Reuniões diárias que só reportam status ao chefe.", "Antigo modelo de comando e controle.", "Reorientar a conversa para meta, colaboração e impedimentos."],
        ["Backlog extremamente detalhado meses à frente.", "Busca de previsibilidade antes do aprendizado.", "Refinar por horizonte e usar ciclos para reduzir incerteza."],
        ["Mais pessoas adicionadas a projeto atrasado e com defeitos.", "Otimização de capacidade individual e negligência técnica.", "Tratar qualidade e restrições antes de aumentar coordenação."],
        ["Product Owner sem autoridade ou conhecimento.", "Papel criado sem condições reais de decisão.", "Dar acesso ao cliente, contexto e autoridade de priorização."],
        ["Mesma organização, mesmos incentivos e novos nomes ágeis.", "Ausência de mudança cultural e estrutural.", "Rever liderança, políticas, métricas e aprendizado institucional."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8"><InfoCard icon={AlertTriangle} title="Não confundir ágil com ‘cowboy coding’">Ausência de testes, integração, critérios de aceite e disciplina não é agilidade. Mudanças frequentes tornam as práticas de engenharia ainda mais importantes.</InfoCard><InfoCard icon={ShieldCheck} title="Não culpar a ferramenta">Ferramentas apoiam visualização e colaboração, mas pessoas tomam decisões. Postura, sentido de equipe, comunicação e iteração real sustentam a mudança.</InfoCard></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Diagnosticar antes de adotar">
      <PracticeBlock title="Projeto atrasado e adoção apressada" scenario={<p>Uma equipe de 12 pessoas está atrasada, possui muitos defeitos e recebe novas tarefas diariamente. A direção contrata uma ferramenta ágil, determina reuniões diárias de 40 minutos para prestação de contas e adiciona mais quatro pessoas. O Product Owner não pode mudar prioridades sem aprovação mensal.</p>} tasks={["Identifique quatro problemas que a ferramenta não resolverá.", "Calcule os canais potenciais antes e depois do aumento da equipe.", "Proponha três mudanças de comportamento ou sistema de trabalho.", "Defina evidências para avaliar a melhoria depois de um mês."]}>
        <div className="space-y-3"><p><strong>Problemas:</strong> comando e controle, excesso de trabalho em andamento, defeitos/dívida técnica e Product Owner sem autoridade. A ferramenta apenas registra o trabalho; não resolve essas condições.</p><p><strong>Comunicação:</strong> 12 pessoas têm 12 × 11 ÷ 2 = 66 canais potenciais; 16 têm 16 × 15 ÷ 2 = 120. O aumento de 54 canais evidencia mais coordenação, não garantia de mais vazão.</p><p><strong>Mudanças:</strong> limitar novas entradas e priorizar conclusão; transformar a reunião em coordenação da equipe; dar autoridade de priorização ao Product Owner; reservar capacidade para qualidade e tratar a principal restrição.</p><p><strong>Evidências:</strong> tempo de ciclo, defeitos escapados, trabalho em andamento, itens concluídos e aceitos, duração e utilidade percebida das reuniões e frequência das decisões de prioridade.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default MotivacaoContent;
