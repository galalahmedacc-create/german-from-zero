/* A2 — الدروس ١ إلى ٥ (ألماني) */
window.LESSONS_A2 = [
  {
    id: 'A2.1',
    title: 'الماضي التام: Perfekt',
    goal: 'تحكي عن حاجة حصلت خلاص: «أنا اشتغلت»، «أنا رحت برلين».',
    grammar: {
      title: 'haben/sein + Partizip II في آخر الجملة',
      explain: 'أكتر ماضي بتستخدمه في الكلام هو <b>Perfekt</b>: فعل مساعد (<b>haben</b> غالبًا، أو <b>sein</b> مع الحركة وتغير الحالة) + <b>Partizip II</b> في آخر الجملة. الأفعال العادية: <b>ge</b> + الجذر + <b>t</b>: arbeiten ← <b>gearbeitet</b>، machen ← <b>gemacht</b>، lernen ← <b>gelernt</b>. الأفعال الشاذة: <b>ge</b> + جذر متغير + <b>en</b>: essen ← <b>gegessen</b>، trinken ← <b>getrunken</b>، lesen ← <b>gelesen</b>، fahren ← <b>gefahren</b>. و<b>sein</b> بنستخدمها مع الحركة: <b>Ich bin nach Berlin gefahren</b>، ومع <b>bleiben</b>: <b>Ich bin zu Hause geblieben</b>.',
      examples: [
        { de: 'Ich habe gestern gearbeitet.', ar: 'أنا اشتغلت امبارح.' },
        { de: 'Wir haben zusammen gegessen.', ar: 'إحنا أكلنا مع بعض.' },
        { de: 'Ich bin nach Berlin gefahren.', ar: 'أنا رحت برلين.' },
        { de: 'Er hat das Buch gelesen.', ar: 'هو قرا الكتاب.' },
        { de: 'Sie ist zu Hause geblieben.', ar: 'هي فضلت في البيت.' }
      ]
    },
    vocab: [
      { de: 'gestern', ar: 'امبارح' },
      { de: 'gemacht', ar: 'عمل (Partizip)' },
      { de: 'gearbeitet', ar: 'اشتغل (Partizip)' },
      { de: 'gegessen', ar: 'أكل (Partizip)' },
      { de: 'getrunken', ar: 'شرب (Partizip)' },
      { de: 'gelesen', ar: 'قرا (Partizip)' },
      { de: 'gefahren', ar: 'راح / ساق (Partizip)' },
      { de: 'gegangen', ar: 'مشي (Partizip)' },
      { de: 'gekommen', ar: 'جيه (Partizip)' },
      { de: 'geblieben', ar: 'فضل (Partizip)' },
      { de: 'schon', ar: 'خلاص / بالفعل' },
      { de: 'noch nie', ar: 'عمري ما' }
    ],
    phrases: [
      { de: 'Was hast du gestern gemacht?', ar: 'عملت إيه امبارح؟' },
      { de: 'Ich habe einen Termin gemacht.', ar: 'عملت ميعاد.' },
      { de: 'Ich bin noch nie in Deutschland gewesen.', ar: 'عمري ما رحت ألمانيا.' },
      { de: 'Wir haben lange gesprochen.', ar: 'اتكلمنا كتير.' }
    ],
    exercises: [
      { q: '«اشتغلت امبارح»:', opts: ['Ich habe gestern gearbeitet.', 'Ich bin gestern gearbeitet.', 'Ich habe gestern gearbeit.', 'Ich gearbeitet habe gestern.'], a: 0, de: true },
      { q: 'Partizip من «essen»:', opts: ['gegessen', 'geesst', 'geessen', 'esst'], a: 0, de: true },
      { q: '«رحت برلين»:', opts: ['Ich bin nach Berlin gefahren.', 'Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahrt.', 'Ich habe nach Berlin gefahrt.'], a: 0, de: true },
      { q: 'بنستخدم «sein» في Perfekt مع:', opts: ['أفعال الحركة وتغير الحالة', 'كل الأفعال', 'الأفعال الشاذة بس', 'الأفعال العادية'], a: 0 },
      { q: 'Partizip من «trinken»:', opts: ['getrunken', 'getrinkt', 'getrankt', 'trunken'], a: 0, de: true }
    ]
  },
  {
    id: 'A2.2',
    title: 'الماضي البسيط: war و hatte',
    goal: 'تقول «كنت» و«كان عندي» في الحكاية.',
    grammar: {
      title: 'Präteritum: war (كان) و hatte (كان عنده)',
      explain: '<b>sein</b> و<b>haben</b> في الماضي البسيط (<b>Präteritum</b>) أكتر شكلين هتسمعهم في الكلام والحكايات: <b>war</b> (كنت/كان) و<b>hatte</b> (كان عندي/كان عنده). <b>war</b>: ich war، du warst، er/sie/es war، wir waren، ihr wart، sie/Sie waren. <b>hatte</b>: ich hatte، du hattest، er hatte، wir hatten، ihr hattet، sie hatten. الفرق عن Perfekt: دول قصيرين وبنستخدمهم في الحكاية والكلام اليومي، وباقي الأفعال بتفضل Perfekt في الكلام.',
      examples: [
        { de: 'Ich war gestern zu Hause.', ar: 'كنت في البيت امبارح.' },
        { de: 'Wo warst du?', ar: 'كنت فين؟' },
        { de: 'Wir waren in Berlin.', ar: 'كنا في برلين.' },
        { de: 'Ich hatte keine Zeit.', ar: 'مكانش عندي وقت.' },
        { de: 'Sie hatten ein Problem.', ar: 'كان عندهم مشكلة.' }
      ]
    },
    vocab: [
      { de: 'war', ar: 'كان (أنا/هو/هي)' },
      { de: 'hatte', ar: 'كان عنده' },
      { de: 'gestern', ar: 'امبارح' },
      { de: 'letzte Woche', ar: 'الأسبوع اللي فات' },
      { de: 'damals', ar: 'ساعتها / في الوقت ده' },
      { de: 'zu Hause', ar: 'في البيت' },
      { de: 'krank', ar: 'عيان' },
      { de: 'der Urlaub', ar: 'الإجازة' },
      { de: 'müde', ar: 'تعبان' },
      { de: 'deshalb', ar: 'عشان كده' }
    ],
    phrases: [
      { de: 'Ich war krank, deshalb war ich nicht da.', ar: 'كنت عيان، عشان كده مكنتش موجود.' },
      { de: 'Letzte Woche hatten wir Urlaub.', ar: 'الأسبوع اللي فات كان عندنا إجازة.' },
      { de: 'Wie war es?', ar: 'كان إيه الأخبار؟ / كان عامل إيه؟' },
      { de: 'Es war sehr schön.', ar: 'كان جميل جدًا.' }
    ],
    exercises: [
      { q: '«كنت في البيت امبارح»:', opts: ['Ich war gestern zu Hause.', 'Ich hatte gestern zu Hause.', 'Ich bin gestern zu Hause gewesen war.', 'Ich ware gestern zu Hause.'], a: 0, de: true },
      { q: '«du» مع «sein» في الماضي:', opts: ['du warst', 'du war', 'du wart', 'du warest'], a: 0, de: true },
      { q: '«مكانش عندي وقت»:', opts: ['Ich hatte keine Zeit.', 'Ich war keine Zeit.', 'Ich hatte nicht Zeit.', 'Ich habe keine Zeit gehabt war.'], a: 0, de: true },
      { q: '«hatte» معناها؟', opts: ['كان عنده', 'كان', 'هيكون', 'عنده'], a: 0 },
      { q: '«Wie war es?» معناها؟', opts: ['كان عامل إيه؟', 'كان فين؟', 'هو مين؟', 'امتى كان؟'], a: 0, de: true }
    ]
  },
  {
    id: 'A2.3',
    title: 'الأفعال المنفصلة: aufstehen, anrufen',
    goal: 'تستخدم أفعال بتنفصل لجزئين في الجملة، وتقولها صح في الماضي.',
    grammar: {
      title: 'البادئة بتطلع آخر الجملة',
      explain: 'فيه أفعال بتبدأ ببادئة (<b>auf-, an-, ein-, mit-, fern-</b>) وبتنفصل في الجملة: البادئة بتروح آخر الجملة. <b>aufstehen</b> (يصحي): <b>Ich stehe um sieben Uhr auf</b>. <b>anrufen</b> (يتصل): <b>Ich rufe dich an</b>. <b>einkaufen</b>: <b>Wir kaufen im Supermarkt ein</b>. <b>mitkommen</b>: <b>Kommst du mit?</b>. في <b>Perfekt</b> البادئة بتلزق في الـ Partizip: <b>aufgestanden</b>، <b>angerufen</b>، <b>eingekauft</b>. وفي المقابل فيه أفعال بادئتها <b>غير منفصلة</b> (<b>be-, ver-, er-</b>): <b>verstehen</b> ← <b>Ich verstehe</b> (ومفيش ge- في الماضي: <b>verstanden</b>).',
      examples: [
        { de: 'Ich stehe jeden Tag um sieben Uhr auf.', ar: 'بصحى كل يوم الساعة سبعة.' },
        { de: 'Ich rufe dich später an.', ar: 'هتصل بيك بعدين.' },
        { de: 'Wir kaufen heute ein.', ar: 'إحنا هنشتري النهارده.' },
        { de: 'Ich habe dich gestern angerufen.', ar: 'اتصلت بيك امبارح.' },
        { de: 'Ich habe das nicht verstanden.', ar: 'أنا مفهمتش ده.' }
      ]
    },
    vocab: [
      { de: 'aufstehen', ar: 'يصحى من النوم' },
      { de: 'anrufen', ar: 'يتصل بـ' },
      { de: 'einkaufen', ar: 'يشتري (من السوق)' },
      { de: 'mitkommen', ar: 'يجي مع' },
      { de: 'fernsehen', ar: 'يتفرج على التلفزيون' },
      { de: 'anfangen', ar: 'يبدأ' },
      { de: 'verstehen', ar: 'يفهم' },
      { de: 'bezahlen', ar: 'يدفع' },
      { de: 'aufgestanden', ar: 'صحى (Partizip)' },
      { de: 'angerufen', ar: 'اتصل (Partizip)' },
      { de: 'später', ar: 'بعدين' },
      { de: 'der Supermarkt', ar: 'السوبر ماركت' }
    ],
    phrases: [
      { de: 'Der Kurs fängt um neun an.', ar: 'الكورس بيبدأ الساعة تسعة.' },
      { de: 'Kommst du mit?', ar: 'تيجي معانا؟' },
      { de: 'Ich sehe abends fern.', ar: 'بتفرج على التلفزيون بالليل.' },
      { de: 'Wer bezahlt?', ar: 'مين هيدفع؟' }
    ],
    exercises: [
      { q: '«بصحى الساعة سبعة»:', opts: ['Ich stehe um sieben Uhr auf.', 'Ich aufstehe um sieben Uhr.', 'Ich stehe auf um sieben Uhr.', 'Ich um sieben Uhr aufstehe.'], a: 0, de: true },
      { q: '«اتصلت بيك امبارح»:', opts: ['Ich habe dich gestern angerufen.', 'Ich habe dich gestern gerufen an.', 'Ich habe gestern angerufen dich.', 'Ich habe dich gestern anrufen.'], a: 0, de: true },
      { q: 'البادئة في الأفعال المنفصلة بتروح فين؟', opts: ['آخر الجملة', 'أول الجملة', 'قبل الفعل', 'بتختفي'], a: 0 },
      { q: 'Partizip من «einkaufen»:', opts: ['eingekauft', 'gekauft ein', 'geeinkauft', 'einkaufen'], a: 0, de: true },
      { q: '«verstehen» في الماضي:', opts: ['verstanden', 'geverstanden', 'verstandet', 'verstehen gehabt'], a: 0, de: true }
    ]
  },
  {
    id: 'A2.4',
    title: 'الأفعال المساعدة: können, müssen, wollen',
    goal: 'تقول «أقدر»، «لازم»، «عايز» وتحط الفعل التاني في آخره.',
    grammar: {
      title: 'Modalverben: الفعل التاني في آخر الجملة',
      explain: 'الأفعال المساعدة (<b>Modalverben</b>): <b>können</b> (يقدر)، <b>müssen</b> (لازم)، <b>wollen</b> (عايز بقوة)، <b>dürfen</b> (مسموح له)، <b>sollen</b> (المفروض)، <b>mögen</b> (يحب). القاعدة المهمة: الفعل المساعد بياخد مكان الفعل التاني، والفعل الأصلي بيروح <b>آخر الجملة</b> في صيغة المصدر: <b>Ich muss heute arbeiten</b> (لازم أشتغل النهارده). التصريف: ich kann، du kannst، er kann، wir können، ihr könnt، sie können — وخد بالك إن ich و er نفس الشكل بدون نهاية: <b>ich muss</b>، <b>er muss</b>.',
      examples: [
        { de: 'Ich kann gut kochen.', ar: 'أنا بطبخ كويس.' },
        { de: 'Du musst mehr lernen.', ar: 'لازم تتعلم أكتر.' },
        { de: 'Wir wollen nach Deutschland fahren.', ar: 'إحنا عايزين نسافر ألمانيا.' },
        { de: 'Darf ich hier rauchen?', ar: 'مسموح أدخن هنا؟' },
        { de: 'Du sollst mehr schlafen.', ar: 'المفروض تنام أكتر.' }
      ]
    },
    vocab: [
      { de: 'können', ar: 'يقدر' },
      { de: 'müssen', ar: 'لازم' },
      { de: 'wollen', ar: 'عايز (بقوة)' },
      { de: 'dürfen', ar: 'مسموح له' },
      { de: 'sollen', ar: 'المفروض' },
      { de: 'mögen', ar: 'يحب' },
      { de: 'rauchen', ar: 'يدخن' },
      { de: 'schlafen', ar: 'ينام' },
      { de: 'kochen', ar: 'يطبخ' },
      { de: 'hier', ar: 'هنا' },
      { de: 'mehr', ar: 'أكتر' },
      { de: 'leider', ar: 'للأسف' }
    ],
    phrases: [
      { de: 'Ich kann heute nicht kommen.', ar: 'مش قادر أجي النهارده.' },
      { de: 'Wir müssen jetzt gehen.', ar: 'لازم نمشي دلوقتي.' },
      { de: 'Ich möchte etwas trinken.', ar: 'عايز أشرب حاجة.' },
      { de: 'Leider darf ich nicht.', ar: 'للأسف مش مسموح لي.' }
    ],
    exercises: [
      { q: '«لازم أشتغل النهارده»:', opts: ['Ich muss heute arbeiten.', 'Ich muss heute arbeite.', 'Ich arbeiten muss heute.', 'Ich heute muss arbeiten.'], a: 0, de: true },
      { q: '«er» مع «können»:', opts: ['er kann', 'er könnt', 'er kannt', 'er können'], a: 0, de: true },
      { q: '«مش قادر أجي»:', opts: ['Ich kann nicht kommen.', 'Ich kann nicht komme.', 'Ich nicht kann kommen.', 'Ich kann kommen nicht.'], a: 0, de: true },
      { q: '«dürfen» معناها؟', opts: ['مسموح له', 'لازم', 'يقدر', 'عايز'], a: 0 },
      { q: 'الفعل الأصلي بعد الفعل المساعد بيجي فين؟', opts: ['آخر الجملة', 'بعد الفعل المساعد على طول', 'أول الجملة', 'قبل الفاعل'], a: 0 }
    ]
  },
  {
    id: 'A2.5',
    title: 'أفعال وحروف بتحتاج Dativ',
    goal: 'تستخدم mir, dir, ihm صح مع أفعال زي helfen و gefallen.',
    grammar: {
      title: 'الفعل اللي بياخد Dativ',
      explain: 'فيه أفعال مش بتاخد مفعول عادي (Akkusativ) لكن <b>Dativ</b>: <b>helfen</b> (يساعد)، <b>danken</b> (يشكر)، <b>gefallen</b> (يعجب)، <b>gehören</b> (يخص)، <b>passen</b> (يناسب)، <b>schmecken</b> (طعمه)، <b>antworten</b> (يرد). الضمائر في Dativ: <b>mir</b> (لي)، <b>dir</b> (لك)، <b>ihm</b> (له)، <b>ihr</b> (لها)، <b>uns</b> (لنا)، <b>euch</b> (لكم)، <b>ihnen/Ihnen</b> (لهم/لحضرتك). أمثلة: <b>Kannst du mir helfen?</b>، <b>Das gefällt mir</b>، <b>Der Kaffee schmeckt mir</b>، <b>Das Buch gehört ihm</b>.',
      examples: [
        { de: 'Kannst du mir bitte helfen?', ar: 'تقدر تساعدني لو سمحت؟' },
        { de: 'Das gefällt mir sehr gut.', ar: 'ده عاجبني جدًا.' },
        { de: 'Der Kaffee schmeckt mir nicht.', ar: 'القهوة مش عاجباني في الطعم.' },
        { de: 'Ich danke dir für die Hilfe.', ar: 'شكرًا لك على المساعدة.' },
        { de: 'Passt dir der Termin?', ar: 'الميعاد يناسبك؟' }
      ]
    },
    vocab: [
      { de: 'helfen', ar: 'يساعد' },
      { de: 'danken', ar: 'يشكر' },
      { de: 'gefallen', ar: 'يعجب' },
      { de: 'gehören', ar: 'يخص' },
      { de: 'passen', ar: 'يناسب' },
      { de: 'schmecken', ar: 'طعمه (كويس)' },
      { de: 'antworten', ar: 'يرد' },
      { de: 'mir', ar: 'لي / ـني (Dativ)' },
      { de: 'dir', ar: 'لك' },
      { de: 'ihm', ar: 'له' },
      { de: 'ihr', ar: 'لها' },
      { de: 'die Hilfe', ar: 'المساعدة' }
    ],
    phrases: [
      { de: 'Das passt mir gut.', ar: 'ده يناسبني كويس.' },
      { de: 'Wie gefällt dir Berlin?', ar: 'برلين عاجبتك إزاي؟' },
      { de: 'Ich kann dir nicht antworten.', ar: 'مش قادر أرد عليك.' },
      { de: 'Das gehört nicht mir.', ar: 'ده مش بتاعي.' }
    ],
    exercises: [
      { q: '«تقدر تساعدني؟»:', opts: ['Kannst du mir helfen?', 'Kannst du mich helfen?', 'Kannst du ich helfen?', 'Kannst du mein helfen?'], a: 0, de: true },
      { q: '«ده عاجبني»:', opts: ['Das gefällt mir.', 'Das gefällt mich.', 'Das gefalle ich.', 'Das gefällt mein.'], a: 0, de: true },
      { q: '«لها» في Dativ:', opts: ['ihr', 'ihm', 'sie', 'ihre'], a: 0 },
      { q: '«Der Kaffee schmeckt mir» معناها؟', opts: ['القهوة طعمها عاجبني', 'القهوة بتاعتي', 'القهوة ساخنة', 'القهوة عايزة سكر'], a: 0, de: true },
      { q: '«antworten» بياخد:', opts: ['Dativ', 'Akkusativ', 'Nominativ', 'مفيش مفعول'], a: 0 }
    ]
  }
];
