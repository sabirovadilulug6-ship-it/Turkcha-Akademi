import type { WritingKeyPhrase, WritingPack } from '../../../src/types/academy.ts';

export interface ServerWritingKeyPhrase extends WritingKeyPhrase {
  /** Optional lowercase Turkish substrings/stems for flexible inflected matching */
  match?: string[];
}

export interface ServerWritingPack extends Omit<WritingPack, 'keyPhrases'> {
  keyPhrases: ServerWritingKeyPhrase[];
  modelAnswerTr: string;
  modelAnswerUz: string;
}
