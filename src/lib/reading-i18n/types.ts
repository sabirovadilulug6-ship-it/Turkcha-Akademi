export interface ReadingTaskTranslation {
  titleUz: string;
  translationUz: string;
  keyWords: string[];
  questions: Array<{ promptUz: string; options: string[] }>;
}
