import type { DialogueLine, ListeningQuestion } from '../../../src/types/academy.ts';

export interface ListeningPack {
  dialogue: DialogueLine[];
  listeningScriptTr: string;
  listeningTranslationUz: string;
  listeningQuestion: ListeningQuestion;
}
