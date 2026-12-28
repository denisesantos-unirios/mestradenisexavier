import { Compass, HeartHandshake, ListTree, MessageCircle, RefreshCw, Users, Workflow } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

const principios = [
  ["1", "Satisfazer o cliente com entrega precoce e contínua de valor.", "Incremento utilizável e feedback desde o primeiro ciclo."],
  ["2", "Acolher mudanças de requisitos, mesmo tardiamente, como vantagem para o cliente.", "Backlog e prioridades revistos com impacto transparente."],
  ["3", "Entregar frequentemente, preferindo escalas mais curtas.", "Pequenos lotes e releases em semanas ou poucos meses."],
  ["4", "Negócio e desenvolvimento trabalham juntos durante o projeto.", "Decisões compartilhadas e acesso frequente ao conhecimento do domínio."],
  ["5", "Construir projetos com pessoas motivadas, ambiente, suporte e confiança.", "Autonomia com recursos, competências e objetivo comum."],
  ["6", "Usar conversa cara a cara como meio eficiente e efetivo de comunicação.", "Conversa direta, síncrona quando necessário, com decisões registradas."],
  ["7", "Software funcionando é a principal medida de progresso.", "Resultado integrado e validado, não percentual subjetivo concluído."],
  ["8", "Promover desenvolvimento sustentável e ritmo mantível.", "Capacidade realista, qualidade e ausência de heroísmo recorrente."],
  ["9", "Dar atenção contínua à excelência técnica e ao bom design.", "Testes, refatoração, integração e revisão de arquitetura."],
  ["10", "Praticar simplicidade: maximizar o trabalho não realizado.", "Eliminar escopo e processos que não contribuem para o objetivo."],
  ["11", "Valorizar arquiteturas, requisitos e designs de equipes auto-organizadas.", "Decisões próximas do trabalho dentro de direção e restrições claras."],
  ["12", "Refletir regularmente e ajustar o comportamento para ser mais eficaz.", "Retrospectiva com experimento acompanhado no ciclo seguinte."],
];

