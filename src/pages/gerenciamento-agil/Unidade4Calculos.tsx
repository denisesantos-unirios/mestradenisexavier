import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { calculationsConfig } from "@/components/gerenciamento-agil/unidade-4/planningConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Calculos = () => <AgileLessonLayout lesson={AGILE_LESSONS[25]}><MethodLessonContent config={calculationsConfig} /></AgileLessonLayout>;
export default Unidade4Calculos;
