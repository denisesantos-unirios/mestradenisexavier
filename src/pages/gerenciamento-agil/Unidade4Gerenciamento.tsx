import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { scrumManagementConfig } from "@/components/gerenciamento-agil/unidade-4/planningConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Gerenciamento = () => <AgileLessonLayout lesson={AGILE_LESSONS[23]}><MethodLessonContent config={scrumManagementConfig} /></AgileLessonLayout>;
export default Unidade4Gerenciamento;
