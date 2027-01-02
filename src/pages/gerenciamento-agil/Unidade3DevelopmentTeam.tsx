import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { developmentTeamConfig } from "@/components/gerenciamento-agil/unidade-3/rolesConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3DevelopmentTeam = () => <AgileLessonLayout lesson={AGILE_LESSONS[19]}><MethodLessonContent config={developmentTeamConfig} /></AgileLessonLayout>;
export default Unidade3DevelopmentTeam;
