/* A2 — حوارات وتدريب نطق */
window.DIALOGUES_A2 = [
  {
    id: 'D-A2.1',
    level: 'A2',
    title: 'ميعاد عند الدكتور',
    scene: 'بتتصل بعيادة وتطلب ميعاد، والموظفة بتسألك عن التأمين والوقت.',
    lines: [
      { who: 'A', de: 'Praxis Dr. Weber, guten Morgen. Was kann ich für Sie tun?', ar: 'عيادة د. ڤيبر، صباح الخير. أقدر أساعدك في إيه؟' },
      { who: 'B', de: 'Guten Morgen. Ich möchte einen Termin vereinbaren, bitte.', ar: 'صباح الخير. عايز أحدد ميعاد لو سمحت.' },
      { who: 'A', de: 'Sind Sie schon bei uns Patient?', ar: 'إنت مريض عندنا قبل كده؟' },
      { who: 'B', de: 'Nein, ich bin neu hier.', ar: 'لأ، أنا جديد هنا.' },
      { who: 'A', de: 'Haben Sie eine Versicherung?', ar: 'عندك تأمين؟' },
      { who: 'B', de: 'Ja, ich habe eine private Versicherung.', ar: 'أيوه، عندي تأمين خاص.' },
      { who: 'A', de: 'Passt Ihnen Donnerstag um fünfzehn Uhr?', ar: 'الخميس الساعة ١٥:٠٠ يناسبك؟' },
      { who: 'B', de: 'Leider nicht. Geht es auch am Freitagmorgen?', ar: 'للأسف لأ. ينفع صباح الجمعة كمان؟' },
      { who: 'A', de: 'Ja, um neun Uhr. Bitte bringen Sie Ihre Karte mit.', ar: 'أيوه، الساعة تسعة. هات الكارت معاك لو سمحت.' }
    ],
    q: {
      q: 'الميعاد اللي اتفقوا عليه آخر حاجة؟',
      opts: ['الجمعة الصبح الساعة تسعة', 'الخميس الساعة ١٥:٠٠', 'الجمعة بعد الضهر', 'السبت الصبح'],
      a: 0,
      why: 'رفض الخميس وطلب صباح الجمعة، فقالت «um neun Uhr» يعني الساعة تسعة صباح الجمعة.'
    }
  },
  {
    id: 'D-A2.2',
    level: 'A2',
    title: 'معاينة شقة',
    scene: 'بتبص على شقة مع صاحبها، وبتسأل عن الإيجار والفاتورة والمواصلات.',
    lines: [
      { who: 'A', de: 'Willkommen! Das ist die Wohnung. Sie ist 55 Quadratmeter groß.', ar: 'أهلًا! دي الشقة. مساحتها ٥٥ متر.' },
      { who: 'B', de: 'Sie ist schön hell. Wie hoch ist die Miete?', ar: 'منورة حلو. الإيجار كام؟' },
      { who: 'A', de: 'Sechshundert Euro kalt, plus Nebenkosten.', ar: '٦٠٠ يورو من غير الفواتير، زايد المصاريف الإضافية.' },
      { who: 'B', de: 'Sind die Nebenkosten inklusive?', ar: 'المصاريف الإضافية داخلة؟' },
      { who: 'A', de: 'Nein, die kommen extra. Etwa achtzig Euro im Monat.', ar: 'لأ، دي زيادة. حوالي ٨٠ يورو في الشهر.' },
      { who: 'B', de: 'Und wie komme ich zur Arbeit? Gibt es eine U-Bahn hier?', ar: 'أوصل الشغل إزاي؟ فيه مترو هنا؟' },
      { who: 'A', de: 'Ja, die Station ist fünf Minuten zu Fuß entfernt.', ar: 'أيوه، المحطة على خمس دقايق مشي.' },
      { who: 'B', de: 'Sehr gut. Wann könnte ich einziehen?', ar: 'كويس جدًا. أقدر أنقل امتى؟' },
      { who: 'A', de: 'Ab dem ersten Oktober.', ar: 'من أول أكتوبر.' }
    ],
    q: {
      q: 'الإيجار شامل الفواتير؟',
      opts: ['لأ، الفواتير زيادة حوالي ٨٠ يورو', 'أيوه شامل كل حاجة', 'لأ، بس ٢٠ يورو زيادة', 'مش واضح'],
      a: 0,
      why: 'قال «Nein, die kommen extra. Etwa achtzig Euro im Monat» — يعني مش شاملة، وحوالي ٨٠ يورو زيادة.'
    }
  },
  {
    id: 'D-A2.3',
    level: 'A2',
    title: 'الويكند اللي فات (Perfekt)',
    scene: 'زميلك بيسألك عملت إيه في الويكند، والكلام كله في الماضي.',
    lines: [
      { who: 'A', de: 'Was hast du am Wochenende gemacht?', ar: 'عملت إيه في الويكند؟' },
      { who: 'B', de: 'Ich bin mit Freunden wandern gegangen.', ar: 'رحت مشي في الجبل مع أصحابي.' },
      { who: 'A', de: 'Schön! Und wie war das Wetter?', ar: 'جميل! والجو كان عامل إيه؟' },
      { who: 'B', de: 'Es war sonnig, aber ein bisschen kalt.', ar: 'كان مشمس، بس برد شوية.' },
      { who: 'A', de: 'Hast du auch Fotos gemacht?', ar: 'صورت صور كمان؟' },
      { who: 'B', de: 'Ja, viele. Ich habe sie dir geschickt.', ar: 'أيوه، كتير. بعتهم لك.' },
      { who: 'A', de: 'Danke! Ich habe leider nur gearbeitet.', ar: 'شكرًا! أنا للأسف اشتغلت بس.' },
      { who: 'B', de: 'Schade. Nächstes Wochenende kommst du mit!', ar: 'خسارة. الويكند الجاي تيجي معانا!' }
    ],
    q: {
      q: 'هو عمل إيه في الويكند؟',
      opts: ['راح مشي في الجبل مع أصحابه', 'اشتغل كل الويكند', 'قعد في البيت', 'سافر بالطيارة'],
      a: 0,
      why: '«Ich bin mit Freunden wandern gegangen» — راح مشي مع أصحابه.'
    }
  }
];

