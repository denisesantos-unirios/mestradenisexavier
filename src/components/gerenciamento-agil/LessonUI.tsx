import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lightbulb, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const LessonSection = ({ id, kicker, title, description, children }: { id: string; kicker: string; title: string; description?: ReactNode; children: ReactNode }) => (
  <section id={id} className="py-16 px-6 scroll-mt-20">
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-9 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">{kicker}</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{title}</h2>
        {description && <div className="text-muted-foreground max-w-4xl mx-auto leading-relaxed">{description}</div>}
      </motion.div>
      {children}
    </div>
  </section>
);

export const InfoCard = ({ icon: Icon, title, children, example }: { icon: LucideIcon; title: string; children: ReactNode; example?: ReactNode }) => (
  <Card className="h-full bg-card/70 border-border/70">
    <CardContent className="p-6">
      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-primary" /></div>
      <h3 className="text-lg font-bold text-foreground mb-3">{title}</h3>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
      {example && <div className="mt-4 pt-4 border-t border-border/70 text-sm text-muted-foreground"><strong className="text-accent">Exemplo: </strong>{example}</div>}
    </CardContent>
  </Card>
);

export const ComparisonTable = ({ headers, rows, caption }: { headers: string[]; rows: ReactNode[][]; caption?: string }) => (
  <div className="overflow-x-auto rounded-xl border border-border bg-card/70">
    <table className="w-full text-sm border-collapse">
      {caption && <caption className="text-left p-4 font-semibold text-foreground border-b border-border">{caption}</caption>}
      <thead><tr className="bg-secondary/70">{headers.map((header) => <th key={header} scope="col" className="text-left p-4 font-bold text-foreground border-b border-border">{header}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index} className="align-top border-b border-border/60 last:border-0">{row.map((cell, cellIndex) => <td key={cellIndex} className="p-4 text-muted-foreground leading-relaxed">{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export const KeyTakeaway = ({ title = "Ideia-chave", children }: { title?: string; children: ReactNode }) => (
  <Card className="bg-accent/5 border-accent/25">
    <CardContent className="p-6 flex gap-4 items-start">
      <Lightbulb className="w-6 h-6 text-accent shrink-0 mt-0.5" />
      <div><h3 className="font-bold text-foreground mb-2">{title}</h3><div className="text-sm text-muted-foreground leading-relaxed">{children}</div></div>
    </CardContent>
  </Card>
);

export const FlowSteps = ({ steps }: { steps: { title: string; detail?: string }[] }) => (
  <div className="flex flex-col lg:flex-row items-stretch justify-center gap-3">
    {steps.map((step, index) => (
      <div key={step.title} className="contents">
        <div className="flex-1 rounded-xl border border-primary/25 bg-primary/5 p-4 text-center">
          <span className="block text-xs font-bold text-primary mb-1">ETAPA {index + 1}</span>
          <strong className="block text-sm text-foreground">{step.title}</strong>
          {step.detail && <span className="block text-xs text-muted-foreground mt-2">{step.detail}</span>}
        </div>
        {index < steps.length - 1 && <ArrowRight className="w-5 h-5 text-primary self-center rotate-90 lg:rotate-0 shrink-0" />}
      </div>
    ))}
  </div>
);

export const PracticeBlock = ({ title, scenario, tasks, children }: { title: string; scenario: ReactNode; tasks: string[]; children: ReactNode }) => (
  <Card className="border-primary/30 bg-primary/5">
    <CardContent className="p-6 md:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Atividade aplicada</p>
      <h3 className="text-2xl font-bold text-foreground mb-4">{title}</h3>
      <div className="text-muted-foreground leading-relaxed mb-5">{scenario}</div>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted-foreground mb-6">{tasks.map((task) => <li key={task}>{task}</li>)}</ol>
      <Accordion type="single" collapsible className="rounded-xl border border-border bg-background/70 px-5">
        <AccordionItem value="gabarito" className="border-0">
          <AccordionTrigger className="text-foreground">Ver encaminhamento e gabarito comentado</AccordionTrigger>
          <AccordionContent className="text-muted-foreground leading-relaxed">{children}</AccordionContent>
        </AccordionItem>
      </Accordion>
    </CardContent>
  </Card>
);
