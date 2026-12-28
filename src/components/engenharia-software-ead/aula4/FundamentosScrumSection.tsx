import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Eye, Focus, Lightbulb, RefreshCw, Repeat, Search, Users, XCircle } from "lucide-react";

const pilares = [
  {
    icon: Eye,
    nome: "Transparência",
    desc: "O trabalho, os impedimentos e o estado do produto ficam visíveis para quem realiza e para quem recebe o trabalho.",
    exemplo: "Product Backlog ordenado, Sprint Backlog visível e incremento demonstrável.",
  },
  {
    icon: Search,
    nome: "Inspeção",
    desc: "O Scrum Team inspeciona frequentemente o progresso em direção às metas, sem transformar o acompanhamento em vigilância.",
    exemplo: "Daily inspeciona a Meta da Sprint; Review inspeciona o produto; Retrospectiva inspeciona a forma de trabalhar.",
  },
  {
    icon: RefreshCw,
    nome: "Adaptação",
    desc: "Quando a inspeção revela desvios ou novas descobertas, o plano, o backlog ou a forma de trabalhar são ajustados.",
    exemplo: "Reordenar o Product Backlog, replanejar o Sprint Backlog e melhorar a Definition of Done.",
  },
];

const fluxo = ["Product Backlog", "Sprint Planning", "Sprint", "Review + Retrospectiva", "Incremento utilizável"];

const FundamentosScrumSection = () => (
  <section id="fundamentos" className="py-20 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-5">
          <Repeat className="w-4 h-4" /> Unidade III • Framework Scrum
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">O que é — e o que não é — Scrum?</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          Scrum é uma estrutura leve para gerar valor por meio de soluções adaptativas para problemas complexos. Seu controle de processo é
          <strong className="text-orange-400"> empírico</strong>: as decisões partem do que é observado, experimentado e aprendido.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Card className="bg-emerald-500/5 border-emerald-500/25">
          <CardContent className="p-7">
            <h3 className="text-xl font-bold text-emerald-400 mb-5 flex items-center gap-2"><CheckCircle2 className="w-6 h-6" /> Scrum é</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Um framework, deliberadamente incompleto: define papéis, eventos, artefatos e regras, mas não prescreve técnicas de programação.",
                "Iterativo: repete ciclos de planejamento, execução, inspeção e adaptação.",
                "Incremental: cada Sprint soma um incremento utilizável aos incrementos anteriores.",
                "Orientado a valor: as necessidades do negócio orientam a ordenação do trabalho.",
                "Colaborativo: pessoas auto-organizadas e multifuncionais trabalham por uma meta comum.",
              ].map((item) => <li key={item} className="flex gap-2"><span className="text-emerald-400">•</span><span>{item}</span></li>)}
            </ul>
          </CardContent>
        </Card>
        <Card className="bg-red-500/5 border-red-500/25">
          <CardContent className="p-7">
            <h3 className="text-xl font-bold text-red-400 mb-5 flex items-center gap-2"><XCircle className="w-6 h-6" /> Scrum não é</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Uma metodologia completa ou uma receita que responde a todos os detalhes do projeto.",
                "Um processo preditivo baseado em planejar detalhadamente e executar mecanicamente.",
                "Sinônimo de cronograma fixo, gráfico de Gantt ou escopo fechado.",
                "Uma coleção de templates: preencher formulários não garante agilidade.",
                "Comando e controle: Scrum Master não é chefe e Product Owner não distribui tarefas.",
              ].map((item) => <li key={item} className="flex gap-2"><span className="text-red-400">•</span><span>{item}</span></li>)}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12 bg-gradient-to-r from-orange-500/10 to-amber-500/5 border-orange-500/25">
        <CardContent className="p-7 flex flex-col md:flex-row gap-5 items-start">
          <Users className="w-10 h-10 text-orange-400 shrink-0" />
          <div>
            <h3 className="text-xl font-bold text-foreground mb-2">Por que “Scrum”? A analogia do rugby</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              No rugby, o time avança como uma unidade integrada, com cada integrante contribuindo para um único objetivo. No desenvolvimento de
              produtos, a imagem representa colaboração, foco e responsabilidade coletiva — não uma sequência de repasses isolados entre especialistas.
            </p>
          </div>
        </CardContent>
      </Card>

      <h3 className="text-2xl font-bold text-foreground mb-6">Os 3 pilares do empirismo</h3>
      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {pilares.map((p, i) => (
          <motion.div key={p.nome} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Card className="h-full bg-card/50 border-border">
              <CardContent className="p-6">
                <p.icon className="w-8 h-8 text-orange-400 mb-3" />
                <h4 className="font-bold text-lg text-foreground mb-2">{p.nome}</h4>
                <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                <p className="text-xs text-muted-foreground border-t border-border/60 pt-3"><strong className="text-orange-400">Na prática:</strong> {p.exemplo}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="mb-12 bg-card/50 border-border">
        <CardContent className="p-7">
          <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2"><Focus className="w-6 h-6 text-orange-400" /> Fluxo iterativo e incremental</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Uma Sprint tem duração fixa de <strong>um mês ou menos</strong>. Ao terminar, começa imediatamente outra. O feedback obtido com o incremento
            influencia o próximo ciclo; liberar o incremento aos usuários é uma decisão de negócio, mas ele precisa estar utilizável e atender à Definição de Pronto.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {fluxo.map((item, i) => (
              <div key={item} className="flex items-center gap-3">
                <span className="px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/25 text-sm font-semibold text-foreground">{item}</span>
                {i < fluxo.length - 1 && <ArrowRight className="w-4 h-4 text-orange-400" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-amber-500/5 border-amber-500/20">
        <CardContent className="p-6">
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-amber-400" /> Valores que sustentam o framework</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm">
            {[
              ["Comprometimento", "com as metas e com a qualidade"],
              ["Foco", "no trabalho da Sprint"],
              ["Abertura", "sobre progresso e dificuldades"],
              ["Respeito", "às pessoas e às suas capacidades"],
              ["Coragem", "para enfrentar problemas e mudar"],
            ].map(([nome, desc]) => <div key={nome} className="p-3 rounded-lg bg-background/50 border border-border/60"><strong className="block text-amber-400">{nome}</strong><span className="text-xs text-muted-foreground">{desc}</span></div>)}
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default FundamentosScrumSection;
