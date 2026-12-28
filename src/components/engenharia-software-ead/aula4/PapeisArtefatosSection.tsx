import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, CheckCircle, Crown, FileText, ListChecks, PlayCircle, RotateCcw, Shield, Sun, Users } from "lucide-react";

const papeis = [
  {
    icon: Crown,
    title: "Product Owner (PO)",
    cor: "text-amber-400",
    missao: "Maximizar o valor do produto resultante do trabalho do Scrum Team.",
    acoes: ["Comunica a visão e a Meta do Produto", "Ordena e torna transparente o Product Backlog", "Esclarece requisitos e colabora com stakeholders", "Está disponível para conversas com o time"],
    antipadrao: "PO ausente, múltiplos POs dando ordens conflitantes ou mudanças constantes sem critério de valor.",
  },
  {
    icon: Shield,
    title: "Scrum Master (SM)",
    cor: "text-blue-400",
    missao: "Promover a eficácia do Scrum Team como líder servidor, sem assumir comando hierárquico.",
    acoes: ["Garante que o Scrum seja compreendido", "Facilita eventos quando necessário", "Ajuda a remover impedimentos", "Treina Developers, PO e organização"],
    antipadrao: "Distribuir tarefas, virar intermediário obrigatório entre time e PO ou usar a Daily como relatório de status.",
  },
  {
    icon: Users,
    title: "Developers",
    cor: "text-emerald-400",
    missao: "Criar qualquer aspecto de um incremento utilizável a cada Sprint.",
    acoes: ["São auto-organizados e multifuncionais", "Constroem e adaptam o Sprint Backlog", "Conduzem a Daily e replanejam o trabalho", "Asseguram a qualidade exigida pela Definição de Pronto"],
    antipadrao: "Trabalho individualista, papéis especializados sem colaboração ou responsabilidade terceirizada ao Scrum Master.",
  },
];

const artefatos = [
  { icon: ListChecks, title: "Product Backlog", compromisso: "Product Goal / Meta do Produto", desc: "Lista emergente e ordenada do que é necessário para melhorar o produto. Itens próximos do topo são mais detalhados.", exemplo: "Meta: tornar a Clínica Vida+ o canal digital preferido dos pacientes." },
  { icon: FileText, title: "Sprint Backlog", compromisso: "Sprint Goal / Meta da Sprint", desc: "Composto pela Meta da Sprint, pelos itens selecionados e por um plano acionável. Os Developers o ajustam conforme aprendem.", exemplo: "Meta: permitir o agendamento online sem atendimento telefônico." },
  { icon: CheckCircle, title: "Incremento", compromisso: "Definition of Done / Definição de Pronto", desc: "Soma dos incrementos anteriores com o novo trabalho concluído. Deve ser utilizável e atender à qualidade acordada.", exemplo: "Agendamento integrado, testado e demonstrável em homologação." },
];

const eventos = [
  { icon: Calendar, nome: "Sprint", quando: "Duração fixa • 1 mês ou menos", desc: "Contêiner de todos os demais eventos. Cria ritmo, mantém a Meta da Sprint como foco e produz um incremento. Uma nova Sprint começa imediatamente após a anterior.", participantes: "Todo o Scrum Team", saida: "Incremento + aprendizado" },
  { icon: Calendar, nome: "Sprint Planning", quando: "Até 8h para Sprint de 1 mês", desc: "Responde: por que esta Sprint é valiosa? O que pode ser feito? Como o trabalho será realizado? O Scrum Team define a Meta; os Developers selecionam itens com base na capacidade e constroem o plano.", participantes: "PO + SM + Developers", saida: "Sprint Goal + Sprint Backlog" },
  { icon: Sun, nome: "Daily Scrum", quando: "Diária • 15 minutos", desc: "Inspeciona o progresso em direção à Meta da Sprint e adapta o Sprint Backlog. Não é reunião de status para o SM. As três perguntas clássicas são um formato possível, não um roteiro obrigatório.", participantes: "Developers", saida: "Plano para as próximas 24h" },
  { icon: PlayCircle, nome: "Sprint Review", quando: "Até 4h para Sprint de 1 mês", desc: "Sessão de trabalho para inspecionar o resultado e colaborar sobre os próximos passos. O time demonstra o incremento funcionando; stakeholders dão feedback e o Product Backlog pode ser ajustado.", participantes: "Scrum Team + stakeholders", saida: "Feedback + backlog adaptado" },
  { icon: RotateCcw, nome: "Sprint Retrospective", quando: "Até 3h para Sprint de 1 mês", desc: "Inspeciona pessoas, interações, processos, ferramentas e Definição de Pronto. Perguntas úteis: o que foi bem (WWW)? O que pode melhorar (WCBI)? As melhorias mais impactantes devem virar ações.", participantes: "Todo o Scrum Team", saida: "Plano de melhoria" },
];

