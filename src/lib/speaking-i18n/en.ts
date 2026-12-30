import type { SpeakingTaskTranslation } from './types';

export const SPEAKING_EN: Record<string, SpeakingTaskTranslation> = {
  'a1-03': {
    titleUz: 'Describe a profession and personality',
    scenarioUz: 'Talk about your neighbor or friend using simple sentences.',
    phrases: [
      { uz: 'My neighbor Mr. Murat is a very cheerful teacher.', tipUz: 'Round your lips clearly for the “ü” sound in “güler yüzlü”.' },
      { uz: 'My closest friend is a doctor at a hospital.', tipUz: 'Pronounce the “h” in “hastanede” lightly.' },
      { uz: 'He is a very hardworking and helpful person.', tipUz: 'Say the “ı” in “çalışkan” further back with a firm tongue.' },
    ],
    roleplaySpeaker: 'Ayşe',
    roleplayPromptUz: 'What does your neighbor or best friend do for a living?',
    suggestedReplies: [
      'My friend is an engineer; he is a very hardworking person.',
      'My neighbor is a Turkish teacher at a school.',
    ],
  },
  'a1-04': {
    titleUz: 'Tell the time and daily routine',
    scenarioUz: 'Say when you wake up and when your work or classes start at a natural pace.',
    phrases: [
      { uz: 'I wake up at seven o’clock every day.', tipUz: 'Slightly lengthen the double “a” in “saat”.' },
      { uz: 'Our lessons start at half past nine.', tipUz: 'Pronounce “ç” and “t” distinctly in “buçukta”.' },
      { uz: 'In the evening at six I return home and rest.', tipUz: 'In “dinleniyorum”, stress falls just before the “-yor” suffix.' },
    ],
    roleplaySpeaker: 'Burak',
    roleplayPromptUz: 'What time do you wake up, and when does your work or class start?',
    suggestedReplies: [
      'I wake up at seven, and my class starts at nine.',
      'I wake up early and go to school at eight.',
    ],
  },
  'a1-05': {
    titleUz: 'Talk about your family',
    scenarioUz: 'Introduce your family members warmly using possessive suffixes.',
    phrases: [
      { uz: 'My family has four people and we are very happy.', tipUz: 'Keep the “ş” in “kişilik” soft and crisp.' },
      { uz: 'My mother is a doctor, and my father is an engineer at a factory.', tipUz: 'Link “ü” and “e” smoothly in “mühendis”.' },
      { uz: 'In the evenings we eat dinner together as a family.', tipUz: 'Pronounce “yiyoruz” smoothly like “yiyo-ruz”.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'How many people are in your family? Do you have any siblings?',
    suggestedReplies: [
      'There are four people in my family. I have one younger sibling.',
      'We are a family of five; I have two older sisters.',
    ],
  },
  'a1-06': {
    titleUz: 'Your favorite activities',
    scenarioUz: 'Say what you like and dislike doing in your free time.',
    phrases: [
      { uz: 'In my free time I really love walking in the park.', tipUz: 'Say “yürümeyi” smoothly in one breath.' },
      { uz: 'I like listening to music, but I don’t like loud noise.', tipUz: 'In “sevmiyorum”, stress the negative syllable “sev”.' },
      { uz: 'On the weekend I read books with my friends.', tipUz: 'Say “okuyoruz” at a natural pace without stretching it.' },
    ],
    roleplaySpeaker: 'Can',
    roleplayPromptUz: 'What do you like to do in your free time?',
    suggestedReplies: [
      'I really love reading books and walking in the park.',
      'I enjoy playing sports and listening to music with friends.',
    ],
  },
  'a1-07': {
    titleUz: 'Describe your neighborhood',
    scenarioUz: 'Explain to a friend which places are around your home.',
    phrases: [
      { uz: 'There is a small, clean bakery next to our house.', tipUz: 'Pronounce both “ı” vowels in “fırın” with the same back quality.' },
      { uz: 'There is a big park right across from the supermarket.', tipUz: 'Clearly separate the “ş” and “s” sounds in “karşısında”.' },
      { uz: 'Our neighborhood is very quiet and safe.', tipUz: 'Keep the “ü” in “güvenli” soft.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Is there a supermarket or a park near your house?',
    suggestedReplies: [
      'Yes, there is a market next to our house and a park across from it.',
      'In our neighborhood there is a pharmacy, a bakery, and a nice café.',
    ],
  },
  'a1-08': {
    titleUz: 'Give directions to a tourist',
    scenarioUz: 'A tourist asked how to get to the bus stop or museum. Give clear, polite directions.',
    phrases: [
      { uz: 'Go straight from here and turn right at the second street.', tipUz: 'The “ğ” in “sağa” is silent and lengthens the “a”.' },
      { uz: 'Walk for about five minutes; the station is on your left.', tipUz: 'Say “solunuzda” smoothly and calmly.' },
      { uz: 'Excuse me, how can I get to the metro?', tipUz: 'In “gidebilirim”, the stress is heard just before “-li-”.' },
    ],
    roleplaySpeaker: 'Mehmet (Tourist)',
    roleplayPromptUz: 'Excuse me, where is the nearest bus stop?',
    suggestedReplies: [
      'Go straight and turn left at the pharmacy. The stop is right ahead.',
      'Very close! Walk three minutes and it’s right on your right.',
    ],
  },
  'a1-09': {
    titleUz: 'Talk about the weather and seasons',
    scenarioUz: 'Chat about today’s weather and your favorite season.',
    phrases: [
      { uz: 'Today the weather is very sunny and mild.', tipUz: 'Pronounce “ılık” cleanly with light back “ı”.' },
      { uz: 'My favorite season is spring; everything turns green.', tipUz: 'Make the “h” in “ilkbahar” clearly audible.' },
      { uz: 'It is cold in winter, but the snowfall is very pretty.', tipUz: 'In “yağışı”, the “ğ” softly lengthens the preceding vowel.' },
    ],
    roleplaySpeaker: 'Elif',
    roleplayPromptUz: 'What is your favorite season, and how is the weather today?',
    suggestedReplies: [
      'My favorite season is spring. Today the weather is very nice.',
      'I love summer because I enjoy sunny, warm weather.',
    ],
  },
  'a1-10': {
    titleUz: 'Shop at the market',
    scenarioUz: 'Ask the vendor for vegetables and fruit and find out the price.',
    phrases: [
      { uz: 'Two kilos of fresh tomatoes and one kilo of apples, please.', tipUz: 'Always say “lütfen” with a polite, friendly tone.' },
      { uz: 'Excuse me, how much is this cheese?', tipUz: 'Let your voice gently drop at the end of “ne kadar?”.' },
      { uz: 'How many liras is everything in total?', tipUz: 'Give “toplam” a clear stress.' },
    ],
    roleplaySpeaker: 'Ali (Vendor)',
    roleplayPromptUz: 'Welcome! The vegetables are very fresh today. What would you like?',
    suggestedReplies: [
      'Could I get one kilo of tomatoes and half a kilo of cheese?',
      'I’d like two loaves of bread and fresh apples. How much is it?',
    ],
  },
  'a2-01': {
    titleUz: 'Tell a friend about a trip',
    scenarioUz: 'Share impressions of your last trip using past-tense verbs.',
    phrases: [
      { uz: 'Last week I went to a historic city with my family.', tipUz: 'Pronounce the double “t” clearly in “gittik”.' },
      { uz: 'We walked around the old bazaar and ate delicious food.', tipUz: 'Keep the “ı” vowels in “çarşıyı” consistently back and firm.' },
      { uz: 'I really liked this trip; it was wonderful.', tipUz: 'The “ğ” in “beğendim” lengthens the preceding “e”.' },
    ],
    roleplaySpeaker: 'Murat',
    roleplayPromptUz: 'Where did you go last weekend, and how was it?',
    suggestedReplies: [
      'I went to Bursa. I visited historic places and really liked it.',
      'I went on a picnic with friends; the weather was wonderful.',
    ],
  },
  'a2-02': {
    titleUz: 'Talk about your future plans',
    scenarioUz: 'State next year’s plans confidently using the future tense (-acak/-ecek).',
    phrases: [
      { uz: 'Next year I will improve my Turkish much more.', tipUz: 'In natural speech, “geliştireceğim” flows smoothly like “geliştireceim”.' },
      { uz: 'I will exercise regularly three days a week.', tipUz: 'Keep the “ğ” soft in “yapacağım” for a smooth flow.' },
      { uz: 'I want to visit a new country during summer vacation.', tipUz: 'Pronounce the “ü” in “ülke” softly.' },
    ],
    roleplaySpeaker: 'Leyla',
    roleplayPromptUz: 'What will be your biggest goal in the new year?',
    suggestedReplies: [
      'I will speak Turkish fluently and read new books.',
      'I will exercise more regularly and take care of my health.',
    ],
  },
  'a2-03': {
    titleUz: 'Order at a café',
    scenarioUz: 'Place a polite order with the waiter at a cozy Istanbul café.',
    phrases: [
      { uz: 'Hello, may I see the menu, please?', tipUz: 'Say “görebilir miyim” smoothly in a single breath.' },
      { uz: 'Could I have a medium-sweet Turkish coffee?', tipUz: 'Stress falls on the final syllable of “şekerli”.' },
      { uz: 'Thank you, can I pay the bill by card?', tipUz: 'Pronounce “ödeyebilir” unhurriedly with clear syllables.' },
    ],
    roleplaySpeaker: 'Kerem (Waiter)',
    roleplayPromptUz: 'Welcome! What would you like to drink?',
    suggestedReplies: [
      'Could I have a glass of tea and a slice of cake, please?',
      'I would like a medium-sweet Turkish coffee and a bottle of water.',
    ],
  },
  'a2-04': {
    titleUz: 'Invite someone to a birthday party',
    scenarioUz: 'Call your friend and invite them to a surprise birthday party.',
    phrases: [
      { uz: 'We are throwing a surprise party for Elif on Saturday evening.', tipUz: 'Pronounce “sürpriz” cleanly as “sür-priz”.' },
      { uz: 'If you can join too, we will all be very happy.', tipUz: 'In “katılabilirsen”, stress falls just before “-li-”.' },
      { uz: 'We are meeting at our house at seven—don’t forget!', tipUz: 'Say “sakın unutma!” with a warm, cheerful tone.' },
    ],
    roleplaySpeaker: 'Ece',
    roleplayPromptUz: 'What time does the party start on Saturday evening, and what should I bring?',
    suggestedReplies: [
      'It starts at seven. You don’t need to bring anything—just coming is enough!',
      'We’re meeting at seven in the evening; you could bring a small flower.',
    ],
  },
  'a2-05': {
    titleUz: 'Make comparisons aloud',
    scenarioUz: 'Compare city transport or lifestyles using “daha / en”.',
    phrases: [
      { uz: 'For short distances, a bicycle is healthier than a car.', tipUz: 'The “ğ” in “sağlıklı” lengthens “a”; keep “ı” firm.' },
      { uz: 'The metro is the fastest means of transport during rush hour.', tipUz: 'Place clear emphasis on “en” in “en hızlı”.' },
      { uz: 'On rainy days the bus is more comfortable.', tipUz: 'Pronounce “yağmurlu” softly as “yaa-mur-lu”.' },
    ],
    roleplaySpeaker: 'Okan',
    roleplayPromptUz: 'Do you think a bike or a car is better in the city?',
    suggestedReplies: [
      'I think a bicycle is healthier and more economical.',
      'A car is more comfortable for long trips, but a bike is best for short ones.',
    ],
  },
  'a2-06': {
    titleUz: 'Give eco-friendly advice',
    scenarioUz: 'Make a call to protect nature using the necessity suffix “-malı/-meli”.',
    phrases: [
      { uz: 'We should keep our environment clean and not litter.', tipUz: 'In “atmamalıyız”, negative stress falls on “at”.' },
      { uz: 'We must save water and electricity at home.', tipUz: 'Pronounce the double “r” clearly in “tasarrufu”.' },
      { uz: 'We should plant saplings together in the park this weekend.', tipUz: 'Say “dikmeliyiz” with an encouraging, lively tone.' },
    ],
    roleplaySpeaker: 'Merve',
    roleplayPromptUz: 'What should we do in daily life to protect nature?',
    suggestedReplies: [
      'We should pay attention to recycling and not waste water.',
      'We should use less plastic and plant trees.',
    ],
  },
  'a2-07': {
    titleUz: 'Ask for advice at a pharmacy',
    scenarioUz: 'Explain how you feel to a doctor or pharmacist in simple sentences.',
    phrases: [
      { uz: 'My head and throat have been hurting for two days.', tipUz: 'In “boğazım” and “ağrıyor”, “ğ” lengthens the preceding vowel.' },
      { uz: 'Should I take this medicine before or after meals?', tipUz: 'Balance your question stress equally on “önce mi” and “sonra mı”.' },
      { uz: 'Thank you very much for your help, have a nice day.', tipUz: 'Say “teşekkür ederim” smoothly and calmly.' },
    ],
    roleplaySpeaker: 'Selçuk (Pharmacist)',
    roleplayPromptUz: 'Get well soon! What is bothering you, and do you have a fever?',
    suggestedReplies: [
      'My throat hurts and I have a mild cough, but no fever.',
      'I have a headache—could you recommend a suitable medicine?',
    ],
  },
  'a2-08': {
    titleUz: 'Describe your morning habits',
    scenarioUz: 'Talk about your usual morning routine using the aorist tense (-r/-ar/-er).',
    phrases: [
      { uz: 'I usually wake up at six and drink water.', tipUz: 'The double “l” in “genellikle” should be clearly heard.' },
      { uz: 'I exercise for ten minutes before breakfast.', tipUz: 'Pronounce “kahvaltıdan” cleanly as “kah-val-tı-dan”.' },
      { uz: 'Thanks to regular sleep, I stay energized all day.', tipUz: 'In “sayesinde”, stress comes just before “-sin-”.' },
    ],
    roleplaySpeaker: 'Sinem',
    roleplayPromptUz: 'What is your morning routine like? What time do you usually get up?',
    suggestedReplies: [
      'I wake up at six, walk a little, and read a book.',
      'I get up at seven, have breakfast, and go straight to work.',
    ],
  },
  'a2-09': {
    titleUz: 'Book a hotel room',
    scenarioUz: 'Talk with the receptionist about room type and breakfast.',
    phrases: [
      { uz: 'I would like to book a three-night stay for two people.', tipUz: 'Stress falls on the last syllable of “rezervasyon”.' },
      { uz: 'Is breakfast included in the price, and what time does it start?', tipUz: 'Pronounce the “h” softly in “dahil mi”.' },
      { uz: 'May I request a quiet room with a sea view?', tipUz: 'Keep the “ı” vowel firm in “manzaralı”.' },
    ],
    roleplaySpeaker: 'Hakan (Receptionist)',
    roleplayPromptUz: 'Welcome! How many nights will you be staying?',
    suggestedReplies: [
      'We’ll stay three nights. Is breakfast included?',
      'I’d like a quiet room for two nights, please.',
    ],
  },
  'a2-10': {
    titleUz: 'Introduce yourself at a club',
    scenarioUz: 'Talk about your interests at the first meeting of a photography or language club.',
    phrases: [
      { uz: 'I have long been interested in taking nature photos.', tipUz: 'In “fotoğrafları”, the “ğ” softens and lengthens “o”.' },
      { uz: 'I would like to join the club’s weekend events.', tipUz: 'Break “etkinliklerine” cleanly into unhurried syllables.' },
      { uz: 'I am very excited to learn new skills.', tipUz: 'Pronounce the “c” in “heyecanlıyım” like English “j”.' },
    ],
    roleplaySpeaker: 'Selin',
    roleplayPromptUz: 'Welcome to our club! What kind of photos do you like best?',
    suggestedReplies: [
      'I mostly enjoy shooting nature and historic cityscapes.',
      'I really like portraits and sunset photos.',
    ],
  },
  'b1-01': {
    titleUz: 'Give advice on time management',
    scenarioUz: 'Offer spoken advice to a friend struggling to keep up with work and study.',
    phrases: [
      { uz: 'First you should identify your top priorities and make a plan.', tipUz: 'Keep the “ö” in “öncelikle” rounded and crisp.' },
      { uz: 'Taking short breaks boosts focus and productivity.', tipUz: 'In “verimliliği”, the final “ğ” lightly lengthens “i”.' },
      { uz: 'Reviewing what you completed at day’s end is very helpful.', tipUz: 'Say “gözden geçirmek” smoothly without pausing in the middle.' },
    ],
    roleplaySpeaker: 'Tarık',
    roleplayPromptUz: 'I can’t keep up with anything—how can I plan my time better?',
    suggestedReplies: [
      'Make a short list every morning and start with the most important task.',
      'Keep your phone away while working and take a break every 45 minutes.',
    ],
  },
  'b1-02': {
    titleUz: 'Talk about your dream city',
    scenarioUz: 'Share how you would improve your city using conditional verbs (-sa/-se).',
    phrases: [
      { uz: 'If our city had more parks, the air would be very clean.', tipUz: 'Take a brief breath pause right after “olsaydı”.' },
      { uz: 'If bike lanes expanded, traffic congestion would drop greatly.', tipUz: 'Say “büyük ölçüde” clearly and evenly.' },
      { uz: 'If only a free library opened in every neighborhood.', tipUz: 'Give “keşke” a slightly more expressive wishing tone.' },
    ],
    roleplaySpeaker: 'Nazlı',
    roleplayPromptUz: 'If you had the chance to change one thing in your city, what would it be?',
    suggestedReplies: [
      'I would build more green spaces and safe bicycle lanes.',
      'I would strengthen public transit and reduce downtown traffic.',
    ],
  },
  'b1-03': {
    titleUz: 'Tell a story of kindness',
    scenarioUz: 'Retell a heartwarming act of kindness you saw or heard using the narrative past (-mış).',
    phrases: [
      { uz: 'On a rainy evening, a young student reportedly helped an elderly man.', tipUz: 'Keep the ending calm in the “-miş” storytelling tone.' },
      { uz: 'After that moment, a warm smile appeared on everyone’s face.', tipUz: 'Pronounce “gülümseme” smoothly and softly.' },
      { uz: 'Even a small act of kindness can brighten someone’s life.', tipUz: 'Read the long word “güzelleştirebilir” rhythmically syllable by syllable.' },
    ],
    roleplaySpeaker: 'Yusuf',
    roleplayPromptUz: 'Have you seen a small act of kindness recently that made you happy?',
    suggestedReplies: [
      'Yes, a young man immediately gave up his seat to an elderly woman on the bus.',
      'A café worker lent his umbrella to someone caught in the rain.',
    ],
  },
  'b1-04': {
    titleUz: 'Share a travel memory',
    scenarioUz: 'Speak vividly and expressively about a ferry, train, or mountain journey.',
    phrases: [
      { uz: 'Crossing the Bosphorus by ferry was an unforgettable experience for me.', tipUz: 'Flow smoothly through the soft “ğ” in “Boğaz’ı”.' },
      { uz: 'At sunset, the city lights reflected on the water.', tipUz: 'Stress falls on “-sı-” in “yansıyordu”.' },
      { uz: 'This peaceful journey washed away all my tiredness.', tipUz: 'The “ğ” in “yorgunluğumu” gently lengthens the vowel.' },
    ],
    roleplaySpeaker: 'Derya',
    roleplayPromptUz: 'Which trip was your most unforgettable? Why did you love it so much?',
    suggestedReplies: [
      'The ferry ride, because the sea view and tea were wonderful.',
      'Our train trip to the mountains was very calm and enjoyable.',
    ],
  },
  'b1-05': {
    titleUz: 'Discuss online vs. in-person learning',
    scenarioUz: 'Give a balanced explanation of the pros and cons of both learning modes.',
    phrases: [
      { uz: 'Distance learning saves time and provides great flexibility.', tipUz: 'Keep the “ğ” soft in “sağlıyor”.' },
      { uz: 'However, classroom energy is stronger in face-to-face communication.', tipUz: 'Pause slightly right after “ancak”.' },
      { uz: 'I think the best solution is combining both methods in balance.', tipUz: 'Say “birleştirmektir” clearly without rushing.' },
    ],
    roleplaySpeaker: 'Kaan',
    roleplayPromptUz: 'Which is more effective for you: distance learning or classroom learning?',
    suggestedReplies: [
      'I think a hybrid system is best—both flexible and interactive.',
      'I prefer in-person classes because I focus better.',
    ],
  },
  'b1-06': {
    titleUz: 'Introduce yourself in a job interview',
    scenarioUz: 'Speak confidently about your experience and strengths in a job or internship interview.',
    phrases: [
      { uz: 'I am a team player and a responsible person.', tipUz: 'Pronounce the final “k” distinctly in “sorumluluk”.' },
      { uz: 'In my previous role, I greatly improved my communication skills.', tipUz: 'Keep a calm, firm tone on “geliştirdim”.' },
      { uz: 'I want to take on new responsibilities and keep learning.', tipUz: 'Articulate “üstlenmek” with crisp syllables.' },
    ],
    roleplaySpeaker: 'Aylin (HR Specialist)',
    roleplayPromptUz: 'Could you briefly tell us about yourself and your strongest quality?',
    suggestedReplies: [
      'I am disciplined, learn quickly, and work well in a team.',
      'I don’t shy away from responsibility and plan my time well.',
    ],
  },
  'b1-07': {
    titleUz: 'Plan ahead for a trip',
    scenarioUz: 'Talk with a friend preparing to travel about documents and packing.',
    phrases: [
      { uz: 'Be sure to check your passport and ticket before setting off.', tipUz: 'In “kontrol”, stress falls on the last syllable.' },
      { uz: 'I recommend packing comfortable shoes and clothes for the weather.', tipUz: 'Say “öneririm” with a warm, friendly tone.' },
      { uz: 'Keeping important items in your carry-on bag makes travel safer.', tipUz: 'Pronounce “güvende” calmly and confidently.' },
    ],
    roleplaySpeaker: 'Onur',
    roleplayPromptUz: 'I’m going abroad for the first time—what must I take with me?',
    suggestedReplies: [
      'Put your passport, travel insurance, and charger in your carry-on bag.',
      'Check your documents and pack clothes suitable for the weather.',
    ],
  },
  'b1-08': {
    titleUz: 'On quietness and rest',
    scenarioUz: 'Explain how you relieve stress using verbal adverbs (-arak/-erek).',
    phrases: [
      { uz: 'In the evenings I turn off my phone and rest quietly for a while.', tipUz: 'Pronounce “kapatarak” smoothly in one breath.' },
      { uz: 'I try to calm my mind by taking deep breaths.', tipUz: 'Separate syllables clearly in “sakinleştirmeye”.' },
      { uz: 'Stepping away from noise gives a person fresh energy.', tipUz: 'Round all the “ü” vowels in “gürültüden”.' },
    ],
    roleplaySpeaker: 'Gizem',
    roleplayPromptUz: 'How do you unwind at the end of a busy day?',
    suggestedReplies: [
      'I relax in a quiet corner drinking tea and reading a book.',
      'I put my phone away and take a short walk outdoors.',
    ],
  },
  'b1-09': {
    titleUz: 'Describe a cherished memory',
    scenarioUz: 'Speak warmly about an old object or family memory from your childhood.',
    phrases: [
      { uz: 'Seeing my grandfather’s old radio reminds me of my childhood.', tipUz: 'Say “hatırlıyorum” smoothly as “ha-tır-lı-yo-rum”.' },
      { uz: 'In the evenings we sat as a family and listened to warm stories.', tipUz: 'Softly lengthen the “â” in “hikâyeler”.' },
      { uz: 'This small keepsake is still very precious to me.', tipUz: 'Pay attention to both long vowels in “hâlâ”.' },
    ],
    roleplaySpeaker: 'Selma',
    roleplayPromptUz: 'Do you have a special item or memory you keep from childhood?',
    suggestedReplies: [
      'Yes, I have an old book of my grandfather’s that I love dearly.',
      'Our family photo album is the most precious keepsake for me.',
    ],
  },
  'b1-10': {
    titleUz: 'Your thoughts on hospitality',
    scenarioUz: 'Speak confidently about the shared values of Uzbek and Turkish cultures.',
    phrases: [
      { uz: 'Hospitality is the most beautiful shared value of our culture.', tipUz: 'Pronounce “misafirperverlik” calmly and distinctly.' },
      { uz: 'A guest arriving home is always welcomed with a smile and refreshments.', tipUz: 'Stress falls on the last syllable of “karşılanır”.' },
      { uz: 'Conversations over fresh tea strengthen friendships.', tipUz: 'Keep both “ü” and “ç” sharp in “güçlendirir”.' },
    ],
    roleplaySpeaker: 'Ahmet',
    roleplayPromptUz: 'What is your favorite shared tradition in Turkish and Uzbek cultures?',
    suggestedReplies: [
      'I really love hospitality and warm conversations over tea.',
      'Respect for elders and a generous table tradition are very valuable to me.',
    ],
  },
  'b2-01': {
    titleUz: 'Deliver an official news report (Passive)',
    scenarioUz: 'Speak clearly and formally like a broadcaster about the opening of a historic building or cultural center.',
    phrases: [
      { uz: 'The historic caravanserai reopened after three years of restoration.', tipUz: 'Pronounce “restorasyonun” smoothly in a formal tone.' },
      { uz: 'The project was carried out jointly by the ministry of culture and the university.', tipUz: 'Keep the “ü” sounds evenly soft in “ortaklaşa yürütüldü”.' },
      { uz: 'The upper floors of the building will be used as a research library.', tipUz: 'Make the double “l” clearly audible in “kullanılacak”.' },
    ],
    roleplaySpeaker: 'Hakan (Reporter)',
    roleplayPromptUz: 'How was the restoration carried out, and how will the building be used?',
    suggestedReplies: [
      'The work was done by specialist teams; the building will now serve as a library.',
      'The walls were carefully repaired and free talks will be held every week.',
    ],
  },
  'b2-02': {
    titleUz: 'Report as an event organizer',
    scenarioUz: 'Orally brief your manager on conference preparations using causative verbs.',
    phrases: [
      { uz: 'We had the technical team inspect the hall’s sound and video systems.', tipUz: 'Pronounce the double “t” clearly in “ettirdik”.' },
      { uz: 'We had our assistant arrange the speakers’ hotel reservations.', tipUz: 'Say the long word “rezervasyonlarını” rhythmically without rushing.' },
      { uz: 'At the end of the event we will have participants fill out a brief survey.', tipUz: 'Keep the “ğ” soft in “doldurtacağız”.' },
    ],
    roleplaySpeaker: 'Murat (Director)',
    roleplayPromptUz: 'Are the invitations and technical checks ready ahead of the conference?',
    suggestedReplies: [
      'Yes, we had the design team prepare the invitations and checked the sound system.',
      'All preparations are complete; agreements with interpreters are also finalized.',
    ],
  },
  'b2-03': {
    titleUz: 'Relay a press statement',
    scenarioUz: 'Deliver an important update using indirect speech (-dığını belirtti / -acağını açıkladı).',
    phrases: [
      { uz: 'The mayor announced that electric buses will begin running by summer.', tipUz: 'Read “başlayacağını” smoothly in a single breath.' },
      { uz: 'He stated that most of the budget will be covered by grants.', tipUz: 'Pay attention to “ş” and “ğ” in “karşılanacağını”.' },
      { uz: 'He reminded citizens they can share suggestions via the online platform.', tipUz: 'Give “çevrim içi” crisp, balanced stress.' },
    ],
    roleplaySpeaker: 'Zeynep',
    roleplayPromptUz: 'What did the mayor say at the meeting about the traffic problem?',
    suggestedReplies: [
      'He said bike lanes will be expanded and smart traffic lights installed.',
      'He stated that new electric bus routes will be opened.',
    ],
  },
  'b2-04': {
    titleUz: 'Argue with contrastive evidence',
    scenarioUz: 'Speak fluently about ecology and urban life using “rağmen / hâlde”.',
    phrases: [
      { uz: 'Despite rapid population growth, we must protect green spaces.', tipUz: 'The “ğ” in “rağmen” lengthens the preceding “a”.' },
      { uz: 'Even though public transit is well developed, many people use private cars.', tipUz: 'Lightly lengthen the “â” in “hâlde”.' },
      { uz: 'Despite high costs, clean energy pays off in the long run.', tipUz: 'Deliver “karşın” and “kazandırır” in a firm tone.' },
    ],
    roleplaySpeaker: 'Deniz',
    roleplayPromptUz: 'Why do you think recycling habits are developing slowly in cities?',
    suggestedReplies: [
      'Even though infrastructure exists, public awareness is still insufficient.',
      'Although people know it matters, they struggle to change daily habits.',
    ],
  },
  'b2-05': {
    titleUz: 'Deliver an academic presentation',
    scenarioUz: 'Present the results of a small study clearly and confidently to an audience.',
    phrases: [
      { uz: 'In this study, we compared two different study methods.', tipUz: 'Keep steady stress throughout “karşılaştırdık”.' },
      { uz: 'The data showed that taking notes by hand strengthens memory.', tipUz: 'Pronounce “güçlendirdiğini” rhythmically and smoothly.' },
      { uz: 'In conclusion, we recommend using both methods in balance.', tipUz: 'Pause briefly to breathe after “sonuç olarak”.' },
    ],
    roleplaySpeaker: 'Professor Kaan',
    roleplayPromptUz: 'What is the most fundamental conclusion you drew from your study?',
    suggestedReplies: [
      'Summarizing information in writing helps concepts stick longer.',
      'Combining traditional note-taking with digital review yields the best results.',
    ],
  },
  'b2-06': {
    titleUz: 'Reflect using counterfactual conditionals',
    scenarioUz: 'Analyze a past decision using the “if I had done...” structure.',
    phrases: [
      { uz: 'If we had done market research more carefully, we wouldn’t have overspent.', tipUz: 'Place a logical pause between “yapsaydık” and “yapmazdık”.' },
      { uz: 'If I had worked with a consultant early on, progress would have been much faster.', tipUz: 'Articulate “ş” and “n” crisply in “danışmanla”.' },
      { uz: 'Every wrong decision gave me valuable experience for the future.', tipUz: 'Finish “kazandırdı” calmly and confidently.' },
    ],
    roleplaySpeaker: 'Kerem',
    roleplayPromptUz: 'If you started your first project over today, what would you do differently?',
    suggestedReplies: [
      'I’d start smaller and test my idea in the field first.',
      'I’d find an experienced mentor and plan my budget more carefully.',
    ],
  },
  'b2-07': {
    titleUz: 'Formal partnership negotiation',
    scenarioUz: 'Make a proposal during a phone or online meeting with a foreign partner.',
    phrases: [
      { uz: 'We would like to carry out a joint project with your institution next term.', tipUz: 'Say “arzu ediyoruz” in a polite, measured tone.' },
      { uz: 'A dedicated showcase booth will be allocated to your institution at the event.', tipUz: 'Enunciate the formal phrase “tahsis edilecektir” clearly.' },
      { uz: 'We would be pleased to review the details on a date convenient for you.', tipUz: 'Say “memnuniyet” softly and formally.' },
    ],
    roleplaySpeaker: 'Ms. Elif (Partner)',
    roleplayPromptUz: 'Your proposal sounds interesting. When can you share the draft program?',
    suggestedReplies: [
      'We can send the detailed program and budget plan by email today.',
      'Let us send it within the week and schedule an online meeting afterwards.',
    ],
  },
  'b2-08': {
    titleUz: 'Exchange ideas in a team meeting',
    scenarioUz: 'Discuss constructive communication and teamwork with your colleagues.',
    phrases: [
      { uz: 'Exchanging ideas in regular meetings speeds up solutions.', tipUz: 'Pronounce both “ş” sounds clearly in “alışverişinde”.' },
      { uz: 'Mutual trust among team members is the main pillar of the project.', tipUz: 'Keep the “ü” soft in “güvenmesi”.' },
      { uz: 'Constructive criticism helps all of us achieve better results.', tipUz: 'Pronounce the “ı” in “yapıcı” firmly and cleanly.' },
    ],
    roleplaySpeaker: 'Caner',
    roleplayPromptUz: 'How can we solve communication problems inside a team?',
    suggestedReplies: [
      'We should hold short weekly meetings and listen carefully to everyone.',
      'If we share responsibilities openly, misunderstandings drop dramatically.',
    ],
  },
  'b2-09': {
    titleUz: 'Raise awareness about digital media',
    scenarioUz: 'Explain fact-checking and mindful consumption to young people.',
    phrases: [
      { uz: 'We should verify any news from reliable sources before sharing it.', tipUz: 'Say “teyit” clearly in two syllables: “te-yit”.' },
      { uz: 'Misleading posts can seriously damage public trust.', tipUz: 'Pronounce “zedeleyebilir” smoothly without rushing.' },
      { uz: 'We must build mindful consumption habits for a sustainable future.', tipUz: 'Round all three “ü” sounds in “sürdürülebilir”.' },
    ],
    roleplaySpeaker: 'Buse',
    roleplayPromptUz: 'How can we prevent the spread of misinformation on social media?',
    suggestedReplies: [
      'We should check not just the headline but the source and scientific data.',
      'Not sharing news we are unsure of is the simplest, most effective step.',
    ],
  },
  'b2-10': {
    titleUz: 'Present arguments in a debate',
    scenarioUz: 'Respond calmly, respectfully, and logically to an opposing opinion.',
    phrases: [
      { uz: 'I respect your view; however, the data shows a different picture.', tipUz: 'Use a brief stress and pause on “ancak”.' },
      { uz: 'Concrete examples greatly increase the persuasiveness of a speech.', tipUz: 'Deliver “ikna gücünü” steadily and firmly.' },
      { uz: 'Our real goal is not to defeat an opponent, but to move toward a shared solution.', tipUz: 'Close “yaklaşmaktır” with a confident tone.' },
    ],
    roleplaySpeaker: 'Eren',
    roleplayPromptUz: 'How do you react in a debate when you disagree with the other side?',
    suggestedReplies: [
      'I listen without interrupting, then explain my view with logical evidence.',
      'I use concrete examples and respectful language instead of reacting emotionally.',
    ],
  },
  'c1-01': {
    titleUz: 'Vivid speech with idioms',
    scenarioUz: 'Weave Turkish idioms and proverbs naturally into your speech with proper pacing and pauses.',
    phrases: [
      { uz: 'That hasty decision taught us all a lasting lesson.', tipUz: 'Deliver “kulağımıza küpe oldu” as one natural, unbroken expression.' },
      { uz: 'Idioms and proverbs carry a nation’s centuries of lived experience.', tipUz: 'Pronounce the “ı” in “asırlık” firm and clear.' },
      { uz: 'The power of steady effort lies in the proverb “drop by drop a lake forms”.', tipUz: 'Pause very briefly before the proverb to set it off.' },
    ],
    roleplaySpeaker: 'Teacher Ayla',
    roleplayPromptUz: 'What is your favorite Turkish idiom or proverb in daily life?',
    suggestedReplies: [
      'My favorite is “damlaya damlaya göl olur” because it reminds me of the value of patience.',
      'I love “kulağına küpe olmak”; it beautifully expresses the importance of experience.',
    ],
  },
  'c1-02': {
    titleUz: 'Literary and expressive reading',
    scenarioUz: 'Pay attention to poetic rhythm and intonation while delivering figurative sentences.',
    phrases: [
      { uz: 'Autumn’s pale light gently touched the stone walls of the old street.', tipUz: 'Keep the tone calm and tender, softening “usulca”.' },
      { uz: 'A single well-chosen metaphor stirs stronger emotion than pages of explanation.', tipUz: 'End “uyandırır” delicately and steadily.' },
      { uz: 'True stylistic mastery lies in balancing simplicity with depth.', tipUz: 'Give “sadelik” and “derinlik” equal rhythmic stress.' },
    ],
    roleplaySpeaker: 'Kemal',
    roleplayPromptUz: 'What do you think is the most important quality that makes a literary text unforgettable?',
    suggestedReplies: [
      'A deep yet simple language free of artificial ornament, paired with strong imagery.',
      'Giving the reader room to build their own imaginative world between the words.',
    ],
  },
  'c1-03': {
    titleUz: 'Academic seminar talk',
    scenarioUz: 'Express scholarly ideas using advanced connectors (“nitekim”, “ne var ki”, “dolayısıyla”).',
    phrases: [
      { uz: 'Indeed, the findings clearly confirm our initial hypothesis.', tipUz: 'Take a logical pause right after “nitekim”.' },
      { uz: 'However, quantitative data alone cannot explain complex processes.', tipUz: 'Say “niceliksel” unhurriedly with clear stress.' },
      { uz: 'Therefore, adopting an interdisciplinary approach has become inevitable.', tipUz: 'Pronounce all “ı” vowels in “kaçınılmaz” equally back and clear.' },
    ],
    roleplaySpeaker: 'Assoc. Prof. Selim',
    roleplayPromptUz: 'How do you evaluate the role of connectors in an academic article?',
    suggestedReplies: [
      'They build a logical bridge between arguments and boost persuasiveness.',
      'They are architectural elements helping readers easily follow the flow of thought.',
    ],
  },
  'c1-04': {
    titleUz: 'Offer objective critical commentary',
    scenarioUz: 'Give a fair, evidence-based spoken review of a work or idea.',
    phrases: [
      { uz: 'Healthy criticism fairly highlights both strengths and shortcomings.', tipUz: 'Make the double “k” audible in “hakkaniyetle”.' },
      { uz: 'Without setting aside prejudice, an objective evaluation is impossible.', tipUz: 'Flow smoothly across the “ı” vowels in “sıyrılmadan”.' },
      { uz: 'Groundless accusations weaken debate just as much as exaggerated praise.', tipUz: 'Close the sentence in a calm, balanced tone.' },
    ],
    roleplaySpeaker: 'Nihan',
    roleplayPromptUz: 'What is the main line separating constructive criticism from destructive criticism?',
    suggestedReplies: [
      'Constructive criticism focuses on the work, not the person, and rests on concrete reasons.',
      'It guides improvement and invites reflection instead of handing down ready-made verdicts.',
    ],
  },
  'c1-05': {
    titleUz: 'Speak in a diplomatic register',
    scenarioUz: 'Deliver a measured, courteous statement in a sensitive negotiation without compromising core principles.',
    phrases: [
      { uz: 'We hope to reach a constructive compromise within a framework of mutual respect.', tipUz: 'Soften the double “n” in “temenni”.' },
      { uz: 'It is possible to devise flexible solutions without sacrificing core principles.', tipUz: 'Deliver “ödün vermeden” firmly and steadily.' },
      { uz: 'This clause is clear and binding for both parties.', tipUz: 'The “ğ” in “bağlayıcı” gently lengthens “a”.' },
    ],
    roleplaySpeaker: 'Diplomat Mr. Murat',
    roleplayPromptUz: 'How do you politely object in sensitive negotiations without offending the other side?',
    suggestedReplies: [
      'I emphasize common ground first, then express our reservations in measured language.',
      'I keep courteous phrasing and offer alternatives without straying from our principles.',
    ],
  },
  'c1-06': {
    titleUz: 'Stage rhetoric practice',
    scenarioUz: 'Use pauses, emphasis, and vocal tone to deliver an inspiring speech.',
    phrases: [
      { uz: 'Unforgettable speeches are born not of memorized lines, but genuine sincerity.', tipUz: 'Use a half-second strategic pause right after “değil”.' },
      { uz: 'Sound logic convinces the mind, while the right story touches the heart.', tipUz: 'Say “kalbe dokunur” in a warmer, softer tone.' },
      { uz: 'Strategic pauses ensure key messages stay etched in memory.', tipUz: 'Enunciate the double “l” clearly in “bellekte”.' },
    ],
    roleplaySpeaker: 'Eda',
    roleplayPromptUz: 'What do you recommend to manage nerves when speaking in public?',
    suggestedReplies: [
      'Taking a deep breath and speaking the first sentence slowly and calmly works wonders.',
      'I focus on building a sincere connection with the audience rather than being perfect.',
    ],
  },
  'c1-07': {
    titleUz: 'Comparative linguistics discussion',
    scenarioUz: 'Speak like an expert on the closeness of Turkish and Uzbek and the risk of false friends.',
    phrases: [
      { uz: 'Turkish and Uzbek share a common origin through their agglutinative structure.', tipUz: 'Say “sondan eklemeli” crisply in a scholarly tone.' },
      { uz: 'False friends can lead to transfer errors if overlooked.', tipUz: 'In “eş değer”, let “ğ” softly lengthen the vowel.' },
      { uz: 'A comparative approach makes the nuances of two sister languages clearer.', tipUz: 'Pronounce “görünür kılar” steadily and fluently.' },
    ],
    roleplaySpeaker: 'Dr. Timur',
    roleplayPromptUz: 'What should an Uzbek learner pay closest attention to when learning Turkish?',
    suggestedReplies: [
      'They should watch out for false friends that look similar but shifted in meaning.',
      'They should reinforce vowel harmony and natural Istanbul Turkish stress through frequent listening.',
    ],
  },
  'c1-08': {
    titleUz: 'Leadership and innovation debate',
    scenarioUz: 'Speak as a leader about modern management, an environment of trust, and innovation.',
    phrases: [
      { uz: 'Agile leadership grants employees not only tasks, but also trust and autonomy.', tipUz: 'Pronounce the “ö” and “k” clearly in “özerklik”.' },
      { uz: 'Breakthrough innovations flourish in teams that do not fear mistakes.', tipUz: 'Pay close attention to the “ğ” and “ı” sounds in “çığır açan”.' },
      { uz: 'Long-term strategies endure far longer than short-term gains.', tipUz: 'Deliver “uzun soluklu” smoothly with gravitas.' },
    ],
    roleplaySpeaker: 'Sarp (Investor)',
    roleplayPromptUz: 'What should a leader’s top priority be when managing an innovative team?',
    suggestedReplies: [
      'Creating a psychologically safe environment where ideas can be shared freely.',
      'Offering the team a clear vision and space to experiment instead of short-term pressure.',
    ],
  },
  'c1-09': {
    titleUz: 'Presentation on cultural heritage',
    scenarioUz: 'Speak proudly and fluently about Silk Road scholars and shared intellectual heritage.',
    phrases: [
      { uz: 'The historic Silk Road was a living bridge carrying science and art alongside trade.', tipUz: 'Pronounce “İpek Yolu” and “köprüydü” clearly and warmly.' },
      { uz: 'Samarkand, Bukhara, and Anatolian cities built a shared intellectual legacy.', tipUz: 'Pronounce “entelektüel” smoothly, syllable by syllable.' },
      { uz: 'Keeping this heritage alive is a modern responsibility that deepens cross-cultural understanding.', tipUz: 'End “sorumluluktur” with a firm, dignified tone.' },
    ],
    roleplaySpeaker: 'Moderator',
    roleplayPromptUz: 'How can our shared intellectual heritage inspire today’s youth?',
    suggestedReplies: [
      'It shows that science knows no borders and collaboration yields great achievements.',
      'It strengthens openness to diverse cultures and respect for shared values.',
    ],
  },
  'c1-10': {
    titleUz: 'Final mastery speech (A1–C1)',
    scenarioUz: 'Sum up your language journey at course completion and confidently announce your next goal.',
    phrases: [
      { uz: 'This journey, which began with a simple hello, opened a brand-new window for me.', tipUz: 'Give the intensifier stress clearly on “yepyeni”.' },
      { uz: 'Now I don’t merely convey information—I can sense nuances and cultural subtleties too.', tipUz: 'Articulate “nüansları” and “incelikleri” crisply.' },
      { uz: 'True mastery in language continues through lifelong curiosity and consistency.', tipUz: 'Close the final sentence confidently and ceremonially.' },
    ],
    roleplaySpeaker: 'Academy Director',
    roleplayPromptUz: 'As someone who reached C1, what single piece of advice would you give beginners?',
    suggestedReplies: [
      'Practice speaking every day, even a little, without fearing mistakes.',
      'See the language not just as a class, but as a bridge to new culture and friendships.',
    ],
  },
};
