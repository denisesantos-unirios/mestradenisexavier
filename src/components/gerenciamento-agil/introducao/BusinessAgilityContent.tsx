import { Clock3, Compass, Eye, Gauge, HeartHandshake, Network, PackageOpen, RefreshCw, Route, Trash2, Users } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const desperdicios = [
  ["Superprodução", "Criar relatórios ou funcionalidades antes de serem necessários.", "Relatórios sem leitores e campanhas produzidas meses antes do contexto."],
  ["Intelectual", "Não usar conhecimento, criatividade e participação das pessoas.", "Quem atende o cliente não participa das decisões de melhoria."],
  ["Movimentos desnecessários", "Deslocamentos e buscas que não agregam valor.", "Buscar documentos em vários locais ou alternar excessivamente entre ferramentas."],
  ["Espera", "Trabalho parado por fila, aprovação, informação ou recurso.", "Solicitação aguardando três dias por uma assinatura."],
  ["Processamento desnecessário", "Etapa, controle ou refinamento além do necessário.", "Duas aprovações idênticas ou planilha preenchida em mais de um sistema."],
  ["Defeitos e retrabalho", "Corrigir erros, refazer entregas e tratar consequências.", "Cadastro devolvido por dados incompletos e necessidade de nova análise."],
  ["Transporte", "Transferências de materiais, informação ou trabalho entre pontos.", "Documentos físicos circulando ou tarefa repassada entre muitas equipes."],
  ["Estoques", "Trabalho acumulado e não concluído, materiais ou decisões pendentes.", "Dezenas de solicitações iniciadas e nenhuma concluída; grande lote aguardando revisão."],
];

