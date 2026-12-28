import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ArrowDown, CheckCircle2, ClipboardCheck, Layers3, ListOrdered, MessageSquareText, Play, RefreshCw, TableProperties } from "lucide-react";

const decomposicao = [
  { nivel: "Tema", exemplo: "Acesso digital aos serviços da Clínica Vida+", detalhe: "Grande direção de valor que agrupa iniciativas relacionadas." },
  { nivel: "Épico", exemplo: "Agendamento online de consultas", detalhe: "Necessidade grande demais para caber em uma única Sprint." },
  { nivel: "Funcionalidade", exemplo: "Consultar horários e confirmar agendamento", detalhe: "Recorte de funcionalidade que organiza histórias relacionadas." },
  { nivel: "História de usuário", exemplo: "Como paciente, quero escolher um horário disponível, para agendar sem telefonar.", detalhe: "Item pequeno, valioso, estimável e testável, com critérios de aceite." },
  { nivel: "Tarefas", exemplo: "Criar tela, integrar agenda, validar regras e automatizar testes", detalhe: "Unidades de trabalho definidas pelos Developers durante o planejamento." },
];

const ready = [
  "História clara, compreendida pelo Scrum Team e associada a uma persona.",
  "Valor de negócio explícito e ordenação realizada pelo Product Owner.",
  "Tamanho compatível com uma Sprint e dependências conhecidas.",
  "Critérios de aceite testáveis, incluindo regras e exceções relevantes.",
  "Estimativa e informações suficientes para os Developers planejarem o trabalho.",
];

const done = [
  "Código implementado, revisado e integrado sem erros de build.",
  "Testes unitários, de integração e de aceite executados e aprovados.",
  "Critérios de aceite atendidos e impactos em funcionalidades existentes avaliados.",
  "Documentação necessária atualizada e nenhum defeito bloqueante pendente.",
  "Incremento utilizável, pronto para ser demonstrado e, se decidido, liberado.",
];

const backlogQuadro = [
  { item: "HU01 • Escolher horário", tarefas: "Tela + API", andamento: "Integração", pronto: "—" },
  { item: "HU02 • Confirmar consulta", tarefas: "Regra + teste", andamento: "Teste de aceite", pronto: "—" },
  { item: "HU03 • Cancelar agendamento", tarefas: "Tela concluída", andamento: "—", pronto: "API + testes" },
];

