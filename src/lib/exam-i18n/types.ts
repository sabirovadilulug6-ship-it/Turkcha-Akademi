export interface ExamTemplates {
  topicLabel: (num: number, title: string) => string;
  passageLabel: (num: number, titleLocal: string, titleTr: string) => string;
  gClozePrompt: (hint: string) => string;
  l1Prompt: (wordTr: string) => string;
  l2Prompt: (hint: string) => string;
  l2FallbackPrompt: (meaning: string) => string;
  yOddPrompt: string;
  yEvenPrompt: string;
  explDinleme: (answer: string) => string;
  explOkuma: (titleTr: string, answer: string) => string;
  explCorrectTr: (sentenceTr: string) => string;
  explExample: string;
  explFullSentence: string;
}

export interface ExamLangPack {
  templates: ExamTemplates;
  /** 50 grammar cloze Uzbek hints keyed by exam question ID (e.g. a1-ex-g-1-3) */
  gCloze: Record<string, string>;
  /** 50 vocab example Uzbek hints keyed by exam question ID (e.g. a1-ex-l-1-2) */
  l2Hints: Record<string, string>;
  /** 25 Yazma odd Uzbek contexts keyed by exam question ID (e.g. a1-ex-y-1) */
  yOdd: Record<string, string>;
  /** 94 normalized Uzbek sentences used as options in Yazma even questions */
  yEven: Record<string, string>;
  /** 196 normalized Uzbek vocab meanings used as options in Lug'at 4a questions */
  l1Meanings: Record<string, string>;
}
