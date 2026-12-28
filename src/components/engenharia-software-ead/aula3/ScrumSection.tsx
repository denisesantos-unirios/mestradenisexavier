import { motion } from "framer-motion";
import { Calendar, CheckCircle2, ClipboardList, Crown, Eye, ListTodo, MessageCircle, RefreshCw, Repeat, Search, Shield, Users } from "lucide-react";

const papeis = [
  { icon: Crown, cor: "text-amber-500", nome: "Product Owner (PO)", desc: "Maximiza o valor do produto, comunica a Meta do Produto e ordena o Product Backlog em colaboração com stakeholders e Scrum Team." },
  { icon: Users, cor: "text-blue-500", nome: "Developers", desc: "Profissionais auto-organizados e multifuncionais que criam o incremento, adaptam o plano da Sprint e asseguram a qualidade." },
  { icon: Shield, cor: "text-emerald-500", nome: "Scrum Master (SM)", desc: "Líder servidor que promove o entendimento do Scrum, facilita quando necessário e ajuda a remover impedimentos." },
];

const artefatos = [
  { icon: ListTodo, nome: "Product Backlog → Product Goal", desc: "Lista emergente e ordenada do trabalho necessário. Seu compromisso, a Meta do Produto, descreve o estado futuro que dá direção às entregas." },
  { icon: ClipboardList, nome: "Sprint Backlog → Sprint Goal", desc: "Meta da Sprint + itens selecionados + plano acionável. Os Developers atualizam o plano durante a Sprint conforme aprendem." },
  { icon: CheckCircle2, nome: "Incremento → Definition of Done", desc: "Trabalho utilizável somado aos incrementos anteriores. Só é incremento quando atende à Definição de Pronto." },
];

const eventos = [
  { icon: Repeat, nome: "Sprint", quando: "1 mês ou menos", desc: "Contêiner dos demais eventos, com duração fixa e foco em uma Meta da Sprint." },
  { icon: Calendar, nome: "Sprint Planning", quando: "Início da Sprint", desc: "Por que a Sprint é valiosa? O que pode ser feito? Como será realizado? Produz a Meta e o Sprint Backlog." },
  { icon: MessageCircle, nome: "Daily Scrum", quando: "Diária • 15 min", desc: "Developers inspecionam o progresso em direção à Meta e adaptam o plano para as próximas 24 horas." },
  { icon: Eye, nome: "Sprint Review", quando: "Fim da Sprint", desc: "Scrum Team e stakeholders inspecionam o incremento funcionando e colaboram sobre os próximos passos." },
  { icon: RefreshCw, nome: "Sprint Retrospective", quando: "Após a Review", desc: "O Scrum Team planeja melhorias concretas para pessoas, interações, processos, ferramentas e qualidade." },
];

