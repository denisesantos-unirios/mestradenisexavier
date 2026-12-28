import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import EvolucaoAgilContent from "@/components/gerenciamento-agil/introducao/EvolucaoAgilContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";

const EvolucaoAgil = () => <AgileLessonLayout lesson={AGILE_LESSONS[3]}><EvolucaoAgilContent /></AgileLessonLayout>;

export default EvolucaoAgil;
