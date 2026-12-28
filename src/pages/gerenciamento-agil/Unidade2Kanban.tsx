import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { kanbanConfig } from "@/components/gerenciamento-agil/unidade-2/kanbanConfig";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade2Kanban = () => <AgileLessonLayout lesson={AGILE_LESSONS[16]}><MethodLessonContent config={kanbanConfig} /></AgileLessonLayout>;
export default Unidade2Kanban;
