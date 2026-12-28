import lessonAlphabetScene from '../assets/images/lesson_alphabet_scene_1798365301513.jpg';
import lessonBosphorusJourney from '../assets/images/lesson_bosphorus_journey_1798446793999.jpg';
import lessonCafeNumbers from '../assets/images/lesson_cafe_numbers_1798446793166.jpg';
import lessonCityDirections from '../assets/images/lesson_city_directions_1798446793661.jpg';
import lessonClassroomGrammar from '../assets/images/lesson_classroom_grammar_1798446793872.jpg';
import lessonGreetingsIstanbul from '../assets/images/lesson_greetings_istanbul_1798446792737.jpg';
import lessonLibraryLiterature from '../assets/images/lesson_library_literature_1798446793913.jpg';
import storybookBosphorusBg from '../assets/images/storybook_bosphorus_card_1798272966995.jpg';
import storybookSkyBg from '../assets/images/storybook_sky_bg_1798272965407.jpg';
import yumusakGInceArt from '../assets/images/yumusak_g_ince_art_1798365302354.jpg';
import yumusakGKalinArt from '../assets/images/yumusak_g_kalin_art_1798365301926.jpg';
import type { LevelCode } from '../types/academy';

export const BRAND_LOGO = '/assets/emblem_transparent.png';
export const HERO_IMAGE = BRAND_LOGO;
export const STORYBOOK_SKY_BG = storybookSkyBg;
export const STORYBOOK_BOSPHORUS_BG = storybookBosphorusBg;
export const LESSON_ALPHABET_SCENE = lessonAlphabetScene;
export const YUMUSAK_G_KALIN_ART = yumusakGKalinArt;
export const YUMUSAK_G_INCE_ART = yumusakGInceArt;
export const LESSON_GREETINGS_ART = lessonGreetingsIstanbul;
export const LESSON_CAFE_NUMBERS_ART = lessonCafeNumbers;
export const LESSON_CITY_DIRECTIONS_ART = lessonCityDirections;
export const LESSON_CLASSROOM_GRAMMAR_ART = lessonClassroomGrammar;
export const LESSON_BOSPHORUS_JOURNEY_ART = lessonBosphorusJourney;
export const LESSON_LIBRARY_LITERATURE_ART = lessonLibraryLiterature;

export const LEVEL_IMAGES: Record<LevelCode, string> = {
  A1: '/assets/aistudio/8790f71c-d5d7-4da0-9b79-fa331ee95701_0b2adc69.png',
  A2: '/assets/aistudio/655a1b12-c98e-4103-b767-5ccbd29c2002_e5b9cffb.png',
  B1: '/assets/aistudio/b7a0712b-882c-4006-853d-857bf7b00c87_35cd4266.png',
  B2: '/assets/aistudio/caedf8cc-a355-4a72-8765-ddf732ef6b47_9d5b0705.png',
  C1: '/assets/aistudio/52481acd-2ae0-425c-a27a-70015982f0b8_0614b4ad.png',
};

const LESSON_ARTWORK_MAP: Record<string, string> = {
  // A1
  'a1-01': lessonAlphabetScene,
  'a1-02': lessonClassroomGrammar,
  'a1-03': lessonGreetingsIstanbul,
  'a1-04': lessonCafeNumbers,
  'a1-05': lessonGreetingsIstanbul,
  'a1-06': lessonClassroomGrammar,
  'a1-07': lessonCityDirections,
  'a1-08': lessonCityDirections,
  'a1-09': lessonBosphorusJourney,
  'a1-10': lessonCafeNumbers,
  // A2
  'a2-01': lessonBosphorusJourney,
  'a2-02': lessonCityDirections,
  'a2-03': lessonCafeNumbers,
  'a2-04': lessonGreetingsIstanbul,
  'a2-05': lessonClassroomGrammar,
  'a2-06': lessonGreetingsIstanbul,
  'a2-07': lessonCafeNumbers,
  'a2-08': lessonClassroomGrammar,
  'a2-09': lessonBosphorusJourney,
  'a2-10': lessonCityDirections,
  // B1
  'b1-01': lessonClassroomGrammar,
  'b1-02': lessonBosphorusJourney,
  'b1-03': lessonCityDirections,
  'b1-04': lessonLibraryLiterature,
  'b1-05': lessonClassroomGrammar,
  'b1-06': lessonGreetingsIstanbul,
  'b1-07': lessonCafeNumbers,
  'b1-08': lessonCityDirections,
  'b1-09': lessonBosphorusJourney,
  'b1-10': lessonGreetingsIstanbul,
  // B2
  'b2-01': lessonLibraryLiterature,
  'b2-02': lessonClassroomGrammar,
  'b2-03': lessonGreetingsIstanbul,
  'b2-04': lessonBosphorusJourney,
  'b2-05': lessonLibraryLiterature,
  'b2-06': lessonBosphorusJourney,
  'b2-07': lessonCafeNumbers,
  'b2-08': lessonGreetingsIstanbul,
  'b2-09': lessonCityDirections,
  'b2-10': lessonLibraryLiterature,
  // C1
  'c1-01': lessonGreetingsIstanbul,
  'c1-02': lessonLibraryLiterature,
  'c1-03': lessonClassroomGrammar,
  'c1-04': lessonLibraryLiterature,
  'c1-05': lessonCityDirections,
  'c1-06': lessonBosphorusJourney,
  'c1-07': lessonAlphabetScene,
  'c1-08': lessonCafeNumbers,
  'c1-09': lessonLibraryLiterature,
  'c1-10': lessonBosphorusJourney,
};

export function getLessonArtwork(lessonId: string, levelCode: LevelCode): string {
  return LESSON_ARTWORK_MAP[lessonId] || LEVEL_IMAGES[levelCode];
}
