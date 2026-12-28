import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, BarChart3, CheckCircle2, GitBranch, TrendingDown, TrendingUp, Workflow } from "lucide-react";

const desvios = [
  ["Mudança de escopo", "Novas funcionalidades ou remoção de itens alteram o total de trabalho."],
  ["Capacidade da equipe", "Entradas, saídas, férias e ausências modificam a velocidade."],
  ["Produtividade e aprendizado", "Melhoria de práticas ou dificuldades técnicas alteram o ritmo."],
  ["Problemas técnicos", "Ambientes, integrações e defeitos podem interromper a entrega."],
  ["Estimativas", "Premissas incorretas e incerteza afetam a previsão, exigindo replanejamento."],
];

const MetricasFluxoSection = () => (
  <section id="metricas-fluxo" className="py-20 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-5"><BarChart3 className="w-4 h-4" /> Transparência do progresso</div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Burndown, Burnup, CFD e WIP</h2>
        <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
          São práticas complementares de visualização, não artefatos obrigatórios do Scrum. Eles ajudam a inspecionar trabalho restante, valor entregue,
          mudanças de escopo e gargalos — mas um gráfico sinaliza <strong>o que observar</strong>, não explica sozinho a causa.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2"><TrendingDown className="w-6 h-6 text-orange-400" /> Sprint Burndown</h3>
            <p className="text-sm text-muted-foreground mb-4">Mostra quanto trabalho <strong>ainda resta</strong> ao longo da Sprint, em story points, horas ou número de itens. A linha ideal é referência, não cobrança de queda perfeitamente linear.</p>
            <svg viewBox="0 0 320 180" className="w-full h-52 text-orange-400" role="img" aria-label="Exemplo de burndown com trabalho restante diminuindo ao longo dos dias">
              <line x1="35" y1="20" x2="35" y2="150" stroke="currentColor" className="text-muted-foreground/40" />
              <line x1="35" y1="150" x2="295" y2="150" stroke="currentColor" className="text-muted-foreground/40" />
              <line x1="35" y1="25" x2="290" y2="150" stroke="currentColor" strokeDasharray="5 5" className="text-muted-foreground/50" />
              <polyline points="35,25 80,50 125,65 170,105 215,98 250,130 290,150" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              {[["35","25"],["80","50"],["125","65"],["170","105"],["215","98"],["250","130"],["290","150"]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="currentColor" />)}
              <text x="35" y="170" className="fill-muted-foreground text-[11px]">Dia 0</text><text x="260" y="170" className="fill-muted-foreground text-[11px]">Fim da Sprint</text>
              <text x="8" y="30" className="fill-muted-foreground text-[11px]">21</text><text x="15" y="153" className="fill-muted-foreground text-[11px]">0</text>
            </svg>
            <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20 text-xs text-muted-foreground"><strong className="text-orange-400">Exemplo:</strong> no meio da Sprint há mais trabalho restante que o previsto. Na Daily, os Developers investigam impedimentos e adaptam o plano.</div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2"><TrendingUp className="w-6 h-6 text-emerald-400" /> Sprint Burnup</h3>
            <p className="text-sm text-muted-foreground mb-4">Mostra o trabalho <strong>já concluído</strong> e separa progresso da linha de escopo total. Se o escopo aumenta, a mudança fica explícita em vez de parecer apenas lentidão.</p>
            <svg viewBox="0 0 320 180" className="w-full h-52" role="img" aria-label="Exemplo de burnup com entregas acumuladas e aumento de escopo">
              <>
                <line x1="35" y1="20" x2="35" y2="150" stroke="currentColor" className="text-muted-foreground/40" />
                <line x1="35" y1="150" x2="295" y2="150" stroke="currentColor" className="text-muted-foreground/40" />
              </>
              <polyline points="35,35 125,35 170,20 290,20" fill="none" stroke="currentColor" strokeWidth="3" className="text-amber-400" />
              <polyline points="35,150 80,135 125,115 170,85 215,60 250,40 290,20" fill="none" stroke="currentColor" strokeWidth="4" className="text-emerald-400" />
              <text x="205" y="14" className="fill-amber-400 text-[11px]">Escopo total</text><text x="210" y="52" className="fill-emerald-400 text-[11px]">Concluído</text>
              <text x="35" y="170" className="fill-muted-foreground text-[11px]">Dia 0</text><text x="260" y="170" className="fill-muted-foreground text-[11px]">Fim da Sprint</text>
              <text x="8" y="38" className="fill-muted-foreground text-[11px]">24</text><text x="15" y="153" className="fill-muted-foreground text-[11px]">0</text>
            </svg>
            <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs text-muted-foreground"><strong className="text-emerald-400">Exemplo:</strong> o total sobe de 21 para 24 pontos no meio da Sprint. O burnup evidencia a mudança de escopo e permite discutir seu impacto na meta.</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 mb-12">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2"><Workflow className="w-6 h-6 text-violet-400" /> Cumulative Flow Diagram (CFD)</h3>
            <p className="text-sm text-muted-foreground mb-4">Empilha o número de itens em cada estado ao longo do tempo. As faixas mostram “estoques” de trabalho: a fazer, em andamento, em teste e concluído.</p>
            <svg viewBox="0 0 420 210" className="w-full h-64" role="img" aria-label="Diagrama de fluxo cumulativo com faixas de backlog, trabalho em andamento, testes e itens prontos">
              <path d="M40 25 L380 25 L380 60 L320 62 L260 70 L200 68 L140 75 L90 85 L40 90 Z" className="fill-blue-500/25" />
              <path d="M40 90 L90 85 L140 75 L200 68 L260 70 L320 62 L380 60 L380 105 L320 108 L260 112 L200 118 L140 125 L90 120 L40 125 Z" className="fill-amber-500/40" />
              <path d="M40 125 L90 120 L140 125 L200 118 L260 112 L320 108 L380 105 L380 145 L320 140 L260 145 L200 150 L140 150 L90 145 L40 145 Z" className="fill-violet-500/35" />
              <path d="M40 145 L90 145 L140 150 L200 150 L260 145 L320 140 L380 145 L380 180 L40 180 Z" className="fill-emerald-500/40" />
              <text x="55" y="55" className="fill-blue-400 text-[12px]">A fazer</text><text x="55" y="108" className="fill-amber-400 text-[12px]">Em andamento / WIP</text><text x="55" y="138" className="fill-violet-400 text-[12px]">Teste</text><text x="55" y="169" className="fill-emerald-400 text-[12px]">Pronto</text>
              <text x="40" y="201" className="fill-muted-foreground text-[11px]">Início</text><text x="345" y="201" className="fill-muted-foreground text-[11px]">Tempo →</text>
            </svg>
            <p className="text-xs text-muted-foreground"><strong className="text-violet-400">Como ler:</strong> se a faixa “Em andamento” engrossa, mais trabalho foi iniciado do que concluído. Se “Teste” engrossa, há possível gargalo de validação.</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/5 border-red-500/20">
          <CardContent className="p-6">
            <AlertTriangle className="w-8 h-8 text-red-400 mb-3" />
            <h3 className="text-xl font-bold text-foreground mb-3">Por que limitar o WIP?</h3>
            <p className="text-sm text-muted-foreground mb-4">WIP (<em>Work in Progress</em>) é o trabalho iniciado e ainda não concluído. WIP excessivo representa investimento parado, troca de contexto, risco de retrabalho e falsa sensação de progresso.</p>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-red-500/5 border border-red-500/20"><p className="font-bold text-red-400 text-sm mb-1">Sem limite</p><p className="text-xs text-muted-foreground">Cinco pessoas iniciam cinco histórias. Todas avançam parcialmente, nenhuma atende à Definição de Pronto e o valor continua retido.</p></div>
              <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20"><p className="font-bold text-emerald-400 text-sm mb-1 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Limite de 2 itens</p><p className="text-xs text-muted-foreground">O time colabora para terminar duas histórias antes de começar outras. O fluxo encurta, impedimentos ficam visíveis e o incremento chega mais cedo.</p></div>
            </div>
            <p className="text-xs text-muted-foreground mt-4"><strong className="text-orange-400">Regra prática:</strong> “pare de começar e comece a terminar”. Limitar WIP não significa deixar pessoas ociosas; significa colaborar na conclusão.</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2"><GitBranch className="w-5 h-5 text-orange-400" /> Por que os gráficos desviam do plano?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
            {desvios.map(([titulo, desc]) => <div key={titulo} className="p-4 rounded-lg bg-background/50 border border-border"><h4 className="font-bold text-orange-400 text-sm mb-2">{titulo}</h4><p className="text-xs text-muted-foreground">{desc}</p></div>)}
          </div>
          <p className="text-sm text-muted-foreground mt-5">Use os sinais para formular perguntas: “o escopo mudou?”, “há trabalho parado?”, “existe um impedimento?”, “a estimativa considerou a integração?”. A resposta orienta a adaptação; o gráfico, sozinho, não é avaliação de desempenho individual.</p>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default MetricasFluxoSection;
