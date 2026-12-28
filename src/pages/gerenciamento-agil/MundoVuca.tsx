import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MundoVucaContent from "@/components/gerenciamento-agil/introducao/MundoVucaContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";

const MundoVuca = () => <AgileLessonLayout lesson={AGILE_LESSONS[0]}><MundoVucaContent /></AgileLessonLayout>;

export default MundoVuca;