const SerAgilContent = () => (
  <>
    <LessonSection id="paradigma" kicker="O que é ser ágil?" title="Responder e criar mudanças com inteligência" description="Craig Larman destaca respostas rápidas e flexíveis; Jim Highsmith inclui criar e responder a mudanças para obter ganhos em ambiente turbulento. Ser ágil muda a forma de pensar valor, escopo, comunicação e equipe.">
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <InfoCard icon={Compass} title="Triângulo ágil" example="Se prazo e capacidade são limitados, a equipe e o cliente negociam o escopo de maior valor sem sacrificar qualidade.">Valor, qualidade e restrições orientam decisões. Em vez de presumir escopo, prazo e custo fixos, torne explícito o que pode variar.</InfoCard>
        <InfoCard icon={ListTree} title="De WBS a decomposição por funcionalidades" example="Em vez de concluir toda análise, depois todo design e todo código, entregar agendamento de uma especialidade completo.">A decomposição apenas por atividades pode esconder valor até o fim. Funcionalidades e resultados permitem entregas verticais utilizáveis.</InfoCard>
        <InfoCard icon={MessageCircle} title="Comunicação osmótica" example="Decisões e impedimentos ficam visíveis; conversas rápidas evitam dias de espera entre áreas.">Cockburn convida a reduzir o custo de detectar e transferir ideias. No trabalho distribuído, combine canais abertos e registros acessíveis.</InfoCard>
      </div>
      <KeyTakeaway title="Entregas constantes mudam a conversa">O cliente deixa de imaginar o resultado apenas por documentos e passa a experimentar incrementos. Isso melhora decisões e revela cedo diferenças entre o que foi pedido, o que foi compreendido e o que realmente gera valor.</KeyTakeaway>
    </LessonSection>

    <LessonSection id="manifesto" kicker="Manifesto Ágil — 2001" title="Quatro valores, sem falsos opostos" description="Os 17 signatários reconheceram valor nos itens da direita, mas valorizaram mais os da esquerda. A preferência orienta escolhas; não elimina processos, documentação, contratos ou planos.">
      <ComparisonTable headers={["Maior valor", "Também é importante", "Aplicação equilibrada"]} rows={[
        ["Indivíduos e interações", "Processos e ferramentas", "Conversas e colaboração apoiadas por fluxo e ferramentas simples."],
        ["Software em funcionamento", "Documentação abrangente", "Incremento utilizável com documentação necessária e atualizada."],
        ["Colaboração com o cliente", "Negociação de contratos", "Cliente participa continuamente, com limites e responsabilidades claros."],
        ["Responder a mudanças", "Seguir um plano", "Plano oferece direção e é adaptado com evidências."],
      ]} />
      <div className="grid md:grid-cols-2 gap-5 mt-8"><InfoCard icon={HeartHandshake} title="Pessoas antes de heroísmo">O material convida a mudar o desempenho da equipe, não apenas cobrar indivíduos. Transcendência, autonomia, interfuncionalidade e objetivo comum sustentam a colaboração.</InfoCard><InfoCard icon={Users} title="Não procure culpados; examine sistemas">O erro fundamental de atribuição leva a julgar o caráter do outro e ignorar o ambiente. Comportamento depende da pessoa e das condições em que trabalha.</InfoCard></div>
    </LessonSection>

    <LessonSection id="principios" kicker="Do valor à evidência" title="Os 12 princípios do Manifesto" description="Leia cada princípio como uma pergunta de inspeção: qual comportamento e qual evidência mostram que ele está presente? A tabela apresenta uma síntese fiel e exemplos de aplicação.">
      <ComparisonTable headers={["Nº", "Princípio", "Evidência observável"]} rows={principios.map(([numero, principio, evidencia]) => [<strong>{numero}</strong>, principio, evidencia])} />
      <div className="mt-8"><FlowSteps steps={[{ title: "Cliente", detail: "Valor e colaboração" }, { title: "Incremento", detail: "Funcionamento e entrega" }, { title: "Equipe", detail: "Motivação e auto-organização" }, { title: "Qualidade", detail: "Excelência e simplicidade" }, { title: "Aprendizagem", detail: "Reflexão e adaptação" }]} /></div>
    </LessonSection>

    <LessonSection id="pratica" kicker="Consolidação" title="Traduzir princípios em comportamento">
      <PracticeBlock title="Uma Sprint sem evidência de valor" scenario={<p>A equipe encerra o ciclo com 90% das tarefas concluídas, nenhum incremento integrado e nenhum teste com pacientes. O contrato e o plano foram seguidos, mas dúvidas só serão respondidas em uma reunião mensal. Para compensar, o time trabalha no fim de semana e adia a retrospectiva.</p>} tasks={["Selecione cinco princípios que estão sendo contraditos.", "Explique por que 90% das tarefas não comprova progresso ágil.", "Proponha uma entrega vertical para o próximo ciclo.", "Defina uma mudança de trabalho em equipe e uma de ritmo sustentável."]}>
        <div className="space-y-3"><p><strong>Princípios afetados:</strong> 1 e 3, pela ausência de entrega; 4, pela colaboração tardia; 7, pelo progresso sem software funcionando; 8, pelo fim de semana; 9, se integração e testes são adiados; 12, pela retrospectiva cancelada.</p><p><strong>Progresso:</strong> tarefas parciais não permitem avaliar valor nem funcionamento. Um incremento integrado e utilizável produz evidência real e reduz a incerteza.</p><p><strong>Entrega vertical:</strong> concluir agendamento de uma especialidade com critérios de aceite, integração e teste com pacientes, em vez de avançar partes isoladas de várias funcionalidades.</p><p><strong>Equipe e ritmo:</strong> aproximar negócio e pacientes durante o ciclo; limitar trabalho à capacidade e preservar retrospectiva, testes e integração como parte do trabalho, não como extras.</p></div>
      </PracticeBlock>
    </LessonSection>
  </>
);
export default SerAgilContent;
