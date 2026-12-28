import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, CalendarDays, CheckCircle, ClipboardList, Download, MessageSquare, Play, RotateCcw, Target, Users } from "lucide-react";

const backlog = [
  { id: "HU01", item: "Escolher horário disponível", valor: "Alto", pontos: 5, criterio: "Ready" },
  { id: "HU02", item: "Receber confirmação do agendamento", valor: "Alto", pontos: 3, criterio: "Ready" },
  { id: "HU03", item: "Cancelar consulta com antecedência", valor: "Médio", pontos: 3, criterio: "Ready" },
  { id: "HU04", item: "Remarcar consulta pelo aplicativo", valor: "Médio", pontos: 5, criterio: "Refinar" },
  { id: "HU05", item: "Pagar consulta com cartão recorrente", valor: "Baixo", pontos: 13, criterio: "Épico" },
];

const etapas = [
  { tempo: "15 min", icon: Users, titulo: "1. Formar o Scrum Team", desc: "Definam PO, SM e Developers. O PO explica a visão; todos combinam uma Definição de Pronto e um limite de WIP de 2 itens." },
  { tempo: "15 min", icon: ClipboardList, titulo: "2. Refinar e ordenar", desc: "Revisem as histórias, critérios de aceite, estimativas e dependências. HU04 precisa de mais detalhes; HU05 deve ser decomposta antes de entrar na Sprint." },
  { tempo: "15 min", icon: Target, titulo: "3. Realizar a Sprint Planning", desc: "Definam a Meta da Sprint, selecionem HU01–HU03 e decomponham em tarefas de até um dia: interface, API, regras, testes e documentação." },
  { tempo: "25 min", icon: Play, titulo: "4. Executar e realizar a Daily", desc: "Atualizem o quadro e simulem três dias. Registrem o impedimento ‘API de convênios indisponível’, o trabalho restante no burndown e a adaptação do plano." },
  { tempo: "15 min", icon: MessageSquare, titulo: "5. Review do incremento", desc: "Demonstrem o fluxo funcionando, confrontem o resultado com a Meta e coletem feedback. Não apresentem item que não atenda à Definição de Pronto." },
  { tempo: "15 min", icon: RotateCcw, titulo: "6. Retrospectiva", desc: "Listem WWW e WCBI, separando ações do time e da organização. Escolham uma melhoria concreta, com responsável e verificação na próxima Sprint." },
];

