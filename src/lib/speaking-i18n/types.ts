export interface SpeakingTaskTranslation {
  titleUz: string;
  scenarioUz: string;
  phrases: Array<{ uz: string; tipUz: string }>;
  roleplaySpeaker?: string;
  roleplayPromptUz: string;
  suggestedReplies: string[];
}
