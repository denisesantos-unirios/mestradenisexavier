import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import MindsetAgilContent from "@/components/gerenciamento-agil/introducao/MindsetAgilContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";

const MindsetAgil = () => <AgileLessonLayout lesson={AGILE_LESSONS[2]}><MindsetAgilContent /></AgileLessonLayout>;

export default MindsetAgil;
