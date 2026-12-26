/* اختبار المستوى الدقيق + كتالوج الأخطاء */
window.ERRORS = {
 "akk_den": {
  "ar": "«der» بتفضل «der» في المفعول",
  "fix": "المذكر المفعول بياخد <b>den</b>: Ich sehe <b>den</b> Mann. المؤنث والمحايد زي ما هم."
 },
 "dat_mit": {
  "ar": "بعد mit / von / bei بتحط Akkusativ",
  "fix": "mit, von, bei, nach, aus, zu, seit دايمًا <b>Dativ</b>: mit <b>dem</b> Bus، bei <b>der</b> Arbeit."
 },
 "adj_end": {
  "ar": "نهاية الصفة قبل الاسم ناقصة",
  "fix": "الصفة لازم تاخد نهاية: <b>der gute Wein</b> / <b>einen guten Wein</b>. مش «der gut Wein»."
 },
 "v2": {
  "ar": "الفعل مش في المكان التاني",
  "fix": "لو بدأت بالزمن، الفعل ييجي بعده والفاعل بعده: <b>Heute arbeite ich</b>."
 },
 "verb_end": {
  "ar": "الفعل مش في آخر الجملة بعد weil/dass/ob",
  "fix": "بعد <b>weil, dass, ob, obwohl, wenn</b> الفعل بيروح آخر الجملة: weil ich krank <b>bin</b>."
 },
 "perfekt": {
  "ar": "بتختار haben مكان sein في Perfekt",
  "fix": "الحركة وتغير الحالة بـ<b>sein</b>: ich <b>bin</b> gefahren / geblieben. الباقي <b>haben</b>."
 },
 "partizip": {
  "ar": "شكل Partizip II غلط",
  "fix": "العادي: ge + الجذر + t (gemacht). الشاذ: ge + جذر متغير + en (gegessen، gefahren)."
 },
 "umlaut": {
  "ar": "الـUmlaut ناقص في الكتابة",
  "fix": "ä/ö/ü مش زينة: <b>schön</b> مش schon، <b>für</b> مش fur. تغيّر الكلمة نفسها."
 },
 "ie_ei": {
  "ar": "بتخلط بين ie و ei",
  "fix": "<b>ie</b> = إي طويلة (Liebe)، <b>ei</b> = آي (Wein). القلب بينهم بيغيّر الكلمة."
 },
 "ch_sound": {
  "ar": "الـch بتطلع «ش» في كل مكان",
  "fix": "بعد a/o/u خ من الكعب (Buch)، وبعد i/e خفيفة (ich)."
 },
 "gender": {
  "ar": "جنس الاسم غلط",
  "fix": "الجنس بيتحفظ مع الاسم: <b>der Tisch</b>، <b>die Tür</b>، <b>das Fenster</b> — مش الاسم لوحده."
 },
 "plural": {
  "ar": "الجمع غلط",
  "fix": "الجمع دايمًا <b>die</b> + تغيير: die Kinder، die Männer، die Häuser."
 },
 "pron_order": {
  "ar": "ترتيب الضمائر مقلوب",
  "fix": "لو الاتنين ضمائر: Akkusativ قبل Dativ — <b>Ich gebe es ihm</b>."
 },
 "prep_verb": {
  "ar": "حرف الجر بتاع الفعل غلط",
  "fix": "الفعل بيجي بحرفه: <b>warten auf</b>، <b>denken an</b>، <b>abhängen von</b>."
 },
 "konj2": {
  "ar": "الطلب المؤدب من غير Konjunktiv II",
  "fix": "مع الغريب: <b>Könnten Sie…?</b> / <b>Ich hätte gern…</b> بدل <b>Ich will</b>."
 },
 "wo_akk": {
  "ar": "Wohin (Akkusativ) و Wo (Dativ) متلخبطين",
  "fix": "حركة ← Akkusativ (in <b>die</b> Stadt)، مكان ← Dativ (in <b>der</b> Stadt)."
 },
 "tense": {
  "ar": "الزمن غلط في الحكاية",
  "fix": "الحكاية اليومية Perfekt، والحاجة اللي حصلت قبلها Plusquamperfekt (nachdem … hatte)."
 },
 "konj1": {
  "ar": "الكلام المنقول من غير Konjunktiv I",
  "fix": "في النقل الرسمي: <b>Er sagte, er komme</b> — مش <b>kommt</b>."
 },
 "genitiv": {
  "ar": "حرف الجر محتاج Genitiv",
  "fix": "<b>aufgrund, trotz, innerhalb, hinsichtlich</b> + Genitiv: aufgrund <b>des</b> Wetters."
 },
 "nominal": {
  "ar": "أسلوب اسمي غلط أو ثقيل",
  "fix": "الاسم من الفعل: prüfen → <b>die Prüfung</b>، والتراكيب: <b>zur Verfügung stellen</b>."
 },
 "passiv": {
  "ar": "المبني للمجهول غلط",
  "fix": "werden + Partizip II: <b>Das Haus wird gebaut</b> / <b>wurde gebaut</b>. مع مساعد: <b>muss gebaut werden</b> — مش geworden."
 },
 "neg": {
  "ar": "النفي غلط (nicht / kein)",
  "fix": "<b>kein</b> قبل الأسماء النكرة، و<b>nicht</b> لباقي الحالات: Ich habe <b>keine</b> Zeit / Das ist <b>nicht</b> richtig."
 }
};

