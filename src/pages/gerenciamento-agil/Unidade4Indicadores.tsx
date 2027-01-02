import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { indicatorsConfig } from "@/components/gerenciamento-agil/unidade-4/planningConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Indicadores = () => <AgileLessonLayout lesson={AGILE_LESSONS[27]}><MethodLessonContent config={indicatorsConfig} /></AgileLessonLayout>;
export default Unidade4Indicadores;