const ConteudoSection = () => (
  <section id="scrum-teoria" className="py-20 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-5"><CalendarDays className="w-4 h-4" /> Oficina • 100 minutos</div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Mini-Sprint completa: Clínica Vida+</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">Apliquem o framework do início ao fim: visão, backlog, Meta da Sprint, planejamento, Daily, impedimento, métricas, Review e Retrospectiva.</p>
      </motion.div>

      <Card className="mb-10 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border-orange-500/25">
        <CardContent className="p-7">
          <h3 className="text-xl font-bold text-foreground mb-3">Cenário</h3>
          <p className="text-sm text-muted-foreground mb-5">A Clínica Vida+ quer reduzir o volume de ligações da recepção e permitir que pacientes agendem consultas pelo celular. A direção pede uma primeira entrega utilizável em duas semanas.</p>
          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <div className="p-4 rounded-lg bg-background/50 border border-border"><strong className="block text-orange-400 mb-1">Product Goal</strong><span className="text-muted-foreground">Digitalizar a jornada do paciente com segurança e conveniência.</span></div>
            <div className="p-4 rounded-lg bg-background/50 border border-border"><strong className="block text-orange-400 mb-1">Sprint Goal</strong><span className="text-muted-foreground">Permitir que o paciente agende uma consulta sem atendimento telefônico.</span></div>
            <div className="p-4 rounded-lg bg-background/50 border border-border"><strong className="block text-orange-400 mb-1">Capacidade</strong><span className="text-muted-foreground">11 pontos, considerando duas semanas e o desempenho das Sprints anteriores.</span></div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-10 bg-card/50 border-border overflow-hidden">
        <CardContent className="p-6">
          <h3 className="font-bold text-foreground mb-4">Product Backlog inicial</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border text-orange-400 text-left"><th className="p-3">Item</th><th className="p-3">Necessidade</th><th className="p-3">Valor</th><th className="p-3">Estimativa</th><th className="p-3">Estado</th></tr></thead>
              <tbody>{backlog.map((b) => <tr key={b.id} className="border-b border-border/50"><td className="p-3 font-bold text-orange-400">{b.id}</td><td className="p-3 text-foreground">{b.item}</td><td className="p-3 text-muted-foreground">{b.valor}</td><td className="p-3 text-muted-foreground">{b.pontos} pts</td><td className="p-3"><span className={`text-xs px-2 py-1 rounded-full ${b.criterio === "Ready" ? "bg-blue-500/10 text-blue-400" : "bg-amber-500/10 text-amber-400"}`}>{b.criterio}</span></td></tr>)}</tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground mt-4">Observação didática: HU01 + HU02 + HU03 = 11 pontos e formam um conjunto coerente com a Meta da Sprint. Pontos estimam esforço relativo, não produtividade individual.</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {etapas.map((e, i) => (
          <motion.div key={e.titulo} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
            <Card className="h-full bg-card/50 border-border"><CardContent className="p-6"><div className="flex items-center justify-between mb-3"><e.icon className="w-7 h-7 text-orange-400" /><span className="text-xs font-bold text-amber-400">{e.tempo}</span></div><h4 className="font-bold text-foreground mb-2">{e.titulo}</h4><p className="text-sm text-muted-foreground">{e.desc}</p></CardContent></Card>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <Card className="bg-red-500/5 border-red-500/20"><CardContent className="p-6"><AlertTriangle className="w-7 h-7 text-red-400 mb-3" /><h3 className="font-bold text-foreground mb-3">Situação para a Daily</h3><p className="text-sm text-muted-foreground mb-3">No terceiro dia, HU01 e HU02 estão em andamento, HU03 ainda não começou e a API de convênios parou. O burndown ficou acima da referência.</p><ul className="space-y-2 text-sm text-muted-foreground"><li>• Que informação deve ser registrada no Impediment Backlog?</li><li>• Como os Developers podem adaptar o plano sem abandonar a Meta?</li><li>• Quem o SM precisa mobilizar se a falha for da organização parceira?</li><li>• Iniciar HU03 agora respeitaria o limite de WIP? Por quê?</li></ul></CardContent></Card>
        <Card className="bg-violet-500/5 border-violet-500/20"><CardContent className="p-6"><RotateCcw className="w-7 h-7 text-violet-400 mb-3" /><h3 className="font-bold text-foreground mb-3">Exemplo de Retrospectiva</h3><div className="space-y-3 text-sm"><div className="p-3 rounded-lg bg-background/50"><strong className="text-emerald-400">WWW:</strong><span className="text-muted-foreground"> PO respondeu dúvidas rapidamente e os testes de aceite evitaram retrabalho.</span></div><div className="p-3 rounded-lg bg-background/50"><strong className="text-amber-400">WCBI — time:</strong><span className="text-muted-foreground"> integrar mais cedo, em vez de deixar a integração para o último dia.</span></div><div className="p-3 rounded-lg bg-background/50"><strong className="text-red-400">WCBI — organização:</strong><span className="text-muted-foreground"> estabelecer canal de suporte com o fornecedor da API.</span></div></div></CardContent></Card>
      </div>

      <Card className="bg-gradient-to-br from-emerald-500/10 to-orange-500/5 border-emerald-500/25">
        <CardContent className="p-7">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2"><Download className="w-6 h-6 text-emerald-400" /> Entrega da atividade no AVA</h3>
          <div className="grid md:grid-cols-2 gap-3 text-sm text-muted-foreground">
            {["Product Goal e Sprint Goal", "Product Backlog ordenado e itens Ready", "Sprint Backlog com tarefas e responsáveis autoatribuídos", "Definition of Done e limite de WIP", "Quadro da Sprint + Impediment Backlog", "Burndown ou burnup com interpretação", "Registro da Review: evidências e feedback", "Retrospectiva: WWW, WCBI e plano de melhoria"].map((item) => <div key={item} className="flex gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />{item}</div>)}
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default ConteudoSection;
