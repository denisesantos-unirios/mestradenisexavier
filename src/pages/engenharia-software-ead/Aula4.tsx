import LessonNavigation from "@/components/LessonNavigation";
import PdfExportButton from "@/components/PdfExportButton";
import LessonQRCode from "@/components/LessonQRCode";
import HeroSection from "@/components/engenharia-software-ead/aula4/HeroSection";
import MetodologiasSection from "@/components/engenharia-software-ead/aula4/MetodologiasSection";
import FundamentosScrumSection from "@/components/engenharia-software-ead/aula4/FundamentosScrumSection";
import PapeisArtefatosSection from "@/components/engenharia-software-ead/aula4/PapeisArtefatosSection";
import BacklogQualidadeSection from "@/components/engenharia-software-ead/aula4/BacklogQualidadeSection";
import HistoriasUsuarioSection from "@/components/engenharia-software-ead/aula4/HistoriasUsuarioSection";
import MetricasFluxoSection from "@/components/engenharia-software-ead/aula4/MetricasFluxoSection";
import ConteudoSection from "@/components/engenharia-software-ead/aula4/ConteudoSection";

const sections = [
  { id: "metodologias", title: "Contexto" },
  { id: "fundamentos", title: "Fundamentos" },
  { id: "papeis-artefatos", title: "Papéis, Artefatos & Eventos" },
  { id: "backlog-qualidade", title: "Backlog, Ready & Done" },
  { id: "historias", title: "Histórias de Usuário" },
  { id: "metricas-fluxo", title: "Métricas & Fluxo" },
  { id: "scrum-teoria", title: "Mini-Sprint" },
];

const Aula4 = () => (
  <main className="min-h-screen relative" style={{ background: "var(--gradient-hero)" }}>
    <LessonNavigation sections={sections} title="Aula 4 - Framework Scrum na Prática" course="Engenharia de Software EAD" />
    <div className="pt-16">
      <HeroSection />
      <LessonQRCode />
      <MetodologiasSection />
      <FundamentosScrumSection />
      <PapeisArtefatosSection />
      <BacklogQualidadeSection />
      <HistoriasUsuarioSection />
      <MetricasFluxoSection />
      <ConteudoSection />
    </div>
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <p className="text-muted-foreground">Prof.ª Denise Xavier • Engenharia de Software EAD</p>
        <p className="text-xs text-muted-foreground/70 mt-3">Material-base: FONSECA, Isabella. <em>Gerenciamento Web — Unidade III: Framework Scrum</em>. PUC Minas Virtual.</p>
        <p className="text-xs text-muted-foreground/70 mt-1">Referências complementares: BARBOSA, C. <em>Sistemas de Informações Gerenciais</em>; SCHWABER, K.; SUTHERLAND, J. <em>The Scrum Guide</em> (2020).</p>
        <p className="text-xs text-muted-foreground/60 mt-2">Os exemplos e números da Clínica Vida+ são fictícios e foram criados para a atividade didática.</p>
      </div>
    </footer>
    <PdfExportButton filename="ES-EAD_Aula-4_Framework-Scrum-Pratica.pdf" />
  </main>
);

export default Aula4;