const ScrumSection = () => (
  <section id="scrum" className="py-24 relative bg-gradient-to-b from-transparent via-violet-500/5 to-transparent">
    <div className="container mx-auto px-6 max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full text-violet-400 text-sm font-medium mb-6"><Repeat className="w-4 h-4" /> Framework Ágil</div>
        <h2 className="text-4xl md:text-5xl font-black mb-4">Scrum — visão geral</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mb-10">Framework leve, <strong>iterativo e incremental</strong>, para resolver problemas complexos e entregar valor com frequência. Não é uma metodologia completa nem um processo preditivo: seu processo empírico combina transparência, inspeção e adaptação.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-4 mb-12">
        {[
          { icon: Eye, nome: "Transparência", desc: "Trabalho, metas, progresso e impedimentos são visíveis e compreendidos." },
          { icon: Search, nome: "Inspeção", desc: "Eventos frequentes permitem observar produto e processo sem burocracia." },
          { icon: RefreshCw, nome: "Adaptação", desc: "Backlog, plano e forma de trabalhar mudam quando a inspeção revela necessidade." },
        ].map((p) => <div key={p.nome} className="p-5 rounded-xl border border-violet-500/20 bg-violet-500/5"><p.icon className="w-7 h-7 text-violet-400 mb-2" /><h3 className="font-bold mb-1">{p.nome}</h3><p className="text-sm text-muted-foreground">{p.desc}</p></div>)}
      </div>

      <div className="mb-16 p-6 rounded-2xl border border-border bg-card">
        <h3 className="font-bold text-xl mb-4">🔄 O ciclo de valor</h3>
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          {["Product Backlog", "Sprint Planning", "Sprint", "Review + Retrospectiva", "Incremento utilizável"].map((s, i, arr) => <div key={s} className="flex items-center gap-3"><span className="px-4 py-2 rounded-full bg-violet-500/15 border border-violet-500/30 font-medium">{s}</span>{i < arr.length - 1 && <span className="text-violet-500">→</span>}</div>)}
        </div>
        <p className="text-sm text-muted-foreground mt-5">O feedback da Review pode reordenar o Product Backlog; a Retrospectiva melhora a próxima Sprint. O incremento precisa estar utilizável mesmo que o PO decida liberá-lo somente mais tarde.</p>
      </div>

      <h3 className="text-2xl font-bold mb-4">👥 Um Scrum Team, três responsabilidades</h3>
      <p className="text-sm text-muted-foreground mb-4">O Scrum Team tipicamente reúne 10 pessoas ou menos: um PO, um SM e Developers. “Developers” substitui a denominação “Development Team” no Scrum Guide 2020.</p>
      <div className="grid md:grid-cols-3 gap-4 mb-16">
        {papeis.map((p, i) => <motion.div key={p.nome} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-5 rounded-xl border border-border bg-card"><p.icon className={`w-8 h-8 ${p.cor} mb-2`} /><h4 className="font-bold mb-1">{p.nome}</h4><p className="text-sm text-muted-foreground">{p.desc}</p></motion.div>)}
      </div>

      <h3 className="text-2xl font-bold mb-4">📦 Artefatos e compromissos</h3>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {artefatos.map((a, i) => <motion.div key={a.nome} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-5 rounded-xl border border-border bg-card"><a.icon className="w-8 h-8 text-violet-500 mb-3" /><h4 className="font-bold mb-2">{a.nome}</h4><p className="text-sm text-muted-foreground">{a.desc}</p></motion.div>)}
      </div>
      <p className="text-sm text-muted-foreground mb-16 p-4 rounded-lg bg-violet-500/5 border border-violet-500/20"><strong className="text-violet-400">Práticas complementares:</strong> Definition of Ready, quadro visual, Impediment Backlog, burndown, burnup e CFD ajudam a organizar e visualizar o trabalho, mas não substituem os três artefatos oficiais nem seus compromissos.</p>

      <h3 className="text-2xl font-bold mb-4">🎯 Eventos com propósito e timebox</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-12">
        {eventos.map((e, i) => <motion.div key={e.nome} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-5 rounded-xl border-2 border-violet-500/30 bg-violet-500/5"><div className="flex items-center justify-between gap-3 mb-2"><div className="flex items-center gap-2"><e.icon className="w-6 h-6 text-violet-500" /><h4 className="font-bold">{e.nome}</h4></div><span className="text-xs px-2 py-1 rounded-full bg-violet-500/20 text-violet-500 whitespace-nowrap">{e.quando}</span></div><p className="text-sm text-muted-foreground">{e.desc}</p></motion.div>)}
      </div>

      <div className="p-6 rounded-2xl border border-border bg-card overflow-x-auto">
        <h3 className="font-bold text-xl mb-4">📋 Inspecionar não é controlar pessoas</h3>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-left"><th className="p-2">Situação</th><th className="p-2">Uso inadequado</th><th className="p-2">Comportamento alinhado ao Scrum</th></tr></thead>
          <tbody>{[
            ["Daily Scrum", "SM cobra status individual", "Developers replanejam o trabalho em direção à Meta"],
            ["Sprint Planning", "PO atribui tarefas e define tudo sozinho", "Scrum Team define a Meta; Developers planejam como entregar"],
            ["Sprint Review", "Apresentação de slides ou aprovação formal", "Inspeção do incremento e colaboração com stakeholders"],
            ["Retrospectiva", "Busca por culpados", "Melhorias concretas, responsáveis e acompanhamento"],
            ["Métricas", "Ranking de produtividade individual", "Transparência para adaptação do trabalho"],
          ].map((r) => <tr key={r[0]} className="border-b border-border/50">{r.map((c, j) => <td key={c} className={`p-2 ${j === 0 ? "font-medium" : "text-muted-foreground"}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  </section>
);

export default ScrumSection;