const BusinessAgilityContent = () => (
  <>
    <LessonSection id="business" kicker="Terceira onda" title="Business Agility: capacidade de toda a organização" description="No material, Business Agility é a capacidade e a disposição de uma organização de se adaptar, criar e alavancar mudanças para o benefício de seus clientes. Isso exige mais do que times ágeis isolados: estratégia, estrutura, liderança e operação precisam trabalhar juntas.">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <InfoCard icon={HeartHandshake} title="Cliente e estratégia">Valor para o cliente orienta escolhas de portfólio e prioridades. A estratégia define direção, mas é revista diante de aprendizagem e mudanças.</InfoCard>
        <InfoCard icon={Network} title="Estrutura em rede">Pessoas se organizam em torno de fluxos e resultados ponta a ponta. Departamentos continuam desenvolvendo competências, sem transformar fronteiras em filas.</InfoCard>
        <InfoCard icon={Compass} title="Liderança que habilita">Líderes inspiram, orientam, capacitam e reexaminam visão e estratégia. Direção clara convive com recursos flexíveis e decisões próximas do trabalho.</InfoCard>
        <InfoCard icon={RefreshCw} title="Aprendizagem contínua">Produtos, serviços e o próprio sistema de trabalho são inspecionados. Inovação e operação aprendem com feedback, não apenas com planos anuais.</InfoCard>
      </div>
      <ComparisonTable caption="Da organização como máquina à organização como organismo" headers={["Dimensão", "Ênfase em máquina e silos", "Ênfase em organismo e rede"]} rows={[
        ["Coordenação", "Hierarquia vertical e instruções detalhadas.", "Direção compartilhada, colaboração e autonomia com responsabilidade."],
        ["Estrutura", "Caixas e fronteiras determinam o trabalho.", "Equipes se organizam em torno de responsabilidade ponta a ponta."],
        ["Mudança", "Recursos rígidos e alterações demoradas.", "Mudanças rápidas, recursos flexíveis e aprendizagem frequente."],
        ["Gestão", "Controle de tarefas e ocupação local.", "Otimização do fluxo de valor e do resultado global."],
        ["Cultura", "Culpa, baixa visibilidade e engajamento limitado.", "Transparência, resiliência, participação e melhoria contínua."],
      ]} />
    </LessonSection>

    <LessonSection id="fluxo" kicker="Value Stream Mapping — VSM" title="Mapear o caminho do gatilho ao valor" description="Um fluxo de valor é a sequência de etapas necessárias para entregar valor ao cliente. Começa com um gatilho, percorre atividades e esperas e termina quando um resultado útil é recebido — receita, serviço concluído, problema resolvido ou outro benefício.">
      <div className="mb-8"><FlowSteps steps={[
        { title: "Gatilho", detail: "Necessidade ou evento inicia a demanda." },
        { title: "Etapas e esperas", detail: "Pessoas executam, transferem e aguardam." },
        { title: "Entrega de valor", detail: "Cliente recebe o resultado esperado." },
        { title: "Feedback", detail: "Uso e percepção geram aprendizagem." },
        { title: "Repetir e melhorar", detail: "O fluxo futuro orienta novos ciclos." },
      ]} /></div>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={Eye} title="Enxergar o sistema inteiro">Mapear o fluxo real, não o procedimento ideal. Incluir quem executa, entradas, saídas, decisões, filas, retrabalho e dependências externas.</InfoCard>
        <InfoCard icon={Trash2} title="Separar valor e desperdício">Uma etapa agrega valor quando transforma o serviço de forma útil para o cliente. Algumas atividades não agregam, mas são necessárias por regulação ou segurança; outras podem ser eliminadas.</InfoCard>
        <InfoCard icon={Route} title="Desenhar o estado futuro">Escolher poucos experimentos para reduzir espera e retrabalho, estabilizar o processo e produzir o que o cliente espera, quando espera.</InfoCard>
      </div>
      <KeyTakeaway title="Time to market é consequência do fluxo">Reduzir o tempo até a entrega e o feedback aumenta o poder de manobra. Para isso, não basta acelerar a etapa de execução: frequentemente, a maior parte do lead time está nas esperas entre áreas.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="metricas" kicker="Exemplo numérico didático" title="Clínica Vida+: agendamento de consulta" description="Considere o fluxo entre o pedido do paciente e a consulta confirmada. Os números abaixo são fictícios. Tempo de trabalho é o tempo efetivamente executando a etapa; espera é o período em que a solicitação fica parada antes da próxima atividade.">
      <div className="mb-8"><ComparisonTable caption="Estado atual do fluxo" headers={["Etapa", "Tempo de trabalho", "Espera seguinte", "Exemplo de perda"]} rows={[
        ["1. Registrar pedido e dados", "10 min", "120 min", "Pedido aguarda abertura da fila da recepção."],
        ["2. Verificar cobertura e disponibilidade", "15 min", "240 min", "Convênio e agenda são consultados em outro turno."],
        ["3. Confirmar e orientar paciente", "5 min", "60 min", "Confirmação aguarda consolidação da lista."],
        [<strong>Total</strong>, <strong>30 min</strong>, <strong>420 min = 7 h</strong>, "O paciente espera muito mais do que o trabalho exige."],
      ]} /></div>
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <InfoCard icon={Clock3} title="Lead time total">Soma de trabalho e esperas, do gatilho ao valor: <strong>30 + 420 = 450 min = 7 h 30</strong>. Reduzir somente os 30 minutos de trabalho teria efeito limitado.</InfoCard>
        <InfoCard icon={Gauge} title="Eficiência do fluxo">Tempo que agrega trabalho ÷ lead time × 100: <strong>30 ÷ 450 × 100 = 6,7%</strong>. O indicador ajuda a visualizar espera; não deve ser usado para pressionar ocupação individual.</InfoCard>
      </div>
      <ComparisonTable caption="Estado futuro proposto após pequeno piloto" headers={["Mudança", "Novo tempo", "Efeito calculado"]} rows={[
        ["Registro com dados completos e fila visível", "8 min de trabalho + 20 min de espera", "Menos devoluções e início mais rápido."],
        ["Consulta integrada de cobertura e agenda", "12 min + 30 min", "Elimina espera entre turnos para a maior parte dos casos."],
        ["Confirmação imediata ao final da análise", "5 min + 10 min", "Reduz consolidação manual e comunica o paciente cedo."],
        [<strong>Novo fluxo</strong>, <strong>25 min de trabalho + 60 min de espera</strong>, <strong>Lead time = 85 min (1 h 25); eficiência = 25 ÷ 85 × 100 = 29,4%</strong>],
      ]} />
      <div className="mt-8"><KeyTakeaway title="Meça antes e depois, sem transformar média em promessa">Colete casos reais, observe variação e separe exceções legítimas. O cálculo exemplifica uma hipótese de melhoria; sua validade depende de piloto, qualidade do serviço e percepção do paciente.</KeyTakeaway></div>
    </LessonSection>

    <LessonSection id="desperdicios" kicker="Pensamento Lean" title="Oito desperdícios no fluxo de valor" description="O material destaca oito categorias. Em serviços e trabalho de conhecimento, transporte e estoque podem aparecer como transferências de informação e trabalho inacabado. Use as categorias para investigar causas, não para rotular pessoas.">
      <ComparisonTable headers={["Desperdício", "Como reconhecer", "Exemplo em projetos e serviços"]} rows={desperdicios.map(([nome, sinal, exemplo]) => [<strong>{nome}</strong>, sinal, exemplo])} />
      <div className="grid md:grid-cols-2 gap-5 mt-8">
        <InfoCard icon={PackageOpen} title="Trabalho em andamento também importa">Muitos itens iniciados formam estoque de trabalho, escondem bloqueios e aumentam tempo de ciclo. Limitar WIP favorece conclusão e aprendizagem.</InfoCard>
        <InfoCard icon={Users} title="Organizar em torno de valor">Reunir as pessoas certas reduz silos, comunicação ruim e perda de visão sistêmica. O objetivo é melhorar qualidade, produtividade e engajamento pelo fluxo completo.</InfoCard>
      </div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Mapear, medir e melhorar um serviço">
      <PracticeBlock title="Workshop: fluxo de emissão de certificado" scenario={<p>Uma instituição de ensino deseja reduzir o tempo entre a solicitação e a emissão de certificados. Hoje o pedido passa por atendimento, verificação acadêmica, financeiro, assinatura e envio. Os alunos reclamam de falta de informação; cada área acredita executar sua parte rapidamente.</p>} tasks={["Delimite cliente, gatilho, valor final e limites do fluxo.", "Desenhe o estado atual com trabalho, espera, responsáveis, decisões e retrabalho.", "Calcule lead time e eficiência com tempos hipotéticos coerentes.", "Identifique dois desperdícios e proponha um estado futuro testável.", "Defina medidas de resultado e de proteção da qualidade."]}>
        <div className="space-y-3">
          <p><strong>Escopo:</strong> cliente é o estudante que solicitou; gatilho é o pedido completo registrado; valor é o certificado válido recebido e compreendido. O fluxo inclui todas as áreas até a confirmação de recebimento, não apenas a etapa de emissão.</p>
          <p><strong>Mapa atual:</strong> para cada etapa, registrar responsável, entrada, saída, tempo de trabalho, espera seguinte e pontos de devolução. Exemplo: atendimento 10 min + 1 dia de espera; verificação 20 min + 2 dias; financeiro 10 min + 1 dia; assinatura 5 min + 2 dias; envio 5 min + 2 h. O cálculo deve converter todas as unidades antes de somar.</p>
          <p><strong>Desperdícios e futuro:</strong> espera por assinatura em lote e retrabalho por dados incompletos. Um piloto pode validar dados na entrada, tornar filas visíveis e agrupar assinaturas em horários diários previsíveis. Compare o lead time e o percentual de devoluções com o estado atual.</p>
          <p><strong>Medidas:</strong> lead time mediano e dispersão, eficiência do fluxo, percentual de pedidos concluídos sem devolução e satisfação com a informação de andamento. Proteja validade do certificado, privacidade, regras financeiras e conformidade; reduzir espera não significa pular verificações necessárias.</p>
        </div>
      </PracticeBlock>
    </LessonSection>
  </>
);

export default BusinessAgilityContent;
