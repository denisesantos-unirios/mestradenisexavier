import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { productOwnerConfig } from "@/components/gerenciamento-agil/unidade-3/rolesConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3ProductOwner = () => <AgileLessonLayout lesson={AGILE_LESSONS[18]}><MethodLessonContent config={productOwnerConfig} /></AgileLessonLayout>;
export default Unidade3ProductOwner;
