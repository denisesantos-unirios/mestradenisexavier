import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, Compass, Target } from "lucide-react";
import LessonNavigation from "@/components/LessonNavigation";
import LessonQRCode from "@/components/LessonQRCode";
import PdfExportButton from "@/components/PdfExportButton";
import { AGILE_COURSE_TITLE, AGILE_LESSONS, type AgileLesson } from "@/data/gerenciamento-agil";

interface AgileLessonLayoutProps {
  lesson: AgileLesson;
  children: ReactNode;
}

const AgileLessonLayout = ({ lesson, children }: AgileLessonLayoutProps) => {
  const lessonIndex = AGILE_LESSONS.findIndex((item) => item.path === lesson.path);
  const previous = AGILE_LESSONS[lessonIndex - 1];
  const next = AGILE_LESSONS[lessonIndex + 1];
  const firstContentSection = lesson.sections[1]?.id ?? "pratica";
  const unitNames = { "unidade-1": "Unidade 1", "unidade-2": "Unidade 2", "unidade-3": "Unidade 3", "unidade-4": "Unidade 4" } as const;
  const unitName = lesson.unit ? unitNames[lesson.unit] : "Introdução";
  const lessonLabel = lesson.number > 0 ? `${unitName} ${lesson.number}` : `${unitName} • Orientações de Estudo`;
  const materialReference = lesson.unit === "unidade-1"
    ? "FONSECA, Isabella. Unidade I — Introdução ao gerenciamento de projetos ágeis. PUC Minas Virtual"
    : lesson.unit === "unidade-2"
      ? "FONSECA, Isabella. Métodos e frameworks ágeis — síntese com referências do Scrum Guide, Manifesto Ágil, XP, Lean e Kanban. PUC Minas Virtual"
      : lesson.unit === "unidade-3"
        ? "FONSECA, Isabella. Unidade III — Framework Scrum. PUC Minas Virtual"
        : lesson.unit === "unidade-4" && lesson.number <= 5
          ? "FONSECA, Isabella; ALVES, Fernanda; ALVES, Márcia. Ideal Day e Priorização — Métodos Ágeis no Planejamento; FONSECA, Isabella. Unidade III — Framework Scrum. PUC Minas Virtual"
          : lesson.unit === "unidade-4" && lesson.number >= 8
            ? "FONSECA, Isabella. Unidade V — As Pessoas e a Organização Ágil — Gestão 3.0. PUC Minas Virtual; APPELO, Jurgen. Management 3.0 Workout"
            : lesson.unit === "unidade-4"
              ? "FONSECA, Isabella. Unidade V — As Pessoas e a Organização Ágil — Gestão 3.0. PUC Minas Virtual"
              : "FONSECA, Isabella. Unidade VII — Agile fora da TI. PUC Minas Virtual";

  return (
    <main className="min-h-screen relative" style={{ background: "var(--gradient-hero)" }}>
      <LessonNavigation
        sections={lesson.sections}
        title={lesson.menuTitle}
        course={AGILE_COURSE_TITLE}
      />
      <div className="pt-16">
        <section id="hero" className="min-h-[78vh] flex items-center justify-center relative overflow-hidden px-6 py-20">
          <div className="absolute top-20 left-[8%] w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-10 right-[8%] w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-7">
                <Compass className="w-4 h-4" />
                {AGILE_COURSE_TITLE} • {lessonLabel}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                {lesson.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                {lesson.subtitle}
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.2 }} className="glass-card p-6 md:p-8 mt-10">
              <h2 className="flex items-center justify-center gap-2 text-lg font-bold text-foreground mb-5">
                <Target className="w-5 h-5 text-primary" /> Ao final desta aula, você deverá ser capaz de:
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {lesson.objectives.map((objective, index) => (
                  <div key={objective} className="flex gap-3 p-4 rounded-xl bg-secondary/60 border border-border/60">
                    <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">{index + 1}</span>
                    <p className="text-sm text-muted-foreground leading-relaxed">{objective}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <a href={`#${firstContentSection}`} className="mt-8 inline-flex flex-col items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors w-full">
              Explorar a aula <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </div>
        </section>

        <LessonQRCode />
        {children}

        <nav aria-label="Navegação entre as aulas de Gerenciamento Ágil" className="max-w-6xl mx-auto px-6 pb-16 grid sm:grid-cols-2 gap-4" data-pdf-ignore>
          {previous ? (
            <Link to={previous.path} className="glass-card p-5 flex items-center gap-3 hover:border-primary/50 transition-colors">
              <ArrowLeft className="w-5 h-5 text-primary shrink-0" />
              <span><span className="block text-xs text-muted-foreground">Aula anterior</span><strong className="text-sm text-foreground">{previous.title}</strong></span>
            </Link>
          ) : <span className="hidden sm:block" />}
          {next && (
            <Link to={next.path} className="glass-card p-5 flex items-center justify-end gap-3 text-right hover:border-primary/50 transition-colors sm:col-start-2">
              <span><span className="block text-xs text-muted-foreground">Próxima aula</span><strong className="text-sm text-foreground">{next.title}</strong></span>
              <ArrowRight className="w-5 h-5 text-primary shrink-0" />
            </Link>
          )}
        </nav>
      </div>
      <footer className="py-10 border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-muted-foreground">Prof.ª Denise Xavier • {AGILE_COURSE_TITLE}</p>
          <p className="text-xs text-muted-foreground mt-3">Material-base: <em>{materialReference}</em>.</p>
          <p className="text-xs text-muted-foreground/70 mt-2">Os cenários organizacionais e números identificados como didáticos são fictícios e foram criados para apoiar a aprendizagem.</p>
        </div>
      </footer>
      <PdfExportButton filename={`Gerenciamento-Agil_${lesson.unit ?? "introducao"}-${lesson.number || "orientacoes"}_${lesson.slug}.pdf`} />
    </main>
  );
};

export default AgileLessonLayout;
