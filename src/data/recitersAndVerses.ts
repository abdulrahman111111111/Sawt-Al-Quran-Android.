import type { QuranVerse, Reciter } from '../types/quran';

const FULL_114 = Array.from({ length: 114 }, (_, i) => i + 1);

/**
 * Verified MP3Quran server catalog (API v3/v4 compatible real servers).
 * Full Arabic names are rendered directly inside Crystal Circular Medallions — zero photos.
 */
export const SEED_RECITERS: Reciter[] = [
  {
    id: 123,
    arabicName: 'مشاري بن راشد العفاسي',
    englishName: 'Mishary Rashid Alafasy',
    country: 'Kuwait',
    featured: true,
    moshaf: [
      {
        id: 12301,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server8.mp3quran.net/afs/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 51,
    arabicName: 'عبد الباسط عبد الصمد',
    englishName: 'Abdul Basit Abdus Samad',
    country: 'Egypt',
    featured: true,
    moshaf: [
      {
        id: 5101,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server7.mp3quran.net/basit/',
        surahTotal: 114,
        surahList: FULL_114,
      },
      {
        id: 5102,
        name: 'ورش عن نافع - مرتل',
        riwayahCode: 'warsh',
        style: 'Murattal',
        server: 'https://server10.mp3quran.net/basit_warsh/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 112,
    arabicName: 'محمد صديق المنشاوي',
    englishName: 'Muhammad Siddiq Al-Minshawi',
    country: 'Egypt',
    featured: true,
    moshaf: [
      {
        id: 11201,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server10.mp3quran.net/minsh/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 118,
    arabicName: 'محمود خليل الحصري',
    englishName: 'Mahmoud Khalil Al-Husary',
    country: 'Egypt',
    featured: true,
    moshaf: [
      {
        id: 11801,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server13.mp3quran.net/husr/',
        surahTotal: 114,
        surahList: FULL_114,
      },
      {
        id: 11802,
        name: 'ورش عن نافع - مرتل',
        riwayahCode: 'warsh',
        style: 'Murattal',
        server: 'https://server13.mp3quran.net/husr/Rewayat-Warsh-A-n-Nafi/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 30,
    arabicName: 'سعد الغامدي',
    englishName: 'Saad Al-Ghamdi',
    country: 'Saudi Arabia',
    featured: true,
    moshaf: [
      {
        id: 3001,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server7.mp3quran.net/s_gmd/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 102,
    arabicName: 'ماهر المعيقلي',
    englishName: 'Maher Al-Muaiqly',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 10201,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server12.mp3quran.net/maher/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 92,
    arabicName: 'عمر القزابري',
    englishName: 'Omar Al-Qazabri',
    country: 'Morocco',
    moshaf: [
      {
        id: 9201,
        name: 'ورش عن نافع - مرتل',
        riwayahCode: 'warsh',
        style: 'Murattal',
        server: 'https://server9.mp3quran.net/omar_warsh/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 24,
    arabicName: 'أحمد العجمي',
    englishName: 'Ahmed Al-Ajmi',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 2401,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server10.mp3quran.net/ajm/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 119,
    arabicName: 'ياسر الدوسري',
    englishName: 'Yasser Al-Dosari',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 11901,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server11.mp3quran.net/yasser/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 10,
    arabicName: 'إبراهيم الدوسري',
    englishName: 'Ibrahim Al-Dosari',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 1001,
        name: 'ورش عن نافع - مرتل',
        riwayahCode: 'warsh',
        style: 'Murattal',
        server: 'https://server10.mp3quran.net/ibrahim_dosri/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 15,
    arabicName: 'أبو بكر الشاطري',
    englishName: 'Abu Bakr Al-Shatri',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 1501,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server11.mp3quran.net/shatri/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 61,
    arabicName: 'عبد الرحمن السديس',
    englishName: 'Abdul Rahman Al-Sudais',
    country: 'Saudi Arabia',
    moshaf: [
      {
        id: 6101,
        name: 'حفص عن عاصم - مرتل',
        riwayahCode: 'hafs',
        style: 'Murattal',
        server: 'https://server11.mp3quran.net/sds/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 41,
    arabicName: 'طارق دعوب',
    englishName: 'Tariq Daoub',
    country: 'Libya',
    moshaf: [
      {
        id: 4101,
        name: 'قالون عن نافع - مرتل',
        riwayahCode: 'qalun',
        style: 'Murattal',
        server: 'https://server10.mp3quran.net/tareq/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
  {
    id: 19,
    arabicName: 'الفاتح محمد الزبير',
    englishName: 'Al-Fateh Muhammad Zubair',
    country: 'Sudan',
    moshaf: [
      {
        id: 1901,
        name: 'الدوري عن أبي عمرو - مرتل',
        riwayahCode: 'duri',
        style: 'Murattal',
        server: 'https://server6.mp3quran.net/fateh/',
        surahTotal: 114,
        surahList: FULL_114,
      },
    ],
  },
];

/**
 * Bundled authentic Uthmani verses for instant display without network latency.
 * When online, the app also requests live Uthmani verses from api.alquran.cloud
 * and real ayah timing metadata from mp3quran.net/api/v3/ayat_timing.
 */
export const BUNDLED_UTHMANI_VERSES: Record<number, QuranVerse[]> = {
  1: [
    { ayahNumber: 1, textUthmani: 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', translationEn: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.' },
    { ayahNumber: 2, textUthmani: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ', translationEn: 'All praise is due to Allah, Lord of the worlds.' },
    { ayahNumber: 3, textUthmani: 'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', translationEn: 'The Entirely Merciful, the Especially Merciful,' },
    { ayahNumber: 4, textUthmani: 'مَٰلِكِ يَوْمِ ٱلدِّينِ', translationEn: 'Sovereign of the Day of Recompense.' },
    { ayahNumber: 5, textUthmani: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translationEn: 'It is You we worship and You we ask for help.' },
    { ayahNumber: 6, textUthmani: 'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ', translationEn: 'Guide us to the straight path,' },
    { ayahNumber: 7, textUthmani: 'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ', translationEn: 'The path of those upon whom You have bestowed favor, not of those who have evoked Your anger or of those who are astray.' },
  ],
  67: [
    { ayahNumber: 1, textUthmani: 'تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍ قَدِيرٌ', translationEn: 'Blessed is He in whose hand is dominion, and He is over all things competent.' },
    { ayahNumber: 2, textUthmani: 'ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ ٱلْعَزِيزُ ٱلْغَفُورُ', translationEn: 'He who created death and life to test you as to which of you is best in deed.' },
    { ayahNumber: 3, textUthmani: 'ٱلَّذِى خَلَقَ سَبْعَ سَمَٰوَٰتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِى خَلْقِ ٱلرَّحْمَٰنِ مِن تَفَٰوُتٍ ۖ فَٱرْجِعِ ٱلْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ', translationEn: 'Who created seven heavens in layers. You do not see in the creation of the Most Merciful any inconsistency.' },
    { ayahNumber: 4, textUthmani: 'ثُمَّ ٱرْجِعِ ٱلْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ ٱلْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ', translationEn: 'Then return your vision twice again; your vision will return to you humbled while it is fatigued.' },
    { ayahNumber: 5, textUthmani: 'وَلَقَدْ زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنْيَا بِمَصَٰبِيحَ وَجَعَلْنَٰهَا رُجُومًا لِّلشَّيَٰطِينِ', translationEn: 'And We have certainly beautified the nearest heaven with lamps.' },
  ],
  112: [
    { ayahNumber: 1, textUthmani: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ', translationEn: 'Say, He is Allah, the One.' },
    { ayahNumber: 2, textUthmani: 'ٱللَّهُ ٱلصَّمَدُ', translationEn: 'Allah, the Eternal Refuge.' },
    { ayahNumber: 3, textUthmani: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', translationEn: 'He neither begets nor is born,' },
    { ayahNumber: 4, textUthmani: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ', translationEn: 'Nor is there to Him any equivalent.' },
  ],
  113: [
    { ayahNumber: 1, textUthmani: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ', translationEn: 'Say, I seek refuge in the Lord of daybreak' },
    { ayahNumber: 2, textUthmani: 'مِن شَرِّ مَا خَلَقَ', translationEn: 'From the evil of that which He created' },
    { ayahNumber: 3, textUthmani: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', translationEn: 'And from the evil of darkness when it settles' },
    { ayahNumber: 4, textUthmani: 'وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ', translationEn: 'And from the evil of the blowers in knots' },
    { ayahNumber: 5, textUthmani: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', translationEn: 'And from the evil of an envier when he envies.' },
  ],
  114: [
    { ayahNumber: 1, textUthmani: 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ', translationEn: 'Say, I seek refuge in the Lord of mankind,' },
    { ayahNumber: 2, textUthmani: 'مَلِكِ ٱلنَّاسِ', translationEn: 'The Sovereign of mankind,' },
    { ayahNumber: 3, textUthmani: 'إِلَٰهِ ٱلنَّاسِ', translationEn: 'The God of mankind,' },
    { ayahNumber: 4, textUthmani: 'مِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ', translationEn: 'From the evil of the retreating whisperer' },
    { ayahNumber: 5, textUthmani: 'ٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ', translationEn: 'Who whispers into the breasts of mankind' },
    { ayahNumber: 6, textUthmani: 'مِنَ ٱلْجِنَّةِ وَٱلنَّاسِ', translationEn: 'From among the jinn and mankind.' },
  ],
};

export const RIWAYAH_FILTERS: { code: 'all' | 'hafs' | 'warsh' | 'qalun' | 'duri'; labelEn: string; labelAr: string }[] = [
  { code: 'all', labelEn: 'All', labelAr: 'الكل' },
  { code: 'hafs', labelEn: 'Hafs', labelAr: 'حفص' },
  { code: 'warsh', labelEn: 'Warsh', labelAr: 'ورش' },
  { code: 'qalun', labelEn: 'Qalun', labelAr: 'قالون' },
  { code: 'duri', labelEn: 'Al-Duri', labelAr: 'الدوري' },
];
