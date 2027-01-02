import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { estimationConfig } from "@/components/gerenciamento-agil/unidade-4/planningConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Estimativa = () => <AgileLessonLayout lesson={AGILE_LESSONS[24]}><MethodLessonContent config={estimationConfig} /></AgileLessonLayout>;
export default Unidade4Estimativa;
