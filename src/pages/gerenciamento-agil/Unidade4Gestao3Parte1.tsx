import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { management30Part1Config } from "@/components/gerenciamento-agil/unidade-4/peopleConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade4Gestao3Parte1 = () => <AgileLessonLayout lesson={AGILE_LESSONS[28]}><MethodLessonContent config={management30Part1Config} /></AgileLessonLayout>;
export default Unidade4Gestao3Parte1;
