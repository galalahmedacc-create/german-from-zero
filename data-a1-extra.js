/* A1 — حوارات وتدريب نطق */
window.DIALOGUES_A1 = [
  {
    id: 'D-A1.1',
    level: 'A1',
    title: 'في المقهى',
    scene: 'قاعد في مقهى في برلين وعايز تطلب قهوة وحاجة حلوة. الجرسون بيسألك.',
    lines: [
      { who: 'A', de: 'Guten Tag! Was möchten Sie?', ar: 'نهارك سعيد! تحب تطلب إيه؟' },
      { who: 'B', de: 'Ich möchte einen Kaffee, bitte.', ar: 'عايز قهوة لو سمحت.' },
      { who: 'A', de: 'Mit Milch und Zucker?', ar: 'باللبن والسكر؟' },
      { who: 'B', de: 'Nur mit Milch, bitte. Und ein Stück Kuchen.', ar: 'باللبن بس لو سمحت. وقطعة كيك.' },
      { who: 'A', de: 'Sehr gern. Noch etwas?', ar: 'بكل سرور. حاجة تانية؟' },
      { who: 'B', de: 'Nein, danke. Was macht das?', ar: 'لأ شكرًا. الحساب كام؟' },
      { who: 'A', de: 'Das macht sechs Euro fünfzig.', ar: 'الحساب ستة يورو وخمسين.' },
      { who: 'B', de: 'Hier bitte. Stimmt so.', ar: 'اتفضل. الباقي ليك.' }
    ],
    q: {
      q: 'طلب إيه بالظبط؟',
      opts: ['قهوة باللبن من غير سكر + قطعة كيك', 'قهوة بالسكر واللبن', 'شاي وحاجة حلوة', 'قهوة سادة بس'],
      a: 0,
      why: 'قال «Nur mit Milch» يعني باللبن بس، و«ein Stück Kuchen» يعني قطعة كيك.'
    }
  },
  {
    id: 'D-A1.2',
    level: 'A1',
    title: 'أول لقاء',
    scene: 'حد قابلته أول مرة في كورس الألماني، وبيتعرف عليك.',
    lines: [
      { who: 'A', de: 'Hallo! Ich heiße Sara. Und du?', ar: 'أهلًا! اسمي سارة. وإنت؟' },
      { who: 'B', de: 'Ich bin Galal. Freut mich.', ar: 'أنا جلال. تشرّفت.' },
      { who: 'A', de: 'Woher kommst du?', ar: 'إنت منين؟' },
      { who: 'B', de: 'Ich komme aus Ägypten, aus Kairo.', ar: 'أنا من مصر، من القاهرة.' },
      { who: 'A', de: 'Und was machst du hier?', ar: 'وبتعمل إيه هنا؟' },
      { who: 'B', de: 'Ich lerne Deutsch und arbeite in einem Café.', ar: 'بتعلم ألماني وبشتغل في مقهى.' },
      { who: 'A', de: 'Wie lange wohnst du schon hier?', ar: 'ساكن هنا من قد إيه؟' },
      { who: 'B', de: 'Seit zwei Monaten.', ar: 'من شهرين.' }
    ],
    q: {
      q: 'هو ساكن في برلين من قد إيه؟',
      opts: ['من شهرين', 'من سنة', 'من أسبوع', 'من يومين'],
      a: 0,
      why: '«Seit zwei Monaten» يعني من شهرين.'
    }
  },
  {
    id: 'D-A1.3',
    level: 'A1',
    title: 'في محطة القطر',
    scene: 'عايز تسأل عن قطر لميونخ وتشتري تذكرة.',
    lines: [
      { who: 'A', de: 'Entschuldigung, wann fährt der Zug nach München?', ar: 'لو سمحت، القطر لميونخ بيمشي امتى؟' },
      { who: 'B', de: 'Um vierzehn Uhr dreißig, Gleis fünf.', ar: 'الساعة ١٤:٣٠، رصيف خمسة.' },
      { who: 'A', de: 'Wie viel kostet eine Fahrkarte?', ar: 'التذكرة بكام؟' },
      { who: 'B', de: 'Einfach oder hin und zurück?', ar: 'ذهاب بس ولا رايح جاي؟' },
      { who: 'A', de: 'Hin und zurück, bitte.', ar: 'رايح جاي لو سمحت.' },
      { who: 'B', de: 'Das macht neunundvierzig Euro.', ar: 'الحساب ٤٩ يورو.' },
      { who: 'A', de: 'Und wie lange dauert die Fahrt?', ar: 'الرحلة بتاخد وقت قد إيه؟' },
      { who: 'B', de: 'Etwa vier Stunden.', ar: 'حوالي أربع ساعات.' }
    ],
    q: {
      q: 'القطر بيمشي الساعة كام؟',
      opts: ['١٤:٣٠', '١٤:٠٠', '٤:٣٠', '١٥:٣٠'],
      a: 0,
      why: '«vierzehn Uhr dreißig» = ١٤:٣٠ (نص تلاتة بعد الضهر).'
    }
  },
  {
    id: 'D-A1.4',
    level: 'A1',
    title: 'في المكتب: du ولا Sie',
    scene: 'مديرك بيكلمك بالرسمي (Sie). لاحظ الفرق في الأفعال والضمائر.',
    lines: [
      { who: 'A', de: 'Guten Morgen, Herr Ahmed. Haben Sie kurz Zeit?', ar: 'صباح الخير يا أستاذ أحمد. عندك وقت قصير؟' },
      { who: 'B', de: 'Guten Morgen. Ja, natürlich.', ar: 'صباح الخير. أيوه طبعًا.' },
      { who: 'A', de: 'Die Besprechung ist um zehn Uhr. Können Sie teilnehmen?', ar: 'الاجتماع الساعة عشرة. تقدر تحضره؟' },
      { who: 'B', de: 'Leider nicht. Ich habe um zehn einen Termin beim Kunden.', ar: 'للأسف لأ. عندي ميعاد مع العميل الساعة عشرة.' },
      { who: 'A', de: 'Kein Problem. Dann sprechen wir morgen.', ar: 'مفيش مشكلة. يبقى نتكلم بكرة.' },
      { who: 'B', de: 'Danke für Ihr Verständnis.', ar: 'شكرًا لتفهمك.' }
    ],
    q: {
      q: 'ليه مش قادر يحضر الاجتماع؟',
      opts: ['عنده ميعاد مع عميل في نفس الوقت', 'مسافر', 'عيان', 'مش عايز يحضره'],
      a: 0,
      why: 'قال «Ich habe um zehn einen Termin beim Kunden» — عنده ميعاد مع العميل الساعة عشرة.'
    }
  }
];

