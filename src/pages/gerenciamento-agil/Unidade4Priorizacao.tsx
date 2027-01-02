import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { prioritizationConfig } from "@/components/gerenciamento-agil/unidade-4/planningConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Priorizacao = () => <AgileLessonLayout lesson={AGILE_LESSONS[26]}><MethodLessonContent config={prioritizationConfig} /></AgileLessonLayout>;
export default Unidade4Priorizacao;
