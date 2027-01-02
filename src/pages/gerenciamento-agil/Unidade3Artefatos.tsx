import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { artifactsConfig } from "@/components/gerenciamento-agil/unidade-3/artifactsEventsConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3Artefatos = () => <AgileLessonLayout lesson={AGILE_LESSONS[20]}><MethodLessonContent config={artifactsConfig} /></AgileLessonLayout>;
export default Unidade3Artefatos;
