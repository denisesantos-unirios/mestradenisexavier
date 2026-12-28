import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import IntroducaoContent from "@/components/gerenciamento-agil/unidade-1/IntroducaoContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";
const Unidade1Introducao = () => <AgileLessonLayout lesson={AGILE_LESSONS[5]}><IntroducaoContent /></AgileLessonLayout>;
export default Unidade1Introducao;