window.PRON_A1 = [
  {
    id: 'P-A1.1',
    level: 'A1',
    title: 'الصوت ch: ich و Buch',
    focus: 'ch خفيفة بعد i/e، وخشنة بعد a/o/u',
    explain: 'المصريين بيستبدلوا <b>ch</b> بـ «ش» أو «ك»، وده أوضح حاجة بتفضح الأجنبي. في <b>ich</b> و<b>nicht</b> الصوت خفيف زي «ش» مهموسة من غير تدوير الشفايف. وفي <b>Buch</b> و<b>machen</b> الصوت من الزور زي «خ» خفيفة. جرّب: قول «ش» وبعدين سيب الهوا يعدي من غير ما تحرك لسانك — ده الـ ch الخفيف.',
    pairs: [
      { a: 'ich', b: 'isch', ar: 'الأول صح (ch خفيفة) — التاني «ش» غلط' },
      { a: 'Buch', b: 'Buchh', ar: 'الأول بـ «خ» من الزور' }
    ],
    items: [
      { de: 'ich', hint: 'إش — ch خفيفة، من غير تدوير الشفايف' },
      { de: 'nicht', hint: 'نيشت — نفس الصوت الخفيف' },
      { de: 'Buch', hint: 'بوخ — خ من الزور' },
      { de: 'machen', hint: 'ماخن — خ من الزور' },
      { de: 'Milch', hint: 'ميلش — ch خفيفة بعد l' },
      { de: 'auch', hint: 'آوخ — خ في الآخر' }
    ]
  },
  {
    id: 'P-A1.2',
    level: 'A1',
    title: 'الصوتين ü و ö',
    focus: 'شفايف مضمومة + صوت إي / إيه',
    explain: 'أصعب صوتين على المصريين. <b>ü</b>: قول «إي» وانت بتضم شفايفك زي ما بتقول «أو». <b>ö</b>: قول «إيه» وشفايفك مضمومة. لو قلتها «أو» أو «إي» عادية، الألماني هيسمع كلمة تانية. مثال: <b>schön</b> مش «شون»، و<b>müde</b> مش «مودة».',
    pairs: [
      { a: 'schön', b: 'schon', ar: 'schön = جميل (ö) · schon = خلاص (o عادية)' },
      { a: 'müde', b: 'Miete', ar: 'müde = تعبان · Miete = إيجار' }
    ],
    items: [
      { de: 'müde', hint: 'موّدة — ü بشفايف مضمومة' },
      { de: 'fünf', hint: 'فُنف — خمسة' },
      { de: 'über', hint: 'أُوبَر — فوق / عن' },
      { de: 'schön', hint: 'شُون — جميل' },
      { de: 'können', hint: 'كُونِن — يقدر' },
      { de: 'Köln', hint: 'كُولن — مدينة كولونيا' }
    ]
  },
  {
    id: 'P-A1.3',
    level: 'A1',
    title: 'الصوت r: أول الكلمة وآخرها',
    focus: 'r في الأول من الزور، وفي الآخر بتتحول لـ «آ»',
    explain: 'في <b>rot</b> و<b>richtig</b> الـ r من الزور زي غ خفيفة، مش زي r العربي المكرر. لكن في آخر الكلمة بعد متحرك، الـ r بتتحول لصوت «آ» قصير: <b>Vater</b> = فاتَه، <b>Uhr</b> = أُوآ. ولو حاولت تقول r عربية في الآخر هتبان غريبة جدًا.',
    pairs: [
      { a: 'Vater', b: 'Vaterr', ar: 'الصح «فاتَه» — الـ r آخر الكلمة بتتحول لـ «آ»' }
    ],
    items: [
      { de: 'rot', hint: 'غوت — r من الزور' },
      { de: 'richtig', hint: 'غِشتيش — r خفيفة من الزور' },
      { de: 'Vater', hint: 'فاتَه — آخر الكلمة «آ»' },
      { de: 'Mutter', hint: 'موتَه — نفس الحكاية' },
      { de: 'hier', hint: 'هيآ — آخر الكلمة «آ»' },
      { de: 'Uhr', hint: 'أُوآ — ساعة' }
    ]
  },
  {
    id: 'P-A1.4',
    level: 'A1',
    title: 'آخر الكلمة: b, d, g بتتحول لـ p, t, k',
    focus: 'Kind = كينت، Tag = تاك',
    explain: 'قاعدة ثابتة في الألماني: لو الكلمة خلصت بحرف <b>b, d, g</b>، بيتنطقوا <b>p, t, k</b>. فـ <b>Kind</b> بتتنطق «كينت»، و<b>Tag</b> «تاك»، و<b>und</b> «أونت». ودي حاجة المصريين بيسيبوها زي ما هي فيبان الكلام مكتوب مش منطوق.',
    pairs: [
      { a: 'Kind', b: 'Kind (d واضحة)', ar: 'الصح «كينت»' },
      { a: 'Tag', b: 'Tag (g واضحة)', ar: 'الصح «تاك»' }
    ],
    items: [
      { de: 'Kind', hint: 'كينت — d بتتحول t' },
      { de: 'Tag', hint: 'تاك — g بتتحول k' },
      { de: 'und', hint: 'أونت — و' },
      { de: 'halb', hint: 'هالب — b بتتحول p (نص)' },
      { de: 'lieb', hint: 'ليب — طيب/حبيب' },
      { de: 'Zug', hint: 'تسوك — قطر' }
    ]
  }
];