const PapeisArtefatosSection = () => (
  <section id="papeis-artefatos" className="py-20 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Papéis, artefatos e eventos do Scrum</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          A estrutura conecta responsabilidade, transparência e inspeção. O Scrum Team é pequeno, tipicamente com
          <strong> 10 pessoas ou menos</strong>, e reúne Product Owner, Scrum Master e Developers — denominação atual para o antigo “Development Team”.
        </p>
      </motion.div>

      <h3 className="text-2xl font-bold text-foreground mb-6">👥 Papéis: responsabilidade sem comando e controle</h3>
      <div className="grid lg:grid-cols-3 gap-6 mb-16">
        {papeis.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Card className="h-full bg-card/50 border-border">
              <CardContent className="p-6">
                <p.icon className={`w-10 h-10 ${p.cor} mb-4`} />
                <h4 className="font-bold text-foreground mb-2 text-lg">{p.title}</h4>
                <p className="text-sm text-muted-foreground mb-4">{p.missao}</p>
                <ul className="space-y-2 mb-5 text-sm text-muted-foreground">{p.acoes.map((a) => <li key={a} className="flex gap-2"><span className={p.cor}>•</span>{a}</li>)}</ul>
                <div className="pt-4 border-t border-border/60"><p className="text-xs text-muted-foreground"><strong className="text-red-400">Sinal de alerta:</strong> {p.antipadrao}</p></div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-3">📦 Artefatos e seus compromissos</h3>
      <p className="text-muted-foreground mb-6 max-w-4xl">Cada artefato contém um compromisso que reforça o empirismo: o compromisso informa o objetivo e permite medir transparência, foco e progresso.</p>
      <div className="grid lg:grid-cols-3 gap-5 mb-16">
        {artefatos.map((a, i) => (
          <motion.div key={a.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Card className="h-full bg-orange-500/5 border-orange-500/20">
              <CardContent className="p-6">
                <a.icon className="w-8 h-8 text-orange-400 mb-3" />
                <h4 className="font-bold text-foreground text-lg mb-1">{a.title}</h4>
                <p className="text-xs font-bold text-orange-400 mb-3">Compromisso: {a.compromisso}</p>
                <p className="text-sm text-muted-foreground mb-4">{a.desc}</p>
                <p className="text-xs text-muted-foreground p-3 rounded-lg bg-background/50"><strong className="text-foreground">Exemplo:</strong> {a.exemplo}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <h3 className="text-2xl font-bold text-foreground mb-6">🎪 Eventos: cadência para inspecionar e adaptar</h3>
      <div className="space-y-4 mb-12">
        {eventos.map((e, i) => (
          <motion.div key={e.nome} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <Card className="bg-card/50 border-border">
              <CardContent className="p-6 grid md:grid-cols-[190px_1fr_210px] gap-4 items-start">
                <div><e.icon className="w-6 h-6 text-amber-400 mb-2" /><h4 className="font-bold text-foreground">{e.nome}</h4><p className="text-xs text-amber-400 mt-1">{e.quando}</p></div>
                <p className="text-sm text-muted-foreground">{e.desc}</p>
                <div className="text-xs text-muted-foreground md:border-l md:border-border/60 md:pl-4"><p><strong className="text-foreground">Participantes:</strong> {e.participantes}</p><p className="mt-2"><strong className="text-orange-400">Resultado:</strong> {e.saida}</p></div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-orange-500/5 to-amber-500/5 border-orange-500/20">
        <CardContent className="p-6">
          <h4 className="font-bold text-foreground mb-4">📋 Quadro-resumo: quem faz o quê</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-border"><th className="text-left p-2 text-orange-400">Momento</th><th className="text-left p-2 text-orange-400">PO</th><th className="text-left p-2 text-orange-400">SM</th><th className="text-left p-2 text-orange-400">Developers</th></tr></thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50"><td className="p-2 font-semibold text-foreground">Refinamento do backlog</td><td className="p-2">Ordena e esclarece valor</td><td className="p-2">Facilita quando necessário</td><td className="p-2">Detalham, estimam e identificam riscos</td></tr>
                <tr className="border-b border-border/50"><td className="p-2 font-semibold text-foreground">Sprint Planning</td><td className="p-2">Propõe valor e esclarece itens</td><td className="p-2">Assegura o evento e facilita</td><td className="p-2">Selecionam trabalho e elaboram o plano</td></tr>
                <tr className="border-b border-border/50"><td className="p-2 font-semibold text-foreground">Execução + Daily</td><td className="p-2">Disponível para esclarecimentos</td><td className="p-2">Ajuda com impedimentos</td><td className="p-2">Executam, integram e replanejam</td></tr>
                <tr className="border-b border-border/50"><td className="p-2 font-semibold text-foreground">Sprint Review</td><td className="p-2">Colabora sobre produto e backlog</td><td className="p-2">Assegura foco e timebox</td><td className="p-2">Demonstram e discutem o incremento</td></tr>
                <tr><td className="p-2 font-semibold text-foreground">Retrospective</td><td className="p-2">Participa como integrante do time</td><td className="p-2">Facilita melhoria contínua</td><td className="p-2">Propõem e realizam melhorias</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default PapeisArtefatosSection;
