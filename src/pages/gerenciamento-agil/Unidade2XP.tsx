import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { xpConfig } from "@/components/gerenciamento-agil/unidade-2/xpConfig";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade2XP = () => <AgileLessonLayout lesson={AGILE_LESSONS[14]}><MethodLessonContent config={xpConfig} /></AgileLessonLayout>;
export default Unidade2XP;
