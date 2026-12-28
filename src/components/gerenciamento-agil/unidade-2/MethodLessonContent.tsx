import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ComparisonTable, FlowSteps, InfoCard, KeyTakeaway, LessonSection, PracticeBlock } from "@/components/gerenciamento-agil/LessonUI";

export interface MethodCard { icon: LucideIcon; title: string; text: string; example: string }
export interface MethodConfig {
  fundamentalsTitle: string;
  fundamentalsDescription: string;
  fundamentals: MethodCard[];
  takeaway: ReactNode;
  elementsTitle: string;
  elementsDescription: string;
  elements: MethodCard[];
  flowTitle: string;
  flowDescription: string;
  flow: { title: string; detail: string }[];
  tableCaption: string;
  tableHeaders: string[];
  tableRows: ReactNode[][];
  practiceTitle: string;
  practiceScenario: ReactNode;
  practiceTasks: string[];
  practiceAnswer: ReactNode;
}

const MethodLessonContent = ({ config }: { config: MethodConfig }) => (
  <>
    <LessonSection id="fundamentos" kicker="Fundamentos" title={config.fundamentalsTitle} description={config.fundamentalsDescription}>
      <div className="grid md:grid-cols-3 gap-5 mb-8">{config.fundamentals.map((item) => <InfoCard key={item.title} icon={item.icon} title={item.title} example={item.example}>{item.text}</InfoCard>)}</div>
      <KeyTakeaway>{config.takeaway}</KeyTakeaway>
    </LessonSection>
    <LessonSection id="elementos" kicker="Estrutura e práticas" title={config.elementsTitle} description={config.elementsDescription}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{config.elements.map((item) => <InfoCard key={item.title} icon={item.icon} title={item.title} example={item.example}>{item.text}</InfoCard>)}</div>
    </LessonSection>
    <LessonSection id="fluxo" kicker="Aplicação" title={config.flowTitle} description={config.flowDescription}>
      <div className="mb-8"><FlowSteps steps={config.flow} /></div>
      <ComparisonTable caption={config.tableCaption} headers={config.tableHeaders} rows={config.tableRows} />
    </LessonSection>
    <LessonSection id="pratica" kicker="Consolidação" title={config.practiceTitle}>
      <PracticeBlock title={config.practiceTitle} scenario={config.practiceScenario} tasks={config.practiceTasks}>{config.practiceAnswer}</PracticeBlock>
    </LessonSection>
  </>
);
export default MethodLessonContent;
