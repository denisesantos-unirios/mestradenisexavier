import AgileLessonLayout from "@/components/gerenciamento-agil/AgileLessonLayout";
import BusinessAgilityContent from "@/components/gerenciamento-agil/introducao/BusinessAgilityContent";
import { AGILE_LESSONS } from "@/data/gerenciamento-agil";

const BusinessAgility = () => <AgileLessonLayout lesson={AGILE_LESSONS[4]}><BusinessAgilityContent /></AgileLessonLayout>;

export default BusinessAgility;
