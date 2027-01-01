import academyCampusAbout from '../assets/images/academy_campus_about_1798823672562.jpg';
import academyHeroBanner from '../assets/images/academy_hero_banner_1798823671604.jpg';
import academyModuleExams from '../assets/images/academy_module_exams_1798823673895.jpg';
import academyModuleGrammar from '../assets/images/module_grammar_clean_1798825486171.jpg';
import academyModuleListening from '../assets/images/academy_module_listening_1798823673503.jpg';
import academyModuleSpeaking from '../assets/images/academy_module_speaking_1798823673370.jpg';
import lessonAlphabetScene from '../assets/images/lesson_alphabet_photo_1798825455667.jpg';
import lessonBosphorusJourney from '../assets/images/lesson_bosphorus_photo_1798825456339.jpg';
import lessonCafeNumbers from '../assets/images/lesson_cafe_photo_1798825456605.jpg';
import lessonCityDirections from '../assets/images/lesson_city_photo_1798825456504.jpg';
import lessonClassroomGrammar from '../assets/images/lesson_classroom_photo_1798825459446.jpg';
import lessonGreetingsIstanbul from '../assets/images/lesson_greetings_photo_1798825458136.jpg';
import lessonLibraryLiterature from '../assets/images/lesson_library_photo_1798825458475.jpg';
import levelA1Photo from '../assets/images/level_a1_photo_1798825422188.jpg';
import levelA2Photo from '../assets/images/level_a2_photo_1798825423765.jpg';
import levelB1Photo from '../assets/images/level_b1_clean_1798825456786.jpg';
import levelB2Photo from '../assets/images/level_b2_photo_1798825424081.jpg';
import levelC1Photo from '../assets/images/level_c1_photo_1798825424780.jpg';
import storybookBosphorusBg from '../assets/images/banner_bosphorus_view_1798825425004.jpg';
import storybookSkyBg from '../assets/images/banner_campus_istanbul_1798825426828.jpg';
import yumusakGInceArt from '../assets/images/yumusak_g_ince_photo_1798825521445.jpg';
import yumusakGKalinArt from '../assets/images/yumusak_g_kalin_photo_1798825520776.jpg';
import type { LevelCode } from '../types/academy';

export const BRAND_LOGO = '/assets/emblem_transparent.png';
export const HERO_IMAGE = BRAND_LOGO;
export const ACADEMY_HERO_BANNER = academyHeroBanner;
export const ACADEMY_CAMPUS_ABOUT = academyCampusAbout;
export const ACADEMY_MODULE_GRAMMAR = academyModuleGrammar;
export const ACADEMY_MODULE_LISTENING = academyModuleListening;
export const ACADEMY_MODULE_SPEAKING = academyModuleSpeaking;
export const ACADEMY_MODULE_EXAMS = academyModuleExams;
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
  A1: levelA1Photo,
  A2: levelA2Photo,
  B1: levelB1Photo,
  B2: levelB2Photo,
  C1: levelC1Photo,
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
