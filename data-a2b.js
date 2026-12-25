/* A2 — الدروس ٦ إلى ١٠ (ألماني) */
window.LESSONS_A2 = (window.LESSONS_A2 || []).concat([
  {
    id: 'A2.6',
    title: 'حروف الجر: ثابتة ولا بتتغير',
    goal: 'تعرف أي حرف جر بياخد Akkusativ وأي واحد Dativ، ومتى بيتغيروا.',
    grammar: {
      title: 'تلات مجموعات من حروف الجر',
      explain: 'المجموعة الأولى دايمًا <b>Akkusativ</b>: <b>durch</b> (عن طريق)، <b>für</b> (عشان)، <b>gegen</b> (ضد)، <b>ohne</b> (من غير)، <b>um</b> (حوالين/الساعة). المجموعة التانية دايمًا <b>Dativ</b>: <b>aus, bei, mit, nach, seit, von, zu</b> — ودي سهل تحفظها كلمة: <b>aus-bei-mit-nach-seit-von-zu</b>. والمجموعة التالتة بتتغير حسب المعنى (<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>): لو مكان ثابت (فين؟) خد <b>Dativ</b>، ولو حركة (لفين؟) خد <b>Akkusativ</b>.',
      examples: [
        { de: 'Ich komme ohne meinen Bruder.', ar: 'أنا جاي من غير أخويا. (Akkusativ)' },
        { de: 'Das Geschenk ist für dich.', ar: 'الهدية ليك. (Akkusativ)' },
        { de: 'Ich fahre mit dem Bus.', ar: 'بروح بالأتوبيس. (Dativ)' },
        { de: 'Seit einem Jahr lerne ich Deutsch.', ar: 'من سنة بتعلم ألماني. (Dativ)' },
        { de: 'Das Buch liegt auf dem Tisch, aber ich lege es auf den Tisch.', ar: 'الكتاب على الترابيزة (مكان)، لكن أنا بحطه على الترابيزة (حركة).' }
      ]
    },
    vocab: [
      { de: 'durch', ar: 'عن طريق / خلال' },
      { de: 'für', ar: 'عشان / لـ' },
      { de: 'gegen', ar: 'ضد' },
      { de: 'ohne', ar: 'من غير' },
      { de: 'um', ar: 'حوالين / الساعة' },
      { de: 'bei', ar: 'عند' },
      { de: 'seit', ar: 'من (وقت)' },
      { de: 'zu', ar: 'لـ (شخص/مكان)' },
      { de: 'das Geschenk', ar: 'الهدية' },
      { de: 'legen', ar: 'يحط (بحركة)' },
      { de: 'liegen', ar: 'يكون ممدد (بمكان)' },
      { de: 'der Tisch', ar: 'الترابيزة' }
    ],
    phrases: [
      { de: 'Ich arbeite seit drei Jahren hier.', ar: 'بشتغل هنا من تلات سنين.' },
      { de: 'Ohne dich kann ich nicht.', ar: 'من غيرك مش قادر.' },
      { de: 'Wir treffen uns um acht vor dem Kino.', ar: 'هنتقابل الساعة تمانية قدام السينما.' },
      { de: 'Das ist gegen die Regeln.', ar: 'ده ضد القواعد.' }
    ],
    exercises: [
      { q: '«بروح بالأتوبيس»:', opts: ['Ich fahre mit dem Bus.', 'Ich fahre mit den Bus.', 'Ich fahre mit der Bus.', 'Ich fahre mit das Bus.'], a: 0, de: true },
      { q: '«الهدية ليك»:', opts: ['Das Geschenk ist für dich.', 'Das Geschenk ist für dir.', 'Das Geschenk ist für du.', 'Das Geschenk ist für dein.'], a: 0, de: true },
      { q: 'حرف دايمًا Akkusativ:', opts: ['ohne', 'mit', 'bei', 'seit'], a: 0 },
      { q: '«الكتاب على الترابيزة» (مكان):', opts: ['Das Buch liegt auf dem Tisch.', 'Das Buch liegt auf den Tisch.', 'Das Buch legt auf dem Tisch.', 'Das Buch liegt auf der Tisch.'], a: 0, de: true },
      { q: '«أنا بحطه على الترابيزة» (حركة):', opts: ['Ich lege es auf den Tisch.', 'Ich lege es auf dem Tisch.', 'Ich liege es auf den Tisch.', 'Ich lege es auf der Tisch.'], a: 0, de: true }
    ]
  },
  {
    id: 'A2.7',
    title: 'الجمل الثانوية: weil, dass, wenn',
    goal: 'تربط جملتين وتقول «عشان»، «إن»، «لو» بترتيب ألماني صح.',
    grammar: {
      title: 'بعد weil/dass/wenn الفعل بيروح آخر الجملة',
      explain: 'لما تربط جملتين بأداة زي <b>weil</b> (عشان)، <b>dass</b> (إن)، <b>wenn</b> (لو/لما)، <b>obwohl</b> (رغم إن)، <b>ob</b> (إذا كانت)، الفعل <b>بيتحرك لآخر الجملة</b>: <b>Ich lerne Deutsch, weil ich in Deutschland arbeiten will</b>. لاحظ: <b>will</b> في الآخر. ولو الجملة الثانوية جت الأول، الجملة الأساسية بتبدأ بالفعل: <b>Weil ich arbeiten will, lerne ich Deutsch</b> — لأن الجملة الثانوية بقت العنصر الأول، فالفعل بتاع الجملة الأساسية بييجي على طول بعد الفاصلة.',
      examples: [
        { de: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten will.', ar: 'بتعلم ألماني عشان عايز أشتغل في ألمانيا.' },
        { de: 'Ich glaube, dass er morgen kommt.', ar: 'أعتقد إنه جاي بكرة.' },
        { de: 'Wenn ich Zeit habe, gehe ich ins Kino.', ar: 'لو عندي وقت، بروح السينما.' },
        { de: 'Obwohl es regnet, gehe ich spazieren.', ar: 'رغم إن الدنيا بتمطر، بروح أتمشى.' },
        { de: 'Ich weiß nicht, ob er kommt.', ar: 'مش عارف إذا كان جاي ولا لأ.' }
      ]
    },
    vocab: [
      { de: 'weil', ar: 'عشان' },
      { de: 'dass', ar: 'إن' },
      { de: 'wenn', ar: 'لو / لما' },
      { de: 'obwohl', ar: 'رغم إن' },
      { de: 'ob', ar: 'إذا كان (ولا لأ)' },
      { de: 'deshalb', ar: 'عشان كده' },
      { de: 'der Grund', ar: 'السبب' },
      { de: 'glauben', ar: 'يعتقد' },
      { de: 'regnen', ar: 'بتمطر' },
      { de: 'der Termin', ar: 'الميعاد' }
    ],
    phrases: [
      { de: 'Ich komme später, weil ich noch arbeite.', ar: 'هجيب متأخر عشان لسه بشتغل.' },
      { de: 'Ich hoffe, dass du kommst.', ar: 'أتمنى إنك تيجي.' },
      { de: 'Wenn du willst, können wir zusammen lernen.', ar: 'لو عايز، نقدر نتعلم مع بعض.' },
      { de: 'Sie sagt, dass sie keine Zeit hat.', ar: 'بتقول إن معندهاش وقت.' }
    ],
    exercises: [
      { q: '«بتعلم ألماني عشان عايز أشتغل»:', opts: ['Ich lerne Deutsch, weil ich arbeiten will.', 'Ich lerne Deutsch, weil ich will arbeiten.', 'Ich lerne Deutsch, weil will ich arbeiten.', 'Ich lerne Deutsch, weil ich arbeiten wolle nicht.'], a: 0, de: true },
      { q: 'بعد «dass» الفعل بيجي فين؟', opts: ['آخر الجملة', 'تاني عنصر', 'أول الجملة', 'قبل الفاعل'], a: 0 },
      { q: '«لو عندي وقت، بروح السينما»:', opts: ['Wenn ich Zeit habe, gehe ich ins Kino.', 'Wenn ich habe Zeit, gehe ich ins Kino.', 'Wenn ich Zeit habe, ich gehe ins Kino.', 'Wenn Zeit ich habe, ich gehe ins Kino.'], a: 0, de: true },
      { q: '«obwohl» معناها؟', opts: ['رغم إن', 'عشان', 'لو', 'بعد ما'], a: 0 },
      { q: '«مش عارف إذا كان جاي»:', opts: ['Ich weiß nicht, ob er kommt.', 'Ich weiß nicht, ob kommt er.', 'Ich weiß nicht, dass er kommt.', 'Ich weiß nicht, wenn er kommt.'], a: 0, de: true }
    ]
  },
  {
    id: 'A2.8',
    title: 'المقارنة: größer, am größten',
    goal: 'تقارن بين حاجتين وتقول «أكتر» و«الأكتر» صح.',
    grammar: {
      title: 'Komparativ + als، وSuperlativ بـ am',
      explain: 'المقارنة: <b>-er</b> + <b>als</b>: <b>Berlin ist größer als Bonn</b> (برلين أكبر من بون). والتفضيل: <b>am -sten</b>: <b>Berlin ist am größten</b>. كلمات شاذة لازم تحفظها: <b>gut → besser → am besten</b>، <b>viel → mehr → am meisten</b>، <b>gern → lieber → am liebsten</b>، <b>hoch → höher → am höchsten</b>. ولو التساوي: <b>so ... wie</b>: <b>Er ist so groß wie ich</b> (هو طويل زيي).',
      examples: [
        { de: 'Der Zug ist schneller als der Bus.', ar: 'القطر أسرع من الأتوبيس.' },
        { de: 'Das ist das beste Restaurant in der Stadt.', ar: 'ده أحسن مطعم في المدينة.' },
        { de: 'Ich trinke lieber Tee als Kaffee.', ar: 'بشرب شاي أكتر من القهوة (أفضل عندي).' },
        { de: 'Sie ist so fleißig wie ihr Bruder.', ar: 'هي مجتهدة زي أخوها.' },
        { de: 'Am liebsten bleibe ich zu Hause.', ar: 'أكتر حاجة بحبها إني أفضل في البيت.' }
      ]
    },
    vocab: [
      { de: 'größer', ar: 'أكبر' },
      { de: 'schneller', ar: 'أسرع' },
      { de: 'besser', ar: 'أحسن' },
      { de: 'am besten', ar: 'الأحسن' },
      { de: 'lieber', ar: 'أفضل (بحب أكتر)' },
      { de: 'am liebsten', ar: 'أكتر حاجة بحبها' },
      { de: 'mehr', ar: 'أكتر' },
      { de: 'als', ar: 'من (في المقارنة)' },
      { de: 'wie', ar: 'زي (في التساوي)' },
      { de: 'fleißig', ar: 'مجتهد' },
      { de: 'teuer', ar: 'غالي' },
      { de: 'billig', ar: 'رخيص' }
    ],
    phrases: [
      { de: 'Das ist teurer als ich dachte.', ar: 'ده أغلى مما كنت فاكر.' },
      { de: 'Welcher Zug ist der schnellste?', ar: 'أنهي قطر هو الأسرع؟' },
      { de: 'Ich fahre lieber mit dem Fahrrad.', ar: 'أفضل أروح بالعجلة.' },
      { de: 'Im Sommer sind die Tage länger.', ar: 'في الصيف الأيام بتبقى أطول.' }
    ],
    exercises: [
      { q: '«القطر أسرع من الأتوبيس»:', opts: ['Der Zug ist schneller als der Bus.', 'Der Zug ist schneller wie der Bus.', 'Der Zug ist mehr schnell als der Bus.', 'Der Zug ist schnell als der Bus.'], a: 0, de: true },
      { q: 'التفضيل من «gut»:', opts: ['am besten', 'am gutsten', 'am gutesten', 'guter'], a: 0, de: true },
      { q: 'التساوي بنستخدم:', opts: ['so ... wie', 'so ... als', 'mehr ... wie', '-er ... als'], a: 0 },
      { q: '«بشرب شاي أكتر من القهوة» (بحب أكتر):', opts: ['Ich trinke lieber Tee als Kaffee.', 'Ich trinke gern Tee als Kaffee.', 'Ich trinke mehr gern Tee wie Kaffee.', 'Ich trinke am liebsten Tee als Kaffee.'], a: 0, de: true },
      { q: '«mehr» هي مقارنة:', opts: ['viel', 'gut', 'gern', 'hoch'], a: 0 }
    ]
  },
  {
    id: 'A2.9',
    title: 'الصفة قبل الاسم: نهاياتها',
    goal: 'تحط الصفة قبل الاسم وتخلي نهايتها صح — أهم حاجة بتفرق في الألماني.',
    grammar: {
      title: 'Adjektivendungen: النهاية بتعتمد على الأداة والحالة',
      explain: 'الصفة قبل الاسم بتاخد نهاية. مع الأداة المعرفة (<b>der/die/das</b>) في <b>Nominativ</b>: <b>der gute Wein</b>، <b>die gute Suppe</b>، <b>das gute Brot</b>، والجمع <b>die guten Kinder</b>. في <b>Akkusativ</b> المذكر بس بيتغير: <b>den guten Wein</b>. مع الأداة النكرة (<b>ein/eine</b>) النهاية بتشيل الشغل اللي الأداة مش بتقوله: <b>ein guter Wein</b>، <b>eine gute Suppe</b>، <b>ein gutes Brot</b>، و<b>einen guten Wein</b> في Akkusativ. القاعدة العملية: لو الأداة مش موضّحة الجنس، الصفة بتوضّحه بـ <b>-er</b> (مذكر) أو <b>-es</b> (محايد).',
      examples: [
        { de: 'Der gute Wein ist teuer.', ar: 'النبيت الكويس غالي.' },
        { de: 'Ich trinke einen guten Wein.', ar: 'بشرب نبيت كويس. (Akkusativ مذكر)' },
        { de: 'Ein guter Wein kostet mehr.', ar: 'النبيت الكويس بيكلف أكتر. (نكرة مذكر)' },
        { de: 'Das ist ein kleines Haus.', ar: 'ده بيت صغير. (نكرة محايد)' },
        { de: 'Die neuen Bücher sind hier.', ar: 'الكتب الجديدة هنا.' }
      ]
    },
    vocab: [
      { de: 'gut', ar: 'كويس' },
      { de: 'klein', ar: 'صغير' },
      { de: 'groß', ar: 'كبير' },
      { de: 'neu', ar: 'جديد' },
      { de: 'alt', ar: 'قديم' },
      { de: 'der Wein', ar: 'النبيت' },
      { de: 'die Suppe', ar: 'الشوربة' },
      { de: 'das Brot', ar: 'العيش' },
      { de: 'das Buch', ar: 'الكتاب' },
      { de: 'die Bücher', ar: 'الكتب' },
      { de: 'teuer', ar: 'غالي' },
      { de: 'schön', ar: 'جميل' }
    ],
    phrases: [
      { de: 'Ich hätte gern ein kaltes Wasser.', ar: 'عايز مية ساقعة لو سمحت.' },
      { de: 'Das ist eine schöne Wohnung.', ar: 'دي شقة جميلة.' },
      { de: 'Der neue Lehrer kommt morgen.', ar: 'المدرّس الجديد جاي بكرة.' },
      { de: 'Wir haben ein kleines Problem.', ar: 'عندنا مشكلة صغيرة.' }
    ],
    exercises: [
      { q: '«نبيت كويس» (نكرة، فاعل):', opts: ['ein guter Wein', 'ein gute Wein', 'ein gutes Wein', 'ein guten Wein'], a: 0, de: true },
      { q: '«بشرب نبيت كويس» (Akkusativ):', opts: ['einen guten Wein', 'einen guter Wein', 'ein guten Wein', 'einen gute Wein'], a: 0, de: true },
      { q: '«بيت صغير» (نكرة، محايد):', opts: ['ein kleines Haus', 'ein kleiner Haus', 'ein kleine Haus', 'ein kleinen Haus'], a: 0, de: true },
      { q: '«الكتب الجديدة»:', opts: ['die neuen Bücher', 'die neue Bücher', 'die neuer Bücher', 'der neuen Bücher'], a: 0, de: true },
      { q: 'مع «der/die/das» في Nominativ النهاية:', opts: ['-e', '-er', '-es', '-en'], a: 0 }
    ]
  },
  {
    id: 'A2.10',
    title: 'السفر والمواعيد والمواقف اليومية',
    goal: 'تتعامل في المطار والقطر والعيادة من غير ما تتلخبط.',
    grammar: {
      title: 'المواقف اللي هتحتاجها كل يوم',
      explain: 'في السفر والمواعيد هتستخدم تراكيب ثابتة: <b>Ich möchte einen Termin vereinbaren</b> (عايز أحدد ميعاد)، <b>Wann haben Sie Zeit?</b> (امتى عندكم وقت؟)، <b>Ich muss umsteigen</b> (لازم أغير القطر)، <b>Wo ist der Bahnsteig?</b> (الرصيف فين؟)، <b>Ich verpasse den Zug</b> (هيفوتني القطر). وافتكر: <b>an</b> + Dativ للميعاد: <b>am Montag</b>، <b>um</b> + الساعة: <b>um neun</b>، و<b>von ... bis</b> للمدة.',
      examples: [
        { de: 'Ich möchte einen Termin vereinbaren.', ar: 'عايز أحدد ميعاد.' },
        { de: 'Der Zug hat zwanzig Minuten Verspätung.', ar: 'القطر متأخر عشرين دقيقة.' },
        { de: 'Ich muss in Frankfurt umsteigen.', ar: 'لازم أغير القطر في فرانكفورت.' },
        { de: 'Wo ist der Bahnsteig drei?', ar: 'الرصيف تلاتة فين؟' },
        { de: 'Können wir den Termin verschieben?', ar: 'نقدر نأجل الميعاد؟' }
      ]
    },
    vocab: [
      { de: 'der Termin', ar: 'الميعاد' },
      { de: 'vereinbaren', ar: 'يحدد (ميعاد)' },
      { de: 'verschieben', ar: 'يأجل' },
      { de: 'die Verspätung', ar: 'التأخير' },
      { de: 'umsteigen', ar: 'يغير (قطر/طيارة)' },
      { de: 'der Bahnsteig', ar: 'الرصيف' },
      { de: 'die Fahrkarte', ar: 'التذكرة' },
      { de: 'der Flughafen', ar: 'المطار' },
      { de: 'die Praxis', ar: 'العيادة' },
      { de: 'der Kunde', ar: 'العميل' },
      { de: 'pünktlich', ar: 'في المواعيد' },
      { de: 'leider', ar: 'للأسف' }
    ],
    phrases: [
      { de: 'Ich habe eine Frage zur Rechnung.', ar: 'عندي سؤال عن الفاتورة.' },
      { de: 'Der Flug ist pünktlich.', ar: 'الطيارة في المواعيد.' },
      { de: 'Könnten Sie das bitte wiederholen?', ar: 'ممكن تعيد لو سمحت؟' },
      { de: 'Ich bin neu hier und kenne mich nicht aus.', ar: 'أنا جديد هنا ومش عارف الطرق.' }
    ],
    exercises: [
      { q: '«عايز أحدد ميعاد»:', opts: ['Ich möchte einen Termin vereinbaren.', 'Ich möchte einen Termin machen lassen.', 'Ich will einen Termin vereinbaren lassen.', 'Ich möchte ein Termin vereinbaren.'], a: 0, de: true },
      { q: '«القطر متأخر»:', opts: ['Der Zug hat Verspätung.', 'Der Zug ist verspätet worden.', 'Der Zug hat verspät.', 'Der Zug verspätet.'], a: 0, de: true },
      { q: '«لازم أغير القطر»:', opts: ['Ich muss umsteigen.', 'Ich muss umsteigen lassen.', 'Ich muss einsteigen.', 'Ich muss aussteigen um.'], a: 0, de: true },
      { q: '«نقدر نأجل الميعاد؟»:', opts: ['Können wir den Termin verschieben?', 'Können wir den Termin verschiebt?', 'Können wir verschieben den Termin?', 'Können wir den Termin verschiebung?'], a: 0, de: true },
      { q: '«am Montag» معناها؟', opts: ['يوم الاتنين', 'الساعة الاتنين', 'في الاتنين', 'قبل الاتنين'], a: 0 }
    ]
  }
]);
