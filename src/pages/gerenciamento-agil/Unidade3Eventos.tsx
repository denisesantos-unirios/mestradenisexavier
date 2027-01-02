import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MethodLessonContent from "@/components/gerenciamento-agil/unidade-2/MethodLessonContent";
import { eventsConfig } from "@/components/gerenciamento-agil/unidade-3/artifactsEventsConfigs";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade3Eventos = () => <AgileLessonLayout lesson={AGILE_LESSONS[22]}><MethodLessonContent config={eventsConfig} /></AgileLessonLayout>;
export default Unidade3Eventos;
