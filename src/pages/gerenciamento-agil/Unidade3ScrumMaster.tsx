import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { scrumMasterConfig } from "@/components/gerenciamento-agil/unidade-3/rolesConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3ScrumMaster = () => <AgileLessonLayout lesson={AGILE_LESSONS[17]}><MethodLessonContent config={scrumMasterConfig} /></AgileLessonLayout>;
export default Unidade3ScrumMaster;