const BacklogQualidadeSection = () => (
  <section id="backlog-qualidade" className="py-20 px-6 bg-background/50">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Do Product Backlog ao incremento de qualidade</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          O backlog não é uma lista congelada no início do projeto. Ele é <strong>emergente, ordenado e continuamente refinado</strong>: os itens mais
          prioritários recebem mais detalhes; os distantes permanecem em granularidade maior até que detalhá-los seja útil.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-7">
            <ListOrdered className="w-8 h-8 text-orange-400 mb-3" />
            <h3 className="text-xl font-bold text-foreground mb-3">Product Backlog: uma fila viva de valor</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Reúne funcionalidades, melhorias, correções, conhecimento necessário e trabalho técnico.</li>
              <li>• O PO é responsável por sua gestão e ordenação, considerando valor, risco, dependências e tamanho.</li>
              <li>• Novos itens podem ser inseridos, removidos ou reordenados quando surgem descobertas.</li>
              <li>• A cada Sprint, o time seleciona o trabalho que melhor contribui para a Meta da Sprint — não apenas os primeiros itens isoladamente.</li>
            </ul>
            <div className="mt-5 p-4 rounded-lg bg-orange-500/5 border border-orange-500/20 text-sm text-muted-foreground">
              <strong className="text-orange-400">Compromisso: Product Goal.</strong> É o objetivo de longo prazo do produto que dá contexto e direção ao Product Backlog.
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-7">
            <Layers3 className="w-8 h-8 text-amber-400 mb-3" />
            <h3 className="text-xl font-bold text-foreground mb-3">O “iceberg” do refinamento</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-orange-500/15 border border-orange-500/30">
                <p className="font-bold text-orange-400 text-sm">Topo • próximas Sprints</p>
                <p className="text-sm text-muted-foreground">Histórias pequenas, estimadas, compreendidas e com critérios de aceite — candidatas a “Ready”.</p>
              </div>
              <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <p className="font-bold text-amber-400 text-sm">Meio • horizonte intermediário</p>
                <p className="text-sm text-muted-foreground">Funcionalidades e histórias maiores, com estimativas macro e conversas em andamento.</p>
              </div>
              <div className="p-4 rounded-lg bg-background/60 border border-border">
                <p className="font-bold text-muted-foreground text-sm">Base • futuro distante</p>
                <p className="text-sm text-muted-foreground">Épicos e ideias ainda amplos. Detalhar tudo cedo geraria retrabalho quando as prioridades mudassem.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-2">Decomposição: detalhar no momento responsável</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-4xl">
        Uma hierarquia possível é Tema → Épico → Funcionalidade → História → Tarefa. Ela não é uma estrutura obrigatória do Scrum; é uma forma de organizar o trabalho.
      </p>
      <div className="space-y-3 mb-12">
        {decomposicao.map((d, i) => (
          <motion.div key={d.nivel} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <div className="grid md:grid-cols-[150px_1fr_1fr] gap-3 p-4 rounded-xl bg-card/50 border border-border items-start">
              <div className="flex items-center gap-2"><ArrowDown className="w-4 h-4 text-orange-400" /><strong className="text-orange-400">{d.nivel}</strong></div>
              <p className="text-sm text-foreground">{d.exemplo}</p>
              <p className="text-xs text-muted-foreground">{d.detalhe}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <Card className="bg-blue-500/5 border-blue-500/25">
          <CardContent className="p-7">
            <Play className="w-8 h-8 text-blue-400 mb-3" />
            <h3 className="text-xl font-bold text-blue-400 mb-2">Ready / Preparado — podemos começar?</h3>
            <p className="text-sm text-muted-foreground mb-4">Acordo de entrada: indica que o item tem informação suficiente para ser considerado no planejamento e desenvolvido.</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {ready.map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />{item}</li>)}
            </ul>
          </CardContent>
        </Card>
        <Card className="bg-emerald-500/5 border-emerald-500/25">
          <CardContent className="p-7">
            <ClipboardCheck className="w-8 h-8 text-emerald-400 mb-3" />
            <h3 className="text-xl font-bold text-emerald-400 mb-2">Done / Pronto — podemos chamar de incremento?</h3>
            <p className="text-sm text-muted-foreground mb-4">Definição formal de qualidade: no momento em que um item atende à Definição de Pronto, nasce um incremento.</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {done.map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />{item}</li>)}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border-orange-500/25">
        <CardContent className="p-7">
          <h3 className="text-xl font-bold text-foreground mb-4">Exemplo completo: uma história passa por Ready e Done</h3>
          <p className="p-4 rounded-lg bg-background/60 text-foreground font-medium mb-5">
            “Como paciente, quero escolher um horário disponível, para agendar minha consulta sem precisar telefonar.”
          </p>
          <div className="grid lg:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
              <h4 className="font-bold text-blue-400 mb-2">Critérios de aceite</h4>
              <p className="text-muted-foreground">Exibir somente horários livres; impedir conflito de agenda; confirmar data, profissional e convênio antes de concluir.</p>
            </div>
            <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
              <h4 className="font-bold text-amber-400 mb-2">Cenário Gherkin</h4>
              <p className="text-muted-foreground"><strong>Dado</strong> um horário livre, <strong>quando</strong> o paciente confirmar o agendamento, <strong>então</strong> a consulta será registrada e o horário deixará de aparecer como disponível.</p>
            </div>
            <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
              <h4 className="font-bold text-emerald-400 mb-2">Evidência de Done</h4>
              <p className="text-muted-foreground">Testes automatizados aprovados, integração com a agenda verificada, acessibilidade revisada e funcionalidade demonstrada em ambiente de homologação.</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 italic">Ready/Definition of Ready é uma prática complementar; Done/Definition of Done é o compromisso oficial do Incremento.</p>
        </CardContent>
      </Card>

      <h3 className="text-2xl font-bold text-foreground mb-6">Artefatos de apoio apresentados no material</h3>
      <div className="grid md:grid-cols-3 gap-5 mb-10">
        <Card className="bg-red-500/5 border-red-500/20"><CardContent className="p-6"><AlertTriangle className="w-7 h-7 text-red-400 mb-3" /><h4 className="font-bold text-foreground mb-2">Impediment Backlog</h4><p className="text-sm text-muted-foreground">Torna visíveis obstáculos que ameaçam a Meta da Sprint: acesso indisponível, espera pelo cliente, reuniões externas ou falha no ambiente. O Scrum Master facilita sua remoção, mobilizando PO ou organização quando necessário.</p></CardContent></Card>
        <Card className="bg-violet-500/5 border-violet-500/20"><CardContent className="p-6"><RefreshCw className="w-7 h-7 text-violet-400 mb-3" /><h4 className="font-bold text-foreground mb-2">Itens da Retrospectiva</h4><p className="text-sm text-muted-foreground">Registre WWW (o que funcionou bem) e WCBI (o que pode melhorar). Separe ações do time de questões organizacionais, atribua responsáveis e acompanhe se a melhoria aconteceu.</p></CardContent></Card>
        <Card className="bg-blue-500/5 border-blue-500/20"><CardContent className="p-6"><MessageSquareText className="w-7 h-7 text-blue-400 mb-3" /><h4 className="font-bold text-foreground mb-2">Agile Radiator</h4><p className="text-sm text-muted-foreground">Quadro visual do trabalho que comunica sem exigir relatórios. Pode conter Meta da Sprint, histórias, tarefas, estados, impedimentos e limite de WIP, sendo atualizado pelos próprios Developers.</p></CardContent></Card>
      </div>

      <Card className="bg-card/50 border-border overflow-hidden">
        <CardContent className="p-6">
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2"><TableProperties className="w-5 h-5 text-orange-400" /> Exemplo de quadro durante a Sprint</h3>
          <p className="text-sm text-muted-foreground mb-4"><strong className="text-orange-400">Meta:</strong> permitir que o paciente agende uma consulta sem atendimento telefônico. <strong className="text-orange-400">Limite de WIP:</strong> 2 itens por coluna.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border text-left text-orange-400"><th className="p-3">Item</th><th className="p-3">A fazer</th><th className="p-3">Em andamento</th><th className="p-3">Pronto</th></tr></thead>
              <tbody>{backlogQuadro.map((row) => <tr key={row.item} className="border-b border-border/50"><td className="p-3 font-medium text-foreground">{row.item}</td><td className="p-3 text-muted-foreground">{row.tarefas}</td><td className="p-3 text-muted-foreground">{row.andamento}</td><td className="p-3 text-muted-foreground">{row.pronto}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-4">Leitura: HU03 terminou; HU01 e HU02 concentram o trabalho. Antes de iniciar outro item, o time deve ajudar a concluir o que já está em andamento.</p>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default BacklogQualidadeSection;
