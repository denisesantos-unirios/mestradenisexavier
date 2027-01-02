import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { otherArtifactsConfig } from "@/components/gerenciamento-agil/unidade-3/artifactsEventsConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3OutrosArtefatos = () => <AgileLessonLayout lesson={AGILE_LESSONS[21]}><MethodLessonContent config={otherArtifactsConfig} /></AgileLessonLayout>;
export default Unidade3OutrosArtefatos;
