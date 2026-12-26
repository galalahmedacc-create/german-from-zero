/* A2 — الدروس ٦ إلى ١٠ (ألماني) */
window.LESSONS_A2 = (window.LESSONS_A2 || []).concat([
 {
  "id": "A2.6",
  "title": "حروف الجر: ثابتة ولا بتتغير",
  "goal": "تعرف أي حرف جر بياخد Akkusativ وأي واحد Dativ، ومتى بيتغيروا.",
  "grammar": {
   "kicker": "🎬 مشهد · بتسأل عن طريق، وكل حرف ليه حالة",
   "hook": "سألت عن الطريق، وكل إجابة فيها حرف جر. المشكلة إن حروف زي <b>in</b> و<b>auf</b> بيغيروا الحالة حسب إنت بتتكلم عن مكان ولا اتجاه — وحروف زي <b>mit</b> ثابتة على Dativ مهما حصل.",
   "scene": [
    {
     "who": "A",
     "name": "إنت",
     "de": "Wo ist die Apotheke?",
     "ar": "الصيدلية فين؟"
    },
    {
     "who": "B",
     "name": "راجل",
     "de": "Gehen Sie in die Straße dort, dann liegen Sie richtig.",
     "ar": "امشي في الشارع هناك، وهتلاقيها قدامك."
    },
    {
     "who": "A",
     "name": "إنت",
     "de": "Und mit dem Bus?",
     "ar": "وبالأتوبيس؟"
    },
    {
     "who": "B",
     "name": "راجل",
     "de": "Mit dem Bus fahren Sie bis zur Kirche. Die Apotheke ist neben der Kirche.",
     "ar": "بالأتوبيس تروح لحد الكنيسة. الصيدلية جنب الكنيسة."
    }
   ],
   "title": "حروف Dativ ثابتة، وحروف الحركة/المكان بتتغير",
   "explain": "حروف دايمًا <b>Dativ</b>: <b>mit, nach, aus, von, bei, seit, zu</b> — <b>mit dem Bus</b>، <b>bei der Arbeit</b>. حروف دايمًا <b>Akkusativ</b>: <b>durch, für, gegen, ohne, um</b> — <b>für den Vater</b>. وحروف «المكان أو الحركة» (<b>in, auf, an, unter, über, vor, hinter, neben, zwischen</b>): حركة ← Akkusativ (<b>in die Stadt</b>)، ومكان ثابت ← Dativ (<b>in der Stadt</b>).",
   "notice": {
    "q": "«in die Straße» و«neben der Kirche» — نفس العيلة، حالتين مختلفين. ليه؟",
    "a": "الأولى حركة (امشي في اتجاه الشارع) ← Akkusativ (<b>die</b>). التانية مكان ثابت (الصيدلية جنب الكنيسة) ← Dativ (<b>der</b>). السؤال اللي يحسم: <b>Wohin</b> ولا <b>Wo</b>؟"
   },
   "trap": "⚠️ الفخ: <b>mit</b> و<b>zu</b> و<b>bei</b> مش بيتغيروا أبدًا — دايمًا Dativ. «mit den Bus» غلط، و«zu der» بتتاخد <b>zur</b>، و«zu dem» بتتاخد <b>zum</b>.",
   "examples": [
    {
     "de": "Ich fahre mit dem Bus.",
     "ar": "بروح بالأتوبيس."
    },
    {
     "de": "Das Geschenk ist für dich.",
     "ar": "الهدية ليك."
    },
    {
     "de": "Das Buch liegt auf dem Tisch.",
     "ar": "الكتاب على الترابيزة."
    },
    {
     "de": "Ich lege das Buch auf den Tisch.",
     "ar": "بحط الكتاب على الترابيزة."
    },
    {
     "de": "Ich wohne bei meiner Familie.",
     "ar": "ساكن مع عيلتي."
    }
   ],
   "after": "قبل ما تكتب أي حرف مكان، اسأل: حركة ولا ثابت؟ الإجابة بتحدد الحالة — والحالة بتحدد الأداة."
  },
  "vocab": [
   {
    "de": "mit",
    "ar": "مع / بـ (Dativ)"
   },
   {
    "de": "für",
    "ar": "لـ (Akkusativ)"
   },
   {
    "de": "ohne",
    "ar": "من غير (Akkusativ)"
   },
   {
    "de": "bei",
    "ar": "عند (Dativ)"
   },
   {
    "de": "zu",
    "ar": "لـ / ناحية (Dativ)"
   },
   {
    "de": "durch",
    "ar": "من خلال (Akkusativ)"
   },
   {
    "de": "neben",
    "ar": "جنب"
   },
   {
    "de": "zwischen",
    "ar": "بين"
   },
   {
    "de": "die Apotheke",
    "ar": "الصيدلية"
   },
   {
    "de": "die Kirche",
    "ar": "الكنيسة"
   },
   {
    "de": "liegen",
    "ar": "يكون ممدد/موجود"
   },
   {
    "de": "legen",
    "ar": "يحط"
   }
  ],
  "phrases": [
   {
    "de": "Ich komme aus Ägypten.",
    "ar": "أنا من مصر."
   },
   {
    "de": "Seit einem Jahr lerne ich Deutsch.",
    "ar": "بتعلم ألماني من سنة."
   },
   {
    "de": "Wir gehen durch den Park.",
    "ar": "بنمشي في الجنينة."
   },
   {
    "de": "Das ist für meine Schwester.",
    "ar": "ده لأختي."
   }
  ],
  "exercises": [
   {
    "q": "«بروح بالأتوبيس»:",
    "opts": [
     "Ich fahre mit den Bus.",
     "Ich fahre mit der Bus.",
     "Ich fahre mit dem Bus."
    ],
    "a": 2,
    "err": "dat_mit",
    "why": "<b>mit</b> دايمًا Dativ، و<b>Bus</b> مذكر ← <b>dem</b>.",
    "ok": "<b>mit dem Bus</b> — صح."
   },
   {
    "q": "«الهدية ليك»:",
    "opts": [
     "Das Geschenk ist für dich.",
     "Das Geschenk ist für dir.",
     "Das Geschenk ist für du."
    ],
    "a": 0,
    "err": "akk_den",
    "why": "<b>für</b> بتاخد Akkusativ: <b>dich</b> مش <b>dir</b>.",
    "ok": "<b>für dich</b> — صح."
   },
   {
    "q": "حرف دايمًا Akkusativ:",
    "opts": [
     "mit",
     "bei",
     "ohne"
    ],
    "a": 2,
    "err": null,
    "why": "<b>ohne</b> من عيلة الـAkkusativ (durch, für, gegen, ohne, um). <b>mit/bei</b> Dativ.",
    "ok": "<b>ohne</b> — Akkusativ."
   },
   {
    "q": "«الكتاب على الترابيزة» (مكان):",
    "opts": [
     "Das Buch liegt auf den Tisch.",
     "Das Buch liegt auf der Tisch.",
     "Das Buch liegt auf dem Tisch."
    ],
    "a": 2,
    "err": "wo_akk",
    "why": "مكان ثابت ← Dativ: <b>auf dem Tisch</b>.",
    "ok": "<b>auf dem Tisch</b> — صح."
   },
   {
    "q": "«أنا بحطه على الترابيزة» (حركة):",
    "opts": [
     "Ich lege es auf dem Tisch.",
     "Ich lege es auf den Tisch.",
     "Ich lege es auf der Tisch."
    ],
    "a": 1,
    "err": "wo_akk",
    "why": "حركة ← Akkusativ: <b>auf den Tisch</b>.",
    "ok": "<b>auf den Tisch</b> — صح."
   }
  ]
 },
 {
  "id": "A2.7",
  "title": "الجمل الثانوية: weil, dass, wenn",
  "goal": "تربط جملتين وتقول «عشان»، «إن»، «لو» بترتيب ألماني صح.",
  "grammar": {
   "kicker": "😅 غلطة · «weil ich bin krank»",
   "hook": "اعتذرت لزميلك: <b>«Ich komme nicht, weil ich bin krank»</b>. الكلام مفهوم، لكن الترتيب ده في ودنه زي جملة مقطوعة — لأن الفعل بعد <b>weil</b> لازم يروح الآخر.",
   "scene": [
    {
     "who": "A",
     "name": "الزميل",
     "de": "Warum kommst du nicht?",
     "ar": "ليه مش جاي؟"
    },
    {
     "who": "B",
     "name": "إنت",
     "de": "Weil ich krank bin.",
     "ar": "عشان أنا عيان."
    },
    {
     "who": "A",
     "name": "الزميل",
     "de": "Ich glaube, dass du dich ausruhen solltest.",
     "ar": "أنا شايف إنك محتاج ترتاح."
    },
    {
     "who": "B",
     "name": "إنت",
     "de": "Wenn es morgen besser geht, komme ich.",
     "ar": "لو بقيت أحسن بكرة، هجيب."
    }
   ],
   "title": "بعد weil / dass / wenn الفعل بيروح الآخر",
   "explain": "الجمل الثانوية بتبدأ بـ<b>weil</b> (لأن)، <b>dass</b> (إن)، <b>wenn</b> (لو/لما)، <b>ob</b> (إذا)، <b>obwohl</b> (مع إن) — والفعل بييجي في <b>آخر</b> الجملة: <b>…, weil ich krank bin</b>. ولو الجملة الثانوية في الأول، الجملة الرئيسية بتبدأ بالفعل: <b>Wenn ich Zeit habe, komme ich.</b>",
   "notice": {
    "q": "«Ich komme nicht, weil ich krank bin» — الفعل «bin» فين؟ وليه؟",
    "a": "في الآخر. الرابط <b>weil</b> بيسحب الفعل لآخر الجملة الثانوية، وده اللي بيميز الجملة الثانوية عن الرئيسية — مش بس الكلمة الرابطة."
   },
   "trap": "⚠️ الفخ: «weil ich bin krank» غلط. ومتنساش الفاصلة قبل <b>weil/dass</b>، لأنها بتفصل الجملتين وتخلي الترتيب واضح.",
   "examples": [
    {
     "de": "Ich komme nicht, weil ich krank bin.",
     "ar": "مش جاي عشان أنا عيان."
    },
    {
     "de": "Ich glaube, dass er Recht hat.",
     "ar": "أنا شايف إنه معاه حق."
    },
    {
     "de": "Wenn es regnet, bleiben wir zu Hause.",
     "ar": "لو نزل مطر، هنفضل في البيت."
    },
    {
     "de": "Ich weiß nicht, ob er kommt.",
     "ar": "مش عارف إذا كان جاي."
    },
    {
     "de": "Obwohl es teuer ist, kaufe ich es.",
     "ar": "مع إنه غالي، هشتريه."
    }
   ],
   "after": "جملة واحدة تحل كل حاجة: «الفعل بعد الرابط في الآخر». لو حفظتها، كل الجمل الثانوية هتطلع صح."
  },
  "vocab": [
   {
    "de": "weil",
    "ar": "لأن"
   },
   {
    "de": "dass",
    "ar": "إن"
   },
   {
    "de": "wenn",
    "ar": "لو / لما"
   },
   {
    "de": "ob",
    "ar": "إذا"
   },
   {
    "de": "obwohl",
    "ar": "مع إن"
   },
   {
    "de": "krank",
    "ar": "عيان"
   },
   {
    "de": "Recht haben",
    "ar": "معاه حق"
   },
   {
    "de": "sich ausruhen",
    "ar": "يرتاح"
   },
   {
    "de": "glauben",
    "ar": "يعتقد"
   },
   {
    "de": "bleiben",
    "ar": "يفضل"
   }
  ],
  "phrases": [
   {
    "de": "Ich lerne Deutsch, weil ich hier arbeiten will.",
    "ar": "بتعلم ألماني عشان عايز أشتغل هنا."
   },
   {
    "de": "Ich hoffe, dass du kommst.",
    "ar": "أتمنى إنك تيجي."
   },
   {
    "de": "Wenn du willst, helfe ich dir.",
    "ar": "لو عايز، هساعدك."
   },
   {
    "de": "Ich weiß nicht, ob das stimmt.",
    "ar": "مش عارف إذا كان ده صح."
   }
  ],
  "exercises": [
   {
    "q": "«بتعلم ألماني عشان عايز أشتغل»:",
    "opts": [
     "Ich lerne Deutsch, weil ich will arbeiten.",
     "Ich lerne Deutsch, weil ich arbeiten will.",
     "Ich lerne Deutsch, weil will ich arbeiten."
    ],
    "a": 1,
    "err": "verb_end",
    "why": "بعد <b>weil</b> الفعل في الآخر: <b>arbeiten will</b>.",
    "ok": "<b>weil ich arbeiten will</b> — صح."
   },
   {
    "q": "بعد «dass» الفعل بيجي فين؟",
    "opts": [
     "آخر الجملة",
     "تاني كلمة",
     "أول الجملة"
    ],
    "a": 0,
    "err": "verb_end",
    "why": "<b>dass</b> رابط ثانوي، والفعل بيروح الآخر زي <b>weil</b>.",
    "ok": "آخر الجملة — صح."
   },
   {
    "q": "«لو عندي وقت، بروح السينما»:",
    "opts": [
     "Wenn ich Zeit habe, gehe ich ins Kino.",
     "Wenn ich habe Zeit, gehe ich ins Kino.",
     "Wenn ich Zeit habe, ich gehe ins Kino."
    ],
    "a": 0,
    "err": "verb_end",
    "why": "الجملة الثانوية بتخلي الفعل في الآخر (<b>habe</b>)، والرئيسية تبدأ بالفعل (<b>gehe ich</b>).",
    "ok": "الاتنين في مكانهم — صح."
   },
   {
    "q": "«obwohl» معناها؟",
    "opts": [
     "مع إن",
     "عشان",
     "لو"
    ],
    "a": 0,
    "err": null,
    "why": "<b>obwohl</b> = مع إن. <b>weil</b> = عشان، <b>wenn</b> = لو.",
    "ok": "مع إن — صح."
   },
   {
    "q": "«مش عارف إذا كان جاي»:",
    "opts": [
     "Ich weiß nicht, ob kommt er.",
     "Ich weiß nicht, wenn er kommt.",
     "Ich weiß nicht, ob er kommt."
    ],
    "a": 2,
    "err": "verb_end",
    "why": "<b>ob</b> للسؤال غير المباشر، والفعل في الآخر.",
    "ok": "<b>ob er kommt</b> — صح."
   }
  ]
 },
 {
  "id": "A2.8",
  "title": "المقارنة: größer, am größten",
  "goal": "تقارن بين حاجتين وتقول «أكتر» و«الأكتر» صح.",
  "grammar": {
   "kicker": "🎬 مشهد · بتقارن قطرين في المحطة",
   "hook": "قدامك قطرين: واحد أسرع وواحد أرخص. عايز تقول الفرق، ومحتاج تعرف إن المقارنة في الألماني مش كلمة زيادة — دي تغيير في نهاية الصفة.",
   "scene": [
    {
     "who": "A",
     "name": "إنت",
     "de": "Der ICE ist schneller als der Regionalzug.",
     "ar": "الـICE أسرع من القطر الإقليمي."
    },
    {
     "who": "B",
     "name": "صاحبك",
     "de": "Aber der Regionalzug ist billiger.",
     "ar": "بس الإقليمي أرخص."
    },
    {
     "who": "A",
     "name": "إنت",
     "de": "Stimmt. Je länger die Fahrt dauert, desto billiger wird es.",
     "ar": "صح. كل ما الرحلة تطول، كل ما السعر يقل."
    },
    {
     "who": "B",
     "name": "صاحبك",
     "de": "Ich nehme lieber den schnelleren.",
     "ar": "أنا أفضل الأسرع."
    }
   ],
   "title": "-er للمقارنة، am …-sten للأعلى، وals للمقارنة",
   "explain": "المقارنة: <b>schnell → schneller</b>، <b>billig → billiger</b>. الأعلى: <b>am schnellsten</b>، <b>am billigsten</b>. والمقارنة بين اتنين بـ<b>als</b>: <b>schneller als</b>. والتساوي بـ<b>so … wie</b>: <b>so schnell wie</b>. والشواذ: <b>gut → besser → am besten</b>، <b>viel → mehr</b>، <b>gern → lieber</b>.",
   "notice": {
    "q": "«schneller als» و«so schnell wie» — إمتى أستخدم مين؟",
    "a": "<b>als</b> لما في فرق (أسرع من). <b>wie</b> لما في تساوي (سريع زي). خلطهم بيقلب المعنى تمامًا، وده من أشهر أخطاء اللي بيتعلموا."
   },
   "trap": "⚠️ الفخ: «größer wie» غلط — الصح <b>größer als</b>. وقاعدة سهلة: لو في <b>-er</b>، يبقى <b>als</b>.",
   "examples": [
    {
     "de": "Der Zug ist schneller als der Bus.",
     "ar": "القطر أسرع من الأتوبيس."
    },
    {
     "de": "Das ist die beste Lösung.",
     "ar": "ده أحسن حل."
    },
    {
     "de": "Berlin ist teurer als Leipzig.",
     "ar": "برلين أغلى من لايبزيج."
    },
    {
     "de": "Er ist so groß wie ich.",
     "ar": "هو طويل زيي."
    },
    {
     "de": "Ich trinke lieber Tee als Kaffee.",
     "ar": "أفضل أشرب شاي عن قهوة."
    }
   ],
   "after": "استخدم المقارنة في الكلام اليومي: <b>Das ist besser</b> / <b>Das ist am besten</b> / <b>Das ist billiger als das</b>. تلات جمل بتخليك تقارن أي حاجة."
  },
  "vocab": [
   {
    "de": "schnell",
    "ar": "سريع"
   },
   {
    "de": "langsam",
    "ar": "بطيء"
   },
   {
    "de": "billig",
    "ar": "رخيص"
   },
   {
    "de": "teuer",
    "ar": "غالي"
   },
   {
    "de": "besser",
    "ar": "أحسن"
   },
   {
    "de": "am besten",
    "ar": "الأحسن"
   },
   {
    "de": "mehr",
    "ar": "أكتر"
   },
   {
    "de": "lieber",
    "ar": "أفضل (بحب أكتر)"
   },
   {
    "de": "als",
    "ar": "من (مقارنة)"
   },
   {
    "de": "wie",
    "ar": "زي (تساوي)"
   },
   {
    "de": "die Fahrt",
    "ar": "الرحلة"
   },
   {
    "de": "dauern",
    "ar": "يستغرق"
   }
  ],
  "phrases": [
   {
    "de": "Das ist mir am wichtigsten.",
    "ar": "ده الأهم بالنسبة لي."
   },
   {
    "de": "Je früher, desto besser.",
    "ar": "كل ما بدري، يبقى أحسن."
   },
   {
    "de": "Ich fahre lieber mit dem Zug.",
    "ar": "أفضل أسافر بالقطر."
   },
   {
    "de": "Er spricht besser als ich.",
    "ar": "هو بيتكلم أحسن مني."
   }
  ],
  "exercises": [
   {
    "q": "«القطر أسرع من الأتوبيس»:",
    "opts": [
     "Der Zug ist schneller wie der Bus.",
     "Der Zug ist mehr schnell als der Bus.",
     "Der Zug ist schneller als der Bus."
    ],
    "a": 2,
    "err": "adj_end",
    "why": "المقارنة بين اتنين: <b>-er</b> + <b>als</b>. <b>wie</b> للتساوي بس.",
    "ok": "<b>schneller als</b> — صح."
   },
   {
    "q": "التفضيل من «gut»:",
    "opts": [
     "am gutsten",
     "am gutesten",
     "am besten"
    ],
    "a": 2,
    "err": null,
    "why": "<b>gut</b> شاذة: gut → besser → <b>am besten</b>.",
    "ok": "<b>am besten</b> — صح."
   },
   {
    "q": "التساوي بنستخدم:",
    "opts": [
     "so … wie",
     "so … als",
     "-er … als"
    ],
    "a": 0,
    "err": "adj_end",
    "why": "التساوي <b>so … wie</b>. لو استخدمت <b>als</b> يبقى في فرق مش تساوي.",
    "ok": "<b>so … wie</b> — صح."
   },
   {
    "q": "«بشرب شاي أكتر من القهوة» (بحب أكتر):",
    "opts": [
     "Ich trinke lieber Tee als Kaffee.",
     "Ich trinke lieber Tee wie Kaffee.",
     "Ich trinke gern Tee als Kaffee."
    ],
    "a": 0,
    "err": null,
    "why": "التفضيل بين اختيارين: <b>lieber … als</b>.",
    "ok": "<b>lieber … als</b> — صح."
   },
   {
    "q": "«mehr» هي مقارنة:",
    "opts": [
     "gut",
     "gern",
     "viel"
    ],
    "a": 2,
    "err": null,
    "why": "<b>viel → mehr → am meisten</b>. <b>gut</b> بتبقى besser، و<b>gern</b> بتبقى lieber.",
    "ok": "مقارنة <b>viel</b> — صح."
   }
  ]
 },
 {
  "id": "A2.9",
  "title": "الصفة قبل الاسم: نهاياتها",
  "goal": "تحط الصفة قبل الاسم وتخلي نهايتها صح — أهم حاجة بتفرق في الألماني.",
  "grammar": {
   "kicker": "😅 غلطة · «ein gute Wein»",
   "hook": "في السوبر ماركت قلت للبايع <b>«Ich suche einen gute Wein»</b>. الكلمة مفهومة، لكن النهاية غلط — والألماني بيسمعها كأنها جملة طفل. النهاية دي مش تفصيلة، هي اللي بتقول جنس الاسم وحالته.",
   "scene": [
    {
     "who": "A",
     "name": "إنت",
     "de": "Ich suche einen gute Wein.",
     "ar": "بدور على نبيت كويس."
    },
    {
     "who": "B",
     "name": "البايع",
     "de": "Einen guten Wein. Maskulin, Akkusativ.",
     "ar": "نبيت كويس (guten). مذكر، مفعول."
    },
    {
     "who": "A",
     "name": "إنت",
     "de": "Und ein gutes Brot?",
     "ar": "وعيش كويس؟"
    },
    {
     "who": "B",
     "name": "البايع",
     "de": "Genau: ein gutes Brot. Neutral bleibt «gutes».",
     "ar": "بالظبط: عيش كويس. المحايد بيفضل «gutes»."
    }
   ],
   "title": "النهاية بتتبع الأداة والحالة",
   "explain": "الصفة قبل الاسم لازم تاخد نهاية. مع <b>der/die/das</b>: <b>-e</b> في المفرد المرفوع والمؤنث المنصوب، و<b>-en</b> في الباقي (<b>der gute Wein</b>، <b>den guten Wein</b>). مع <b>ein/kein/mein</b>: لو الأداة مش موضّحة الجنس، الصفة بتشيله (<b>ein guter Wein</b>، <b>ein gutes Brot</b>)، ولو الأداة موضّحاه (<b>einen/einem/einer</b>) الصفة تبقى <b>-en</b>.",
   "notice": {
    "q": "«ein guter Wein» و«einen guten Wein» — ليه النهاية اتغيرت من -er لـ-en؟",
    "a": "لأن في الأولى الأداة <b>ein</b> مش بتقول الجنس، فالصفة شالته (<b>-er</b> = مذكر). في التانية الأداة <b>einen</b> قالت الجنس والحالة، فالصفة رجعت <b>-en</b>. الجنس بيظهر مرة واحدة بس في المجموعة."
   },
   "trap": "⚠️ الفخ: الجمع دايمًا <b>-en</b> (<b>die neuen Bücher</b>)، وفي Dativ كله <b>-en</b> (<b>mit dem neuen Auto</b>). لو شاكك، <b>-en</b> هي الاختيار الأكثر أمانًا.",
   "examples": [
    {
     "de": "Der gute Wein ist teuer.",
     "ar": "النبيت الكويس غالي."
    },
    {
     "de": "Ich kaufe einen guten Wein.",
     "ar": "بشتري نبيت كويس."
    },
    {
     "de": "Ein gutes Brot, bitte.",
     "ar": "عيش كويس لو سمحت."
    },
    {
     "de": "Die neuen Bücher sind da.",
     "ar": "الكتب الجديدة وصلت."
    },
    {
     "de": "Mit dem neuen Auto fahre ich.",
     "ar": "بالعربية الجديدة بسوق."
    }
   ],
   "after": "لو النهاية بتلخبطك في الكلام، فيه حيلة: قول <b>Das ist ein guter… </b> وكمّل بالاسم. الأذن هتتعود بعد كام جملة."
  },
  "vocab": [
   {
    "de": "gut",
    "ar": "كويس"
   },
   {
    "de": "neu",
    "ar": "جديد"
   },
   {
    "de": "alt",
    "ar": "قديم"
   },
   {
    "de": "der Wein",
    "ar": "النبيت"
   },
   {
    "de": "das Brot",
    "ar": "العيش"
   },
   {
    "de": "das Buch",
    "ar": "الكتاب"
   },
   {
    "de": "das Auto",
    "ar": "العربية"
   },
   {
    "de": "die Bücher",
    "ar": "الكتب"
   },
   {
    "de": "teuer",
    "ar": "غالي"
   },
   {
    "de": "lecker",
    "ar": "لذيذ"
   }
  ],
  "phrases": [
   {
    "de": "Ich möchte einen großen Kaffee.",
    "ar": "عايز قهوة كبيرة."
   },
   {
    "de": "Das ist eine gute Idee.",
    "ar": "دي فكرة كويسة."
   },
   {
    "de": "Wir haben ein kleines Problem.",
    "ar": "عندنا مشكلة صغيرة."
   },
   {
    "de": "Die alten Häuser gefallen mir.",
    "ar": "البيوت القديمة عاجباني."
   }
  ],
  "exercises": [
   {
    "q": "«نبيت كويس» (نكرة، فاعل):",
    "opts": [
     "ein gute Wein",
     "ein guten Wein",
     "ein guter Wein"
    ],
    "a": 2,
    "err": "adj_end",
    "why": "<b>ein</b> مش موضّحة الجنس، فالصفة بتاخد <b>-er</b> للمذكر.",
    "ok": "<b>ein guter Wein</b> — صح."
   },
   {
    "q": "«بشرب نبيت كويس» (Akkusativ):",
    "opts": [
     "Ich trinke einen gute Wein.",
     "Ich trinke ein guten Wein.",
     "Ich trinke einen guten Wein."
    ],
    "a": 2,
    "err": "adj_end",
    "why": "الأداة <b>einen</b> موضّحة، فالصفة <b>-en</b>.",
    "ok": "<b>einen guten Wein</b> — صح."
   },
   {
    "q": "«بيت صغير» (نكرة، محايد):",
    "opts": [
     "ein kleine Haus",
     "ein kleinen Haus",
     "ein kleines Haus"
    ],
    "a": 2,
    "err": "adj_end",
    "why": "المحايد النكرة: <b>ein kleines Haus</b> — الصفة بتاخد <b>-es</b>.",
    "ok": "<b>ein kleines Haus</b> — صح."
   },
   {
    "q": "«الكتب الجديدة»:",
    "opts": [
     "die neuen Bücher",
     "die neue Bücher",
     "die neuer Bücher"
    ],
    "a": 0,
    "err": "adj_end",
    "why": "الجمع دايمًا <b>-en</b> بعد <b>die</b>.",
    "ok": "<b>die neuen Bücher</b> — صح."
   },
   {
    "q": "مع «der/die/das» في Nominativ النهاية:",
    "opts": [
     "-e",
     "-en",
     "-er"
    ],
    "a": 0,
    "err": "adj_end",
    "why": "المفرد المرفوع بعد <b>der/die/das</b> بياخد <b>-e</b>: der gute Wein.",
    "ok": "<b>-e</b> — صح."
   }
  ]
 },
 {
  "id": "A2.10",
  "title": "السفر والمواعيد والمواقف اليومية",
  "goal": "تتعامل في المطار والقطر والعيادة من غير ما تتلخبط.",
  "grammar": {
   "kicker": "🎬 مشهد · القطر متأخر، وإنت محتاج تغيّر",
   "hook": "واقف على رصيف، القطر متأخر ٤٠ دقيقة، وعندك ميعاد. محتاج تسأل، تعتذر، تغيّر الحجز، وتفهم الرد — كله في دقيقة واحدة.",
   "scene": [
    {
     "who": "A",
     "name": "إنت",
     "de": "Entschuldigung, der Zug hat vierzig Minuten Verspätung. Kann ich umbuchen?",
     "ar": "لو سمحت، القطر متأخر ٤٠ دقيقة. أقدر أغيّر الحجز؟"
    },
    {
     "who": "B",
     "name": "الموظف",
     "de": "Ja, Sie können den nächsten Zug nehmen.",
     "ar": "أيوه، تقدر تاخد القطر اللي بعده."
    },
    {
     "who": "A",
     "name": "إنت",
     "de": "Wann fährt er? Ich habe um zwölf einen Termin.",
     "ar": "بيقوم امتى؟ عندي ميعاد الساعة ١٢."
    },
    {
     "who": "B",
     "name": "الموظف",
     "de": "In zwanzig Minuten. Sie sind dann um elf Uhr da.",
     "ar": "بعد عشرين دقيقة. هتكون هناك الساعة ١١."
    },
    {
     "who": "A",
     "name": "إنت",
     "de": "Perfekt, vielen Dank für Ihre Hilfe.",
     "ar": "تمام، شكرًا جزيلًا على مساعدتك."
    }
   ],
   "title": "الأفعال المساعدة + الطلب المؤدب في المواقف",
   "explain": "في المواقف اليومية بتحتاج تركيبتين: <b>Kann ich…?</b> / <b>Könnte ich…?</b> للطلب، و<b>muss/kann</b> + مصدر في الآخر للخطة: <b>Ich muss den Zug umbuchen</b>، <b>Ich kann den nächsten nehmen</b>. والمفردات اللي بتتكرر: <b>die Verspätung</b> (تأخير)، <b>umsteigen</b> (يغيّر)، <b>der Anschluss</b> (القطر التالي)، <b>die Fahrkarte</b> (التذكرة).",
   "notice": {
    "q": "«Kann ich umbuchen?» و«Ich muss umbuchen» — الاتنين فيهم <b>umbuchen</b> في الآخر. ليه؟",
    "a": "لأن الفعل المساعد (<b>kann/muss</b>) بياخد المكان التاني، والفعل الأصلي بيروح الآخر في صيغة المصدر. نفس الترتيب اللي اتعلمته في A2.4، بس في موقف حقيقي."
   },
   "trap": "⚠️ الفخ: <b>am Montag</b> معناها «يوم الاتنين» (تاريخ)، لكن <b>um acht</b> للساعة. متخلطش: <b>am</b> لليوم، <b>um</b> للساعة.",
   "examples": [
    {
     "de": "Der Zug hat Verspätung.",
     "ar": "القطر متأخر."
    },
    {
     "de": "Ich muss umbuchen.",
     "ar": "لازم أغيّر الحجز."
    },
    {
     "de": "Wann fährt der nächste Zug?",
     "ar": "القطر اللي بعده بيقوم امتى؟"
    },
    {
     "de": "Ich habe am Montag einen Termin.",
     "ar": "عندي ميعاد يوم الاتنين."
    },
    {
     "de": "Könnten Sie mir bitte helfen?",
     "ar": "تقدر تساعدني لو سمحت؟"
    }
   ],
   "after": "دي الجمل اللي هتستخدمها في أي محطة: <b>Hat der Zug Verspätung?</b> · <b>Muss ich umsteigen?</b> · <b>Kann ich umbuchen?</b> — تلات جمل بتخلص الموقف."
  },
  "vocab": [
   {
    "de": "die Verspätung",
    "ar": "التأخير"
   },
   {
    "de": "umbuchen",
    "ar": "يغيّر الحجز"
   },
   {
    "de": "umsteigen",
    "ar": "يغيّر القطر"
   },
   {
    "de": "der Anschluss",
    "ar": "القطر التالي / الربط"
   },
   {
    "de": "die Fahrkarte",
    "ar": "التذكرة"
   },
   {
    "de": "das Gleis",
    "ar": "الرصيف"
   },
   {
    "de": "der Termin",
    "ar": "الميعاد"
   },
   {
    "de": "die Hilfe",
    "ar": "المساعدة"
   },
   {
    "de": "der Flughafen",
    "ar": "المطار"
   },
   {
    "de": "die Praxis",
    "ar": "العيادة"
   }
  ],
  "phrases": [
   {
    "de": "Hat der Zug Verspätung?",
    "ar": "القطر متأخر؟"
   },
   {
    "de": "Muss ich in Köln umsteigen?",
    "ar": "لازم أغيّر في كولونيا؟"
   },
   {
    "de": "Ich möchte einen Termin vereinbaren.",
    "ar": "عايز أحدد ميعاد."
   },
   {
    "de": "Wo ist der Check-in?",
    "ar": "الـcheck-in فين؟"
   }
  ],
  "exercises": [
   {
    "q": "«عايز أحدد ميعاد»:",
    "opts": [
     "Ich möchte einen Termin vereinbaren.",
     "Ich möchte ein Termin vereinbaren.",
     "Ich will einen Termin vereinbart."
    ],
    "a": 0,
    "err": "akk_den",
    "why": "<b>Termin</b> مذكر مفعول ← <b>einen</b>، والفعل في الآخر كمصدر.",
    "ok": "<b>einen Termin vereinbaren</b> — صح."
   },
   {
    "q": "«القطر متأخر»:",
    "opts": [
     "Der Zug ist Verspätung.",
     "Der Zug hat Verspätung.",
     "Der Zug hat verspätet."
    ],
    "a": 1,
    "err": "perfekt",
    "why": "<b>Verspätung haben</b> تعبير ثابت: عند القطر تأخير.",
    "ok": "<b>hat Verspätung</b> — صح."
   },
   {
    "q": "«لازم أغير القطر»:",
    "opts": [
     "Ich muss umsteige.",
     "Ich umsteigen muss.",
     "Ich muss umsteigen."
    ],
    "a": 2,
    "err": "v2",
    "why": "الفعل المساعد تاني، والمصدر <b>umsteigen</b> في الآخر.",
    "ok": "<b>muss umsteigen</b> — صح."
   },
   {
    "q": "«نقدر نأجل الميعاد؟»:",
    "opts": [
     "Können wir den Termin verschieben?",
     "Können wir der Termin verschieben?",
     "Können wir den Termin verschiebt?"
    ],
    "a": 0,
    "err": "akk_den",
    "why": "<b>Termin</b> مفعول مذكر ← <b>den</b>، والفعل مصدر في الآخر.",
    "ok": "<b>den Termin verschieben</b> — صح."
   },
   {
    "q": "«am Montag» معناها؟",
    "opts": [
     "يوم الاتنين",
     "الساعة تمانية",
     "الشهر الجاي"
    ],
    "a": 0,
    "err": null,
    "why": "<b>am</b> + اليوم = يوم محدد. الساعة بتاخد <b>um</b>.",
    "ok": "يوم الاتنين — صح."
   }
  ]
 }
]);
