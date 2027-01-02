import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { management30ToolsPart1Config } from "@/components/gerenciamento-agil/unidade-4/practicesConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4FerramentasParte1 = () => <AgileLessonLayout lesson={AGILE_LESSONS[30]}><MethodLessonContent config={management30ToolsPart1Config} /></AgileLessonLayout>;
export default Unidade4FerramentasParte1;
