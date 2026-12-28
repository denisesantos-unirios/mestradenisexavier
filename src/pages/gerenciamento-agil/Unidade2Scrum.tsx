import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { scrumConfig } from "@/components/gerenciamento-agil/unidade-2/scrumConfig";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade2Scrum = () => <AgileLessonLayout lesson={AGILE_LESSONS[13]}><MethodLessonContent config={scrumConfig} /></AgileLessonLayout>;
export default Unidade2Scrum;