window.DIAG = {
 "minutes": 12,
 "note": "اختبار واحد بيقيس ست مهارات، وبيطلّع قايمة أخطائك بأدلة من إجاباتك. خد وقتك، ومتخمّنش — التخمين بيخلي الخريطة غلط.",
 "items": [
  {
   "id": "L1",
   "skill": "listening",
   "level": "A1",
   "audio": "Ich heiße Sara und komme aus Tunesien.",
   "q": "هي منين؟",
   "opts": [
    "مصر",
    "تونس",
    "المغرب"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "L2",
   "skill": "listening",
   "level": "A2",
   "audio": "Der Zug fährt um Viertel nach acht von Gleis drei.",
   "q": "القطر بيقوم امتى؟",
   "opts": [
    "٨:٤٥",
    "٨:١٥",
    "٣:٠٨"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "L3",
   "skill": "listening",
   "level": "B1",
   "audio": "Ich hätte gern einen Termin, am liebsten diese Woche noch.",
   "q": "هو عايز إيه؟",
   "opts": [
    "ميعاد الشهر الجاي",
    "يلغي الميعاد",
    "ميعاد في أقرب وقت، يفضّل الأسبوع ده"
   ],
   "a": 2,
   "err": null
  },
  {
   "id": "L4",
   "skill": "listening",
   "level": "A1",
   "audio": "Wie schreibt man das? Mit «ch» oder mit «ck»?",
   "q": "هو بيسأل عن إيه؟",
   "opts": [
    "معنى الكلمة",
    "نطق الكلمة",
    "إزاي الكلمة بتتكتب"
   ],
   "a": 2,
   "err": "ch_sound"
  },
  {
   "id": "R1",
   "skill": "reading",
   "level": "A1",
   "passage": "Hallo, ich bin neu hier. Ich wohne in der Bahnhofstraße 12.",
   "q": "هو ساكن فين؟",
   "opts": [
    "جنب المطار",
    "في الفندق",
    "شارع المحطة"
   ],
   "a": 2,
   "err": null
  },
  {
   "id": "R2",
   "skill": "reading",
   "level": "A2",
   "passage": "Leider muss ich den Termin am Montag absagen. Ich bin krank.",
   "q": "ليه بيلغي؟",
   "opts": [
    "مسافر",
    "مشغول في الشغل",
    "عيان"
   ],
   "a": 2,
   "err": null
  },
  {
   "id": "R3",
   "skill": "reading",
   "level": "B1",
   "passage": "Obwohl die Wohnung teuer ist, nehmen wir sie, weil sie zentral liegt.",
   "q": "هم هياخدوا الشقة؟",
   "opts": [
    "لأ، عشان غالية",
    "أيوه، رغم إنها غالية",
    "لسه بيقرروا"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "R4",
   "skill": "reading",
   "level": "A2",
   "passage": "Bitte bringen Sie zum Termin Ihren Pass und eine Kopie mit.",
   "q": "إيه المطلوب تجيبه؟",
   "opts": [
    "الفاتورة",
    "الباسبور وصورة منه",
    "شهادة الميلاد"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "G1",
   "skill": "grammar",
   "level": "A1",
   "q": "«أنا شايف الراجل»:",
   "opts": [
    "Ich sehe der Mann.",
    "Ich sehe dem Mann.",
    "Ich sehe den Mann."
   ],
   "a": 2,
   "err": "akk_den",
   "why": "المذكر المفعول بياخد <b>den</b>."
  },
  {
   "id": "G2",
   "skill": "grammar",
   "level": "A2",
   "q": "«أنا رايح مع الأتوبيس»:",
   "opts": [
    "Ich fahre mit den Bus.",
    "Ich fahre mit der Bus.",
    "Ich fahre mit dem Bus."
   ],
   "a": 2,
   "err": "dat_mit",
   "why": "<b>mit</b> دايمًا Dativ، و<b>Bus</b> مذكر ← <b>dem</b>."
  },
  {
   "id": "G3",
   "skill": "grammar",
   "level": "B1",
   "q": "«القهوة السخنة دي طعمها حلو»:",
   "opts": [
    "Der heiß Kaffee schmeckt gut.",
    "Der heiße Kaffee schmeckt gut.",
    "Der heißen Kaffee schmeckt gut."
   ],
   "a": 1,
   "err": "adj_end",
   "why": "الصفة قبل الاسم لازم نهاية: <b>heiße</b>."
  },
  {
   "id": "G4",
   "skill": "grammar",
   "level": "A1",
   "q": "«النهارده بشتغل في البيت»:",
   "opts": [
    "Heute ich arbeite zu Hause.",
    "Heute arbeite ich zu Hause.",
    "Ich heute arbeite zu Hause."
   ],
   "a": 1,
   "err": "v2",
   "why": "الفعل تاني عنصر: <b>Heute arbeite ich</b>."
  },
  {
   "id": "G5",
   "skill": "grammar",
   "level": "A2",
   "q": "«مش جاي عشان أنا عيان»:",
   "opts": [
    "Ich komme nicht, weil ich bin krank.",
    "Ich komme nicht, weil ich krank bin.",
    "Ich komme nicht, weil bin ich krank."
   ],
   "a": 1,
   "err": "verb_end",
   "why": "بعد <b>weil</b> الفعل في الآخر."
  },
  {
   "id": "G6",
   "skill": "grammar",
   "level": "A2",
   "q": "«أنا رحت برلين»:",
   "opts": [
    "Ich habe nach Berlin gefahren.",
    "Ich bin nach Berlin gefahren.",
    "Ich bin nach Berlin gefahrt."
   ],
   "a": 1,
   "err": "perfekt",
   "why": "الحركة بـ<b>sein</b>، والـPartizip <b>gefahren</b>."
  },
  {
   "id": "G7",
   "skill": "grammar",
   "level": "A1",
   "q": "أداة «Tür»:",
   "opts": [
    "der",
    "das",
    "die"
   ],
   "a": 2,
   "err": "gender",
   "why": "<b>die Tür</b>."
  },
  {
   "id": "G8",
   "skill": "grammar",
   "level": "B1",
   "q": "«تقدر تساعدني لو سمحت؟»:",
   "opts": [
    "Können Sie mir bitte helfen?",
    "Könnten Sie mir bitte helfen?",
    "Würden Sie mir bitte geholfen?"
   ],
   "a": 1,
   "err": "konj2",
   "why": "مع الغريب <b>Könnten</b> — Konjunktiv II."
  },
  {
   "id": "G9",
   "skill": "grammar",
   "level": "A2",
   "q": "«بستنى الأتوبيس»:",
   "opts": [
    "Ich warte für den Bus.",
    "Ich warte den Bus.",
    "Ich warte auf den Bus."
   ],
   "a": 2,
   "err": "prep_verb",
   "why": "<b>warten auf</b> + Akkusativ."
  },
  {
   "id": "G10",
   "skill": "grammar",
   "level": "A1",
   "q": "«مفيش عندي وقت»:",
   "opts": [
    "Ich habe nicht Zeit.",
    "Ich bin keine Zeit.",
    "Ich habe keine Zeit."
   ],
   "a": 2,
   "err": "neg",
   "why": "الأسماء النكرة بتنفي بـ<b>kein/keine</b>."
  },
  {
   "id": "V1",
   "skill": "vocab",
   "level": "A1",
   "q": "«der Schlüssel» =",
   "opts": [
    "الشباك",
    "المفتاح",
    "الشنطة"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "V2",
   "skill": "vocab",
   "level": "A2",
   "q": "«die Rechnung» =",
   "opts": [
    "الإيصال",
    "الفاتورة",
    "الحساب البنكي"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "V3",
   "skill": "vocab",
   "level": "B1",
   "q": "«die Erfahrung» =",
   "opts": [
    "المحاولة",
    "الخبرة",
    "النتيجة"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "V4",
   "skill": "vocab",
   "level": "A2",
   "q": "«vereinbaren» =",
   "opts": [
    "يلغي",
    "يتفق على / يحدد ميعاد",
    "يأجل"
   ],
   "a": 1,
   "err": null
  },
  {
   "id": "W1",
   "skill": "writing",
   "level": "A1",
   "q": "اكتب بالألماني: «اسمي جلال وأنا من مصر.»",
   "write": true,
   "accept": [
    "Ich heiße Galal und ich komme aus Ägypten.",
    "Ich heiße Galal und komme aus Ägypten."
   ],
   "a": 0,
   "err": "umlaut",
   "why": "خد بالك من <b>Ägypten</b> — الـÄ بتتكتب."
  },
  {
   "id": "W2",
   "skill": "writing",
   "level": "A2",
   "q": "اكتب بالألماني: «بعد ما فطرت، روحت الشغل.»",
   "write": true,
   "accept": [
    "Nachdem ich gefrühstückt hatte, bin ich zur Arbeit gefahren.",
    "Nachdem ich gefrühstückt hatte, fuhr ich zur Arbeit."
   ],
   "a": 0,
   "err": "tense",
   "why": "<b>nachdem</b> + <b>hatte</b> + Partizip في الآخر."
  },
  {
   "id": "S1",
   "skill": "speaking",
   "level": "A1",
   "say": "Guten Tag. Ich heiße … und ich komme aus Ägypten.",
   "q": "قول الجملة دي بصوت عالي — المايك هيقيس قد إيه قربت.",
   "a": 0,
   "err": "ch_sound"
  },
  {
   "id": "S2",
   "skill": "speaking",
   "level": "A2",
   "say": "Ich fahre mit dem Bus zur Arbeit, weil ich kein Auto habe.",
   "q": "قولها بصوت عالي. ركّز على «ich» (إش) و«Bus» (بوس).",
   "a": 0,
   "err": "dat_mit"
  }
 ]
};
