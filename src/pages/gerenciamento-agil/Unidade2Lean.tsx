import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { leanConfig } from "@/components/gerenciamento-agil/unidade-2/leanConfig";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade2Lean = () => <AgileLessonLayout lesson={AGILE_LESSONS[15]}><MethodLessonContent config={leanConfig} /></AgileLessonLayout>;
export default Unidade2Lean;
