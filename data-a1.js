/* A1 — الدروس ١ إلى ٦ (ألماني) */
window.LESSONS_A1 = [
  {
    id: 'A1.1',
    title: 'الحروف والنطق: إزاي تقرا ألماني',
    goal: 'تقرا أي كلمة ألمانية من أول مرة، وتعرف الحروف اللي مش زي الإنجليزي.',
    grammar: {
      title: 'الحروف اللي بتفرق: ch, sch, ei, ie, z, w, v',
      explain: 'الألماني بيتقرا زي ما هو مكتوب تقريبًا، بس فيه حروف ليها صوت ثابت لازم تحفظه: <b>sch</b> = ش (Schule = شولة)، <b>ch</b> بعد i/e = خفيفة زي «ش» مضمومة (ich = إش)، وبعد a/o/u = خ (Buch = بوخ)، <b>ei</b> = آي (Wein = ڤاين)، <b>ie</b> = إي طويلة (Liebe = ليبة)، <b>eu/äu</b> = أوي (neu = نوي)، <b>z</b> = تس (Zeit = تسايت)، <b>w</b> = ڤ (Wasser = ڤاسر)، <b>v</b> = ف (Vater = فاتر)، <b>ß</b> = س قوية (Straße = شتراسه)، و<b>ü/ö/ä</b> ليها صوت مدوّر: <b>ü</b> = زي «إي» بضم الشفايف (müde = موّدة).',
      examples: [
        { de: 'Schule', ar: 'مدرسة — تُقرا «شولة»' },
        { de: 'ich', ar: 'أنا — تُقرا «إش» (ch خفيفة)' },
        { de: 'Buch', ar: 'كتاب — تُقرا «بوخ» (ch خشن)' },
        { de: 'Zeit', ar: 'وقت — تُقرا «تسايت»' },
        { de: 'müde', ar: 'تعبان — تُقرا «موّدة» (ü بشفايف مضمومة)' }
      ]
    },
    vocab: [
      { de: 'das Alphabet', ar: 'الأبجدية' },
      { de: 'der Buchstabe', ar: 'الحرف', note: 'الجمع: die Buchstaben' },
      { de: 'die Sprache', ar: 'اللغة' },
      { de: 'deutsch', ar: 'ألماني (صفة)' },
      { de: 'die Schule', ar: 'المدرسة' },
      { de: 'das Buch', ar: 'الكتاب' },
      { de: 'die Straße', ar: 'الشارع' },
      { de: 'das Wort', ar: 'الكلمة' },
      { de: 'hören', ar: 'يسمع' },
      { de: 'sprechen', ar: 'يتكلم' }
    ],
    phrases: [
      { de: 'Wie schreibt man das?', ar: 'إزاي بتتكتب دي؟' },
      { de: 'Sprechen Sie bitte langsam.', ar: 'اتكلم ببطء لو سمحت.' },
      { de: 'Ich verstehe das Wort nicht.', ar: 'أنا مش فاهم الكلمة دي.' },
      { de: 'Kannst du das wiederholen?', ar: 'تقدر تعيدها؟' }
    ],
    exercises: [
      { q: '«sch» في «Schule» بتتقرا إزاي؟', opts: ['ش', 'س', 'ك', 'خ'], a: 0 },
      { q: '«z» في «Zeit» صوتها؟', opts: ['تس', 'ز', 'س', 'تش'], a: 0 },
      { q: '«ie» في «Liebe» بتتقرا؟', opts: ['إي طويلة', 'آي', 'أوي', 'إيه قصيرة'], a: 0 },
      { q: '«w» في «Wasser» صوتها؟', opts: ['ڤ', 'و', 'ف', 'ب'], a: 0 },
      { q: '«ch» بعد a/o/u زي «Buch» صوتها؟', opts: ['خ', 'ش خفيفة', 'ك', 'تس'], a: 0 }
    ]
  },
  {
    id: 'A1.2',
    title: 'التحيات والتعريف بنفسك',
    goal: 'تسلّم على الناس وتعرف نفسك وتسأل حد عن اسمه ومنين.',
    grammar: {
      title: 'ich heiße / ich bin / ich komme aus',
      explain: 'أبسط تلات جمل للتعريف بنفسك: <b>Ich heiße...</b> (اسمي...)، <b>Ich bin...</b> (أنا...)، <b>Ich komme aus...</b> (أنا من...). السؤال: <b>Wie heißt du?</b> (اسمك إيه؟) و<b>Woher kommst du?</b> (إنت منين؟) و<b>Wo wohnst du?</b> (ساكن فين؟). وخد بالك من فرق مهم: <b>du</b> للصاحب أو اللي في سنك، و<b>Sie</b> (بحرف كبير) للرسمي والغريب والمدير. مع <b>Sie</b> الفعل بياخد شكل <b>en</b>: <b>Wie heißen Sie?</b>',
      examples: [
        { de: 'Hallo! Ich heiße Galal.', ar: 'أهلًا! اسمي جلال.' },
        { de: 'Ich komme aus Ägypten.', ar: 'أنا من مصر.' },
        { de: 'Ich wohne in Kairo.', ar: 'أنا ساكن في القاهرة.' },
        { de: 'Wie heißen Sie?', ar: 'اسم حضرتك إيه؟ (رسمي)' },
        { de: 'Guten Tag, Frau Müller!', ar: 'نهارك سعيد يا مدام مولر!' }
      ]
    },
    vocab: [
      { de: 'Hallo', ar: 'أهلًا (غير رسمي)' },
      { de: 'Guten Tag', ar: 'نهارك سعيد (رسمي)' },
      { de: 'Guten Morgen', ar: 'صباح الخير' },
      { de: 'Guten Abend', ar: 'مساء الخير' },
      { de: 'Tschüs', ar: 'سلام (غير رسمي)' },
      { de: 'Auf Wiedersehen', ar: 'إلى اللقاء (رسمي)' },
      { de: 'der Name', ar: 'الاسم' },
      { de: 'heißen', ar: 'يُسمى / اسمه' },
      { de: 'kommen aus', ar: 'يجي من' },
      { de: 'wohnen in', ar: 'يسكن في' },
      { de: 'das Land', ar: 'البلد' },
      { de: 'die Stadt', ar: 'المدينة' }
    ],
    phrases: [
      { de: 'Freut mich, dich kennenzulernen.', ar: 'تشرّفت بمعرفتك.' },
      { de: 'Wie geht es dir? — Gut, danke.', ar: 'إزيك؟ — كويس، شكرًا.' },
      { de: 'Ich bin neu hier.', ar: 'أنا جديد هنا.' },
      { de: 'Bis morgen!', ar: 'لبكرة!' }
    ],
    exercises: [
      { q: 'اسمي أحمد:', opts: ['Ich heiße Ahmed.', 'Ich bin Ahmed heißen.', 'Mein heiße Ahmed.', 'Ich habe Ahmed.'], a: 0, de: true },
      { q: 'إنت منين؟ (غير رسمي):', opts: ['Woher kommst du?', 'Woher kommen Sie?', 'Wo du kommst?', 'Woher du kommst?'], a: 0, de: true },
      { q: '«Guten Abend» بتتقال امتى؟', opts: ['بالليل', 'الصبح', 'بعد الضهر', 'قبل النوم'], a: 0 },
      { q: 'الرسمي مع حد غريب:', opts: ['Wie heißen Sie?', 'Wie heißt du?', 'Wie heißt ihr?', 'Wie heiße ich?'], a: 0, de: true },
      { q: '«Ich komme aus Ägypten» معناها؟', opts: ['أنا من مصر', 'أنا ساكن في مصر', 'أنا رايح مصر', 'أنا بحب مصر'], a: 0, de: true }
    ]
  },
  {
    id: 'A1.3',
    title: 'الحاضر وترتيب الجملة: الفعل تاني',
    goal: 'تصرف الأفعال العادية في الحاضر وتحط الفعل في مكانه الصح.',
    grammar: {
      title: 'الفعل في المكان التاني (V2)',
      explain: 'القاعدة الذهبية: في الجملة الألمانية الخبرية <b>الفعل دايمًا تاني عنصر</b>. لو بدأت بالزمن: <b>Heute arbeite ich.</b> (النهارده بشتغل) — الفعل فضل تاني. ولو بدأت بالفاعل: <b>Ich arbeite heute.</b> التصريف العادي: <b>wohnen</b> ← ich wohne، du wohnst، er/sie/es wohnt، wir wohnen، ihr wohnt، sie/Sie wohnen. الأفعال اللي جذرها بينتهي بـ t/d بتاخد e زيادة: <b>arbeiten</b> ← du arbeitest، er arbeitet.',
      examples: [
        { de: 'Ich arbeite in einer Firma.', ar: 'أنا بشتغل في شركة.' },
        { de: 'Heute arbeite ich zu Hause.', ar: 'النهارده بشتغل في البيت.' },
        { de: 'Du wohnst in Berlin, oder?', ar: 'إنت ساكن في برلين، صح؟' },
        { de: 'Er arbeitet viel.', ar: 'هو بيشتغل كتير.' },
        { de: 'Wir lernen Deutsch.', ar: 'إحنا بنتعلم ألماني.' }
      ]
    },
    vocab: [
      { de: 'arbeiten', ar: 'يشتغل' },
      { de: 'lernen', ar: 'يتعلم' },
      { de: 'wohnen', ar: 'يسكن' },
      { de: 'kommen', ar: 'يجي' },
      { de: 'gehen', ar: 'يمشي / يروح' },
      { de: 'machen', ar: 'يعمل' },
      { de: 'die Firma', ar: 'الشركة' },
      { de: 'zu Hause', ar: 'في البيت' },
      { de: 'heute', ar: 'النهارده' },
      { de: 'viel', ar: 'كتير' },
      { de: 'auch', ar: 'كمان' },
      { de: 'gern', ar: 'بحب / بمزاج' }
    ],
    phrases: [
      { de: 'Ich lerne jeden Tag Deutsch.', ar: 'بتعلم ألماني كل يوم.' },
      { de: 'Ich gehe gern spazieren.', ar: 'بحب أتمشى.' },
      { de: 'Wir arbeiten zusammen.', ar: 'إحنا بنشتغل مع بعض.' },
      { de: 'Was machst du?', ar: 'بتعمل إيه؟' }
    ],
    exercises: [
      { q: '«du» مع «arbeiten»:', opts: ['du arbeitest', 'du arbeitst', 'du arbeitet', 'du arbeiten'], a: 0, de: true },
      { q: '«النهارده بشتغل» بترتيب صح:', opts: ['Heute arbeite ich.', 'Heute ich arbeite.', 'Ich heute arbeite.', 'Arbeite heute ich.'], a: 0, de: true },
      { q: '«er» مع «wohnen»:', opts: ['er wohnt', 'er wohnen', 'er wohnst', 'er wohnet'], a: 0, de: true },
      { q: '«wir lernen» معناها؟', opts: ['إحنا بنتعلم', 'إنت بتتعلم', 'هم بيتعلموا', 'هي بتتعلم'], a: 0, de: true },
      { q: 'الفعل في الجملة الخبرية بيبقى؟', opts: ['تاني عنصر', 'آخر عنصر', 'أول عنصر', 'في أي مكان'], a: 0 }
    ]
  },
  {
    id: 'A1.4',
    title: 'الأسماء والجنس: der, die, das',
    goal: 'تعرف جنس أي اسم ألماني وتجمع الأسماء صح.',
    grammar: {
      title: 'تلات أجناس + الجمع',
      explain: 'كل اسم ألماني ليه جنس: <b>der</b> (مذكر)، <b>die</b> (مؤنث)، <b>das</b> (محايد). والجنس مش دايمًا منطقي: <b>das Mädchen</b> (البنت) محايد! لازم تحفظ الاسم مع أداته: مش <b>Tisch</b> لوحده، لكن <b>der Tisch</b>. وكل الأسماء في الألماني بتتكتب بحرف كبير. الجمع غالبًا <b>die</b> + تغيير في الآخر: <b>der Tisch → die Tische</b>، <b>das Kind → die Kinder</b>، <b>die Frau → die Frauen</b>، وأحيانًا Umlaut: <b>der Mann → die Männer</b>.',
      examples: [
        { de: 'Der Tisch ist groß.', ar: 'الترابيزة كبيرة. (der)' },
        { de: 'Die Tür ist offen.', ar: 'الباب مفتوح. (die)' },
        { de: 'Das Fenster ist neu.', ar: 'الشباك جديد. (das)' },
        { de: 'Die Kinder spielen.', ar: 'الأطفال بيلعبوا. (جمع)' },
        { de: 'Das Mädchen heißt Sara.', ar: 'البنت اسمها سارة. (محايد رغم إنها بنت)' }
      ]
    },
    vocab: [
      { de: 'der Tisch', ar: 'الترابيزة' },
      { de: 'der Stuhl', ar: 'الكرسي' },
      { de: 'die Tür', ar: 'الباب' },
      { de: 'das Fenster', ar: 'الشباك' },
      { de: 'das Haus', ar: 'البيت' },
      { de: 'der Mann', ar: 'الراجل' },
      { de: 'die Frau', ar: 'الست / الزوجة' },
      { de: 'das Kind', ar: 'الطفل' },
      { de: 'das Mädchen', ar: 'البنت' },
      { de: 'die Kinder', ar: 'الأطفال' },
      { de: 'die Männer', ar: 'الرجالة' },
      { de: 'die Häuser', ar: 'البيوت' }
    ],
    phrases: [
      { de: 'Das Haus ist sehr alt.', ar: 'البيت قديم جدًا.' },
      { de: 'Die Tür ist zu.', ar: 'الباب مقفول.' },
      { de: 'Der Stuhl ist kaputt.', ar: 'الكرسي مكسور.' },
      { de: 'Wo sind die Kinder?', ar: 'فين الأطفال؟' }
    ],
    exercises: [
      { q: 'أداة «Tür»:', opts: ['die', 'der', 'das', 'den'], a: 0 },
      { q: 'أداة «Mädchen»:', opts: ['das', 'die', 'der', 'den'], a: 0 },
      { q: 'جمع «das Kind»:', opts: ['die Kinder', 'die Kinds', 'die Kindes', 'der Kinder'], a: 0, de: true },
      { q: 'أداة «Haus»:', opts: ['das', 'der', 'die', 'dem'], a: 0 },
      { q: 'في الألماني الأسماء بتتكتب؟', opts: ['بحرف كبير دايمًا', 'بحرف صغير', 'زي الإنجليزي', 'بحرف كبير في أول الجملة بس'], a: 0 }
    ]
  },
  {
    id: 'A1.5',
    title: 'sein و haben مع حالة الفاعل (Nominativ)',
    goal: 'تستخدم أهم فعلين في الألماني وتقول «أنا، إنت، هو» صح.',
    grammar: {
      title: 'sein (يكون) و haben (يملك)',
      explain: '<b>sein</b>: ich bin، du bist، er/sie/es ist، wir sind، ihr seid، sie/Sie sind. و<b>haben</b>: ich habe، du hast، er/sie/es hat، wir haben، ihr habt، sie/Sie haben. الحالة الأولى (<b>Nominativ</b>) هي حالة الفاعل: <b>Der Mann ist Lehrer</b> — «der» هنا فاعل. والأدوات النكرة: <b>ein</b> (مذكر/محايد)، <b>eine</b> (مؤنث): <b>ein Tisch، eine Tür، ein Haus</b>. والنفي بـ <b>kein/keine</b>: <b>Ich habe keinen Bruder</b> (مش عندي أخ).',
      examples: [
        { de: 'Ich bin Lehrer.', ar: 'أنا مدرّس.' },
        { de: 'Du bist müde.', ar: 'إنت تعبان.' },
        { de: 'Er hat ein Auto.', ar: 'عنده عربية.' },
        { de: 'Wir sind aus Ägypten.', ar: 'إحنا من مصر.' },
        { de: 'Sie hat keine Zeit.', ar: 'هي مش عندها وقت.' }
      ]
    },
    vocab: [
      { de: 'sein', ar: 'يكون' },
      { de: 'haben', ar: 'يملك / عنده' },
      { de: 'der Lehrer', ar: 'المدرّس' },
      { de: 'der Schüler', ar: 'التلميذ' },
      { de: 'das Auto', ar: 'العربية' },
      { de: 'die Zeit', ar: 'الوقت' },
      { de: 'der Bruder', ar: 'الأخ' },
      { de: 'die Schwester', ar: 'الأخت' },
      { de: 'müde', ar: 'تعبان' },
      { de: 'glücklich', ar: 'مبسوط' },
      { de: 'neu', ar: 'جديد' },
      { de: 'alt', ar: 'قديم / عجوز' }
    ],
    phrases: [
      { de: 'Ich bin 25 Jahre alt.', ar: 'عندي ٢٥ سنة.' },
      { de: 'Hast du Geschwister?', ar: 'عندك إخوات؟' },
      { de: 'Sie ist nicht zu Hause.', ar: 'هي مش في البيت.' },
      { de: 'Wir haben ein Problem.', ar: 'إحنا عندنا مشكلة.' }
    ],
    exercises: [
      { q: '«du» مع «sein»:', opts: ['du bist', 'du bistest', 'du sein', 'du seist'], a: 0, de: true },
      { q: '«er» مع «haben»:', opts: ['er hat', 'er habt', 'er habe', 'er hast'], a: 0, de: true },
      { q: 'عندي عربية:', opts: ['Ich habe ein Auto.', 'Ich habe einen Auto.', 'Ich habe eine Auto.', 'Ich bin ein Auto.'], a: 0, de: true },
      { q: 'مؤنث نكرة:', opts: ['eine Tür', 'ein Tür', 'einen Tür', 'einer Tür'], a: 0, de: true },
      { q: '«Wir sind» معناها؟', opts: ['إحنا (فعل يكون)', 'إحنا عندنا', 'إنتو', 'هم'], a: 0, de: true }
    ]
  },
  {
    id: 'A1.6',
    title: 'حالة المفعول: Akkusativ',
    goal: 'تقول «أنا شايف الراجل» و«عندي قلم» بالشكل الصح.',
    grammar: {
      title: 'Akkusativ: المذكر بس هو اللي بيتغير',
      explain: 'لما الاسم يبقى مفعول به (اللي بيحصل عليه الفعل)، بنستخدم <b>Akkusativ</b>. التغيير الوحيد: المذكر <b>der → den</b> و<b>ein → einen</b>. المؤنث والمحايد والجمع مش بيتغيروا: <b>die Frau</b>، <b>das Kind</b>، <b>die Kinder</b>. أمثلة: <b>Ich sehe den Mann</b> (شايف الراجل)، <b>Ich kaufe einen Tisch</b>، <b>Ich habe eine Schwester</b>. أفعال كتير بتاخد Akkusativ: haben، sehen، kaufen، essen، trinken، brauchen، mögen.',
      examples: [
        { de: 'Ich sehe den Mann.', ar: 'أنا شايف الراجل.' },
        { de: 'Ich kaufe einen Tisch.', ar: 'أنا بشتري ترابيزة.' },
        { de: 'Wir essen das Brot.', ar: 'إحنا بناكل العيش.' },
        { de: 'Sie trinkt einen Kaffee.', ar: 'هي بتشرب قهوة.' },
        { de: 'Brauchst du die Karte?', ar: 'محتاج الخريطة؟' }
      ]
    },
    vocab: [
      { de: 'sehen', ar: 'يشوف' },
      { de: 'kaufen', ar: 'يشتري' },
      { de: 'essen', ar: 'ياكل' },
      { de: 'trinken', ar: 'يشرب' },
      { de: 'brauchen', ar: 'يحتاج' },
      { de: 'das Brot', ar: 'العيش' },
      { de: 'der Kaffee', ar: 'القهوة' },
      { de: 'das Wasser', ar: 'المية' },
      { de: 'die Karte', ar: 'الخريطة / التذكرة' },
      { de: 'der Apfel', ar: 'التفاحة' },
      { de: 'das Geld', ar: 'الفلوس' },
      { de: 'mögen', ar: 'يحب' }
    ],
    phrases: [
      { de: 'Ich möchte einen Kaffee, bitte.', ar: 'عايز قهوة لو سمحت.' },
      { de: 'Ich esse gern Äpfel.', ar: 'بحب آكل تفاح.' },
      { de: 'Ich brauche das Geld nicht.', ar: 'مش محتاج الفلوس.' },
      { de: 'Siehst du den Bus?', ar: 'شايف الأتوبيس؟' }
    ],
    exercises: [
      { q: '«شايف الراجل»:', opts: ['Ich sehe den Mann.', 'Ich sehe der Mann.', 'Ich sehe dem Mann.', 'Ich sehe ein Mann.'], a: 0, de: true },
      { q: '«بشتري ترابيزة»:', opts: ['Ich kaufe einen Tisch.', 'Ich kaufe ein Tisch.', 'Ich kaufe einer Tisch.', 'Ich kaufe dem Tisch.'], a: 0, de: true },
      { q: 'الأداة الصح: «Ich trinke ___ Wasser.»', opts: ['das', 'den', 'dem', 'der'], a: 0, de: true },
      { q: 'في Akkusativ بيتغير؟', opts: ['المذكر بس', 'كل الأجناس', 'المؤنث بس', 'مفيش حاجة'], a: 0 },
      { q: '«Ich esse einen Apfel» معناها؟', opts: ['أنا باكل تفاحة', 'أنا عندي تفاحة', 'أنا بحب التفاح', 'أنا بشتري تفاحة'], a: 0, de: true }
    ]
  }
];