window.PRON_A2 = [
  {
    id: 'P-A2.1',
    level: 'A2',
    title: 'ie و ei و eu: حركات بتغير الكلمة',
    focus: 'ie = إي طويلة · ei = آي · eu/äu = أوي',
    explain: 'تلات حركات بيتلخبطوا بسرعة. <b>ie</b> = «إي» طويلة: <b>Liebe</b> = ليبة. <b>ei</b> = «آي»: <b>Leib</b> = لايب (جسم). <b>eu</b> و<b>äu</b> = «أوي»: <b>neu</b> = نوي، <b>Häuser</b> = هويزر. لو خلطت بين <b>ie</b> و<b>ei</b> الكلمة بتتغير خالص، وده من أشهر أخطاء القراءة.',
    pairs: [
      { a: 'Liebe', b: 'Leib', ar: 'Liebe = حب (إي طويلة) · Leib = جسم (آي)' },
      { a: 'neu', b: 'nein', ar: 'neu = جديد (أوي) · nein = لأ (آي)' }
    ],
    items: [
      { de: 'Liebe', hint: 'ليبة — حب' },
      { de: 'Leib', hint: 'لايب — جسم' },
      { de: 'neu', hint: 'نوي — جديد' },
      { de: 'Häuser', hint: 'هويزر — بيوت' },
      { de: 'Zeit', hint: 'تسايت — وقت' },
      { de: 'vier', hint: 'فِير — أربعة' }
    ]
  },
  {
    id: 'P-A2.2',
    level: 'A2',
    title: 'ig في الآخر = «ش» + نبر الأفعال',
    focus: 'richtig = رِشتيش · studieren = شتودِيرِن',
    explain: 'النهاية <b>-ig</b> في آخر الكلمة بتتنطق «ش» خفيفة: <b>richtig</b> = رِشتيش، <b>zwanzig</b> = تسڤانتسِش، <b>wichtig</b> = ڤِشتيش. والأفعال اللي بتيجي من أصل أجنبي وبتنتهي بـ <b>-ieren</b> النبر بيقع على <b>ie</b>: <b>studieren</b> = شتودِيرِن، <b>telefonieren</b> = تيليفونِيرِن. لو نبرت أول الكلمة هتبان غريبة للألماني.',
    pairs: [
      { a: 'richtig', b: 'richtik', ar: 'الصح «رِشتيش» — -ig بتتنطق ش' }
    ],
    items: [
      { de: 'richtig', hint: 'رِشتيش — صح' },
      { de: 'wichtig', hint: 'ڤِشتيش — مهم' },
      { de: 'zwanzig', hint: 'تسڤانتسِش — عشرين' },
      { de: 'studieren', hint: 'شتودِيرِن — يدرس (النبر على ie)' },
      { de: 'telefonieren', hint: 'تيليفونِيرِن — يتكلم في التليفون' },
      { de: 'interessant', hint: 'إنتِرِسانت — مثير للاهتمام' }
    ]
  }
];
