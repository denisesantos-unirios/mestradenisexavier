import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import SerAgilContent from "@/components/gerenciamento-agil/introducao/SerAgilContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";

const SerAgil = () => <AgileLessonLayout lesson={AGILE_LESSONS[1]}><SerAgilContent /></AgileLessonLayout>;

export default SerAgil;
