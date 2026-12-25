/* A1 — الدروس ٧ إلى ١٢ (ألماني) */
window.LESSONS_A1 = (window.LESSONS_A1 || []).concat([
  {
    id: 'A1.7',
    title: 'الأرقام والوقت والمواعيد',
    goal: 'تقول الأرقام والساعة واليوم، وتفهم ميعاد بالظبط.',
    grammar: {
      title: 'الساعة الألمانية: halb و Viertel',
      explain: 'الأرقام: eins، zwei، drei، vier، fünf، sechs، sieben، acht، neun، zehn، elf، zwölf، ثم dreizehn لـ neunzehn، وبعدها zwanzig، einundzwanzig (واحد وعشرين)، dreißig، hundert. الساعة: <b>Es ist acht Uhr</b> = الساعة تمانية. لكن خد بالك من فخ كبير: <b>halb neun</b> معناها <b>٨:٣٠</b> مش ٩:٣٠ — الألماني بيقول «نص الطريق لتسعة». و<b>Viertel nach acht</b> = ٨:١٥، و<b>Viertel vor neun</b> = ٨:٤٥. وبنقول <b>um acht Uhr</b> (الساعة تمانية) و<b>am Montag</b> (يوم الاتنين).',
      examples: [
        { de: 'Es ist acht Uhr.', ar: 'الساعة تمانية.' },
        { de: 'Es ist halb neun.', ar: 'الساعة ٨:٣٠ (نص لتسعة).' },
        { de: 'Der Termin ist um Viertel nach zehn.', ar: 'الميعاد ١٠:١٥.' },
        { de: 'Am Montag habe ich keine Zeit.', ar: 'يوم الاتنين معنديش وقت.' },
        { de: 'Ich arbeite von neun bis fünf.', ar: 'بشتغل من تسعة لخمسة.' }
      ]
    },
    vocab: [
      { de: 'die Zahl', ar: 'الرقم' },
      { de: 'die Uhr', ar: 'الساعة' },
      { de: 'halb', ar: 'نص (قبل الساعة الجاية)' },
      { de: 'Viertel nach', ar: 'وربع' },
      { de: 'Viertel vor', ar: 'إلا ربع' },
      { de: 'der Montag', ar: 'الاتنين' },
      { de: 'der Freitag', ar: 'الجمعة' },
      { de: 'der Termin', ar: 'الميعاد' },
      { de: 'von ... bis', ar: 'من ... لـ' },
      { de: 'die Woche', ar: 'الأسبوع' },
      { de: 'heute', ar: 'النهارده' },
      { de: 'morgen', ar: 'بكرة' }
    ],
    phrases: [
      { de: 'Wie viel Uhr ist es?', ar: 'الساعة كام؟' },
      { de: 'Um wie viel Uhr beginnt der Kurs?', ar: 'الكورس بيبدأ الساعة كام؟' },
      { de: 'Ich habe um drei einen Termin.', ar: 'عندي ميعاد الساعة تلاتة.' },
      { de: 'Bis nächste Woche!', ar: 'لحد الأسبوع الجاي!' }
    ],
    exercises: [
      { q: '«halb neun» معناها؟', opts: ['٨:٣٠', '٩:٣٠', '٩:٠٠', '٨:١٥'], a: 0 },
      { q: '«Viertel vor neun» =', opts: ['٨:٤٥', '٩:١٥', '٨:١٥', '٩:٤٥'], a: 0 },
      { q: '٢١ بالألماني:', opts: ['einundzwanzig', 'zwanzigeins', 'zwanzig und eins', 'zweiundzwanzig'], a: 0, de: true },
      { q: '«يوم الاتنين» بجملة:', opts: ['Am Montag', 'Um Montag', 'In Montag', 'Der Montag'], a: 0, de: true },
      { q: '«Es ist zehn Uhr» =', opts: ['الساعة عشرة', 'الساعة ١٠:٣٠', 'الساعة ٩:٥٠', 'الساعة ١٠:١٠'], a: 0, de: true }
    ]
  },
  {
    id: 'A1.8',
    title: 'السؤال: W-Fragen وسؤال نعم/لأ',
    goal: 'تسأل عن أي حاجة: مين، إيه، فين، امتى، ليه، إزاي.',
    grammar: {
      title: 'أداة السؤال أول + الفعل تاني',
      explain: 'سؤال المعلومات بيبدأ بأداة: <b>wer</b> (مين)، <b>was</b> (إيه)، <b>wo</b> (فين)، <b>woher</b> (منين)، <b>wohin</b> (لفين)، <b>wann</b> (امتى)، <b>warum</b> (ليه)، <b>wie</b> (إزاي)، <b>wie viel</b> (قد إيه). وبعد الأداة الفعل على طول: <b>Wo wohnst du?</b> و<b>Wann kommst du?</b>. وسؤال نعم/لأ بيبدأ بالفعل: <b>Kommst du morgen?</b> (هتيجي بكرة؟) و<b>Hast du Zeit?</b> والرد: <b>Ja</b> أو <b>Nein</b> أو <b>Doch</b> (لما الرد بنفي السؤال المنفي: <b>Kommst du nicht?</b> ← <b>Doch, ich komme.</b>).',
      examples: [
        { de: 'Wo wohnst du?', ar: 'ساكن فين؟' },
        { de: 'Woher kommst du?', ar: 'إنت منين؟' },
        { de: 'Wann beginnt der Kurs?', ar: 'الكورس بيبدأ امتى؟' },
        { de: 'Warum lernst du Deutsch?', ar: 'بتتعلم ألماني ليه؟' },
        { de: 'Kommst du nicht? — Doch, ich komme.', ar: 'مش جاي؟ — لأ، جاي. (doch = بلى)' }
      ]
    },
    vocab: [
      { de: 'wer', ar: 'مين' },
      { de: 'was', ar: 'إيه' },
      { de: 'wo', ar: 'فين' },
      { de: 'woher', ar: 'منين' },
      { de: 'wohin', ar: 'لفين' },
      { de: 'wann', ar: 'امتى' },
      { de: 'warum', ar: 'ليه' },
      { de: 'wie', ar: 'إزاي' },
      { de: 'wie viel', ar: 'قد إيه' },
      { de: 'welcher', ar: 'أنهي' },
      { de: 'ja', ar: 'أيوه' },
      { de: 'nein', ar: 'لأ' },
      { de: 'doch', ar: 'بلى (رد على سؤال منفي)' }
    ],
    phrases: [
      { de: 'Wie viel kostet das?', ar: 'ده بكام؟' },
      { de: 'Wo ist der Bahnhof?', ar: 'فين محطة القطر؟' },
      { de: 'Was bedeutet das?', ar: 'ده معناه إيه؟' },
      { de: 'Warum nicht?', ar: 'ليه لأ؟' }
    ],
    exercises: [
      { q: '«ساكن فين؟»:', opts: ['Wo wohnst du?', 'Wo du wohnst?', 'Wohnst wo du?', 'Woher wohnst du?'], a: 0, de: true },
      { q: '«امتى» بالألماني:', opts: ['wann', 'wenn', 'wo', 'warum'], a: 0 },
      { q: 'سؤال نعم/لأ بيبدأ بـ:', opts: ['الفعل', 'أداة سؤال', 'الفاعل', 'حرف جر'], a: 0 },
      { q: '«Kommst du nicht?» والرد إنك جاي:', opts: ['Doch, ich komme.', 'Ja, ich komme nicht.', 'Nein, ich komme.', 'Nicht, ich komme.'], a: 0, de: true },
      { q: '«wie viel kostet das?» معناها؟', opts: ['ده بكام؟', 'ده إيه؟', 'ده فين؟', 'ده امتى؟'], a: 0, de: true }
    ]
  },
  {
    id: 'A1.9',
    title: 'الأمر والطلب بأدب',
    goal: 'تطلب حاجة وتدي أمر بطريقة مؤدبة، وتفرّق بين du و Sie.',
    grammar: {
      title: 'Imperativ: du / ihr / Sie',
      explain: 'الأمر مع <b>du</b>: بنشيل <b>en</b> من الفعل ونشيل الضمير: <b>kommen → Komm!</b>، <b>arbeiten → Arbeite!</b>، <b>sprechen → Sprich!</b> (فعل شاذ)، <b>essen → Iss!</b>. مع <b>ihr</b>: نفس شكل المضارع بدون الضمير: <b>Kommt!</b>. ومع <b>Sie</b> الرسمي: الفعل + Sie: <b>Kommen Sie bitte!</b>. والأدب بيتحقق بكلمتين: <b>bitte</b> (لو سمحت) و<b>Bitte</b> (العفو)، أو بصيغة أرقى: <b>Könnten Sie bitte...?</b> (ممكن حضرتك...) و<b>Würden Sie bitte...?</b>.',
      examples: [
        { de: 'Komm bitte her!', ar: 'تعالى هنا لو سمحت. (du)' },
        { de: 'Sprechen Sie bitte langsamer.', ar: 'اتكلم أبطأ لو سمحت. (Sie)' },
        { de: 'Könnten Sie mir helfen?', ar: 'ممكن حضرتك تساعدني؟' },
        { de: 'Mach die Tür zu!', ar: 'اقفل الباب!' },
        { de: 'Nehmen Sie Platz!', ar: 'اتفضل اقعد!' }
      ]
    },
    vocab: [
      { de: 'bitte', ar: 'لو سمحت / تفضل' },
      { de: 'danke', ar: 'شكرًا' },
      { de: 'helfen', ar: 'يساعد' },
      { de: 'machen', ar: 'يعمل' },
      { de: 'nehmen', ar: 'ياخد' },
      { de: 'geben', ar: 'يدي' },
      { de: 'warten', ar: 'يستنى' },
      { de: 'langsam', ar: 'ببطء' },
      { de: 'schnell', ar: 'بسرعة' },
      { de: 'Entschuldigung', ar: 'آسف / لو سمحت (لجذب الانتباه)' },
      { de: 'der Platz', ar: 'المكان / الكرسي' },
      { de: 'könnten', ar: 'ممكن (صيغة مؤدبة)' }
    ],
    phrases: [
      { de: 'Entschuldigung, können Sie mir helfen?', ar: 'لو سمحت، ممكن تساعدني؟' },
      { de: 'Warten Sie bitte einen Moment.', ar: 'استنى لحظة لو سمحت.' },
      { de: 'Gib mir bitte das Buch.', ar: 'اديني الكتاب لو سمحت.' },
      { de: 'Seien Sie bitte pünktlich.', ar: 'خليك في المواعيد لو سمحت.' }
    ],
    exercises: [
      { q: 'الأمر مع du من «kommen»:', opts: ['Komm!', 'Kommen!', 'Kommst!', 'Komme du!'], a: 0, de: true },
      { q: 'الأمر الرسمي مع Sie:', opts: ['Kommen Sie bitte!', 'Komm Sie bitte!', 'Kommt Sie bitte!', 'Sie kommen bitte du!'], a: 0, de: true },
      { q: 'أرقى صيغة طلب:', opts: ['Könnten Sie mir helfen?', 'Hilf mir!', 'Du hilfst mir.', 'Hilfe!'], a: 0, de: true },
      { q: '«Sprechen Sie bitte langsamer» معناها؟', opts: ['اتكلم أبطأ لو سمحت', 'اتكلم بسرعة', 'اتكلم بصوت عالي', 'اسكت لو سمحت'], a: 0, de: true },
      { q: '«bitte» في أول الكلام معناها؟', opts: ['لو سمحت', 'شكرًا', 'آسف', 'معلش'], a: 0 }
    ]
  },
  {
    id: 'A1.10',
    title: 'الأكل والشرب والمطعم',
    goal: 'تطلب أكل في مطعم وتقول عايز إيه ومش عايز إيه.',
    grammar: {
      title: 'möchten (عايز) + Akkusativ',
      explain: '<b>möchten</b> أرقى طريقة تقول «عايز»: ich möchte، du möchtest، er/sie/es möchte، wir möchten، ihr möchtet، sie/Sie möchten. وبعدها الاسم في <b>Akkusativ</b>: <b>Ich möchte einen Kaffee</b> (مذكر ← einen)، <b>Ich möchte eine Suppe</b> (مؤنث)، <b>Ich möchte ein Wasser</b> (محايد). وفي المطعم: <b>Die Speisekarte, bitte</b> (المنيو لو سمحت)، <b>Ich nehme...</b> (هاخد...)، <b>Die Rechnung, bitte</b> (الحساب لو سمحت)، <b>Guten Appetit!</b> (بالهنا والشفا).',
      examples: [
        { de: 'Ich möchte einen Kaffee, bitte.', ar: 'عايز قهوة لو سمحت.' },
        { de: 'Ich nehme die Suppe.', ar: 'هاخد الشوربة.' },
        { de: 'Die Rechnung, bitte.', ar: 'الحساب لو سمحت.' },
        { de: 'Ich esse kein Fleisch.', ar: 'أنا مش باكل لحمة.' },
        { de: 'Schmeckt es dir?', ar: 'الأكل عاجبك؟' }
      ]
    },
    vocab: [
      { de: 'möchten', ar: 'عايز (بأدب)' },
      { de: 'essen', ar: 'ياكل' },
      { de: 'trinken', ar: 'يشرب' },
      { de: 'das Frühstück', ar: 'الفطار' },
      { de: 'das Mittagessen', ar: 'الغدا' },
      { de: 'das Abendessen', ar: 'العشا' },
      { de: 'das Fleisch', ar: 'اللحمة' },
      { de: 'das Brot', ar: 'العيش' },
      { de: 'die Suppe', ar: 'الشوربة' },
      { de: 'die Rechnung', ar: 'الحساب' },
      { de: 'die Speisekarte', ar: 'المنيو' },
      { de: 'lecker', ar: 'لذيذ' }
    ],
    phrases: [
      { de: 'Die Speisekarte, bitte.', ar: 'المنيو لو سمحت.' },
      { de: 'Was empfehlen Sie?', ar: 'بتنصح بإيه؟' },
      { de: 'Zusammen oder getrennt?', ar: 'مع بعض ولا كل واحد لوحده؟' },
      { de: 'Guten Appetit!', ar: 'بالهنا والشفا!' }
    ],
    exercises: [
      { q: '«عايز قهوة»:', opts: ['Ich möchte einen Kaffee.', 'Ich möchte ein Kaffee.', 'Ich möchte eine Kaffee.', 'Ich will einen Kaffee haben du.'], a: 0, de: true },
      { q: '«الحساب لو سمحت»:', opts: ['Die Rechnung, bitte.', 'Das Geld, bitte.', 'Die Karte, bitte.', 'Der Tisch, bitte.'], a: 0, de: true },
      { q: '«das Frühstück» =', opts: ['الفطار', 'الغدا', 'العشا', 'الحلو'], a: 0 },
      { q: '«Ich esse kein Fleisch» معناها؟', opts: ['مش باكل لحمة', 'باكل لحمة', 'عايز لحمة', 'اللحمة وحشة'], a: 0, de: true },
      { q: '«lecker» معناها؟', opts: ['لذيذ', 'غالي', 'ساقع', 'حار'], a: 0 }
    ]
  },
  {
    id: 'A1.11',
    title: 'النفي: nicht ولا kein',
    goal: 'تنفي أي جملة بالشكل الصح، ومتخلطش بين nicht و kein.',
    grammar: {
      title: 'nicht للفعل والصفة، kein للاسم',
      explain: 'القاعدة البسيطة: لو بتنفي <b>فعل</b> أو <b>صفة</b> أو <b>اسم معرّف</b>، استخدم <b>nicht</b>. ولو بتنفي <b>اسم نكرة</b> (بدون der/die/das)، استخدم <b>kein</b> وبياخد نفس شكل ein: <b>kein</b> (مذكر/محايد)، <b>keine</b> (مؤنث/جمع)، و<b>keinen</b> في Akkusativ مذكر. المكان: <b>nicht</b> بتيجي بعد الفعل غالبًا، وقبل الصفة أو حرف الجر: <b>Ich arbeite nicht</b>، <b>Das ist nicht gut</b>، <b>Ich komme nicht aus Deutschland</b>. و<b>kein</b> بتيجي مكان الأداة: <b>Ich habe kein Geld</b> (مش عندي فلوس).',
      examples: [
        { de: 'Ich arbeite nicht.', ar: 'أنا مش بشتغل.' },
        { de: 'Das ist nicht gut.', ar: 'ده مش كويس.' },
        { de: 'Ich habe keine Zeit.', ar: 'معنديش وقت.' },
        { de: 'Er hat keinen Bruder.', ar: 'هو معندوش أخ.' },
        { de: 'Ich verstehe das nicht.', ar: 'أنا مش فاهم ده.' }
      ]
    },
    vocab: [
      { de: 'nicht', ar: 'مش (للأفعال والصفات)' },
      { de: 'kein', ar: 'ولا / مش فيه (للأسماء النكرة)' },
      { de: 'nichts', ar: 'ولا حاجة' },
      { de: 'niemand', ar: 'ولا حد' },
      { de: 'nie', ar: 'عمره ما' },
      { de: 'noch nicht', ar: 'لسه مش' },
      { de: 'das Problem', ar: 'المشكلة' },
      { de: 'die Zeit', ar: 'الوقت' },
      { de: 'das Geld', ar: 'الفلوس' },
      { de: 'verstehen', ar: 'يفهم' },
      { de: 'richtig', ar: 'صح' },
      { de: 'falsch', ar: 'غلط' }
    ],
    phrases: [
      { de: 'Das ist nicht richtig.', ar: 'ده مش صح.' },
      { de: 'Ich habe noch keine Antwort.', ar: 'لسه معنديش رد.' },
      { de: 'Ich verstehe nichts.', ar: 'أنا مش فاهم حاجة.' },
      { de: 'Kein Problem!', ar: 'مفيش مشكلة!' }
    ],
    exercises: [
      { q: '«معنديش وقت»:', opts: ['Ich habe keine Zeit.', 'Ich habe nicht Zeit.', 'Ich habe kein Zeit.', 'Ich nicht habe Zeit.'], a: 0, de: true },
      { q: '«هو معندوش أخ»:', opts: ['Er hat keinen Bruder.', 'Er hat kein Bruder.', 'Er hat nicht Bruder.', 'Er nicht hat Bruder.'], a: 0, de: true },
      { q: '«ده مش كويس»:', opts: ['Das ist nicht gut.', 'Das ist kein gut.', 'Das nicht ist gut.', 'Das ist nicht ein gut.'], a: 0, de: true },
      { q: 'بنستخدم «kein» مع:', opts: ['الأسماء النكرة', 'الأفعال', 'الصفات', 'الأسماء المعرفة'], a: 0 },
      { q: '«Ich verstehe nichts» معناها؟', opts: ['مش فاهم حاجة', 'فاهم كل حاجة', 'مش فاهمك', 'فاهم غلط'], a: 0, de: true }
    ]
  },
  {
    id: 'A1.12',
    title: 'حالة المجرور: Dativ وحروف المكان',
    goal: 'تقول «في البيت» و«على الترابيزة» بالحالة الصح، وتستخدم mir/dir.',
    grammar: {
      title: 'Dativ: dem / der / dem / den',
      explain: 'الحالة التالتة (<b>Dativ</b>) بتيجي بعد حروف جر معينة (<b>aus, bei, mit, nach, seit, von, zu</b>) وبعد أفعال زي <b>helfen, danken, gefallen, gehören</b>. الأدوات: <b>dem</b> (مذكر)، <b>der</b> (مؤنث)، <b>dem</b> (محايد)، و<b>den</b> + n في الجمع. الضمائر: <b>mir, dir, ihm, ihr, uns, euch, ihnen/Ihnen</b>. وحروف المكان <b>in, an, auf</b>: لو بتقول «فين» (مكان ثابت) خد <b>Dativ</b>: <b>Ich wohne in der Stadt</b>، <b>Das Buch liegt auf dem Tisch</b>. ولو بتقول «لفين» (حركة) خد <b>Akkusativ</b>: <b>Ich gehe in die Stadt</b>.',
      examples: [
        { de: 'Ich wohne in der Stadt.', ar: 'أنا ساكن في المدينة. (مكان ← Dativ)' },
        { de: 'Ich gehe in die Stadt.', ar: 'أنا رايح المدينة. (حركة ← Akkusativ)' },
        { de: 'Das Buch liegt auf dem Tisch.', ar: 'الكتاب على الترابيزة.' },
        { de: 'Kannst du mir helfen?', ar: 'تقدر تساعدني؟' },
        { de: 'Das gefällt mir sehr.', ar: 'ده عاجبني جدًا.' }
      ]
    },
    vocab: [
      { de: 'mit', ar: 'مع' },
      { de: 'nach', ar: 'بعد / لـ (بلد)' },
      { de: 'bei', ar: 'عند' },
      { de: 'seit', ar: 'من (وقت)' },
      { de: 'von', ar: 'من' },
      { de: 'zu', ar: 'لـ (شخص/مكان)' },
      { de: 'helfen', ar: 'يساعد' },
      { de: 'gefallen', ar: 'يعجب' },
      { de: 'gehören', ar: 'يخص / بتاع' },
      { de: 'der Tisch', ar: 'الترابيزة' },
      { de: 'die Stadt', ar: 'المدينة' },
      { de: 'liegen', ar: 'يكون ممدد / موجود' }
    ],
    phrases: [
      { de: 'Ich fahre mit dem Bus.', ar: 'بروح بالأتوبيس.' },
      { de: 'Ich wohne bei meinen Eltern.', ar: 'ساكن عند والديّا.' },
      { de: 'Seit einem Jahr lerne ich Deutsch.', ar: 'من سنة بتعلم ألماني.' },
      { de: 'Das Buch gehört mir.', ar: 'الكتاب بتاعي.' }
    ],
    exercises: [
      { q: '«ساكن في المدينة»:', opts: ['Ich wohne in der Stadt.', 'Ich wohne in die Stadt.', 'Ich wohne in dem Stadt.', 'Ich wohne in das Stadt.'], a: 0, de: true },
      { q: '«رايح المدينة»:', opts: ['Ich gehe in die Stadt.', 'Ich gehe in der Stadt.', 'Ich gehe in dem Stadt.', 'Ich gehe zu die Stadt.'], a: 0, de: true },
      { q: '«تقدر تساعدني؟»:', opts: ['Kannst du mir helfen?', 'Kannst du mich helfen?', 'Kannst du ich helfen?', 'Kannst du mein helfen?'], a: 0, de: true },
      { q: '«mit» بتيجي مع أي حالة؟', opts: ['Dativ', 'Akkusativ', 'Nominativ', 'كل الحالات'], a: 0 },
      { q: '«Das gefällt mir» معناها؟', opts: ['ده عاجبني', 'أنا عاجبه', 'ده بتاعي', 'ده معايا'], a: 0, de: true }
    ]
  }
]);
