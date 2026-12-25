/* B1 — حوارات وتدريب نطق */
window.DIALOGUES_B1 = [
  {
    id: 'D-B1.1',
    level: 'B1',
    title: 'مقابلة شغل',
    scene: 'رايح مقابلة في شركة لوجستيك. بيسألوك عن خبرتك، وعن ألماني، وعن مرتبك المتوقع.',
    lines: [
      { who: 'A', de: 'Guten Tag, Herr Ahmed. Setzen Sie sich bitte. Erzählen Sie uns kurz von sich.', ar: 'نهارك سعيد يا أستاذ أحمد. اتفضل اقعد. احكيلنا باختصار عن نفسك.' },
      { who: 'B', de: 'Danke. Ich komme aus Kairo und lebe seit zwei Jahren in Deutschland. Ich arbeite im Lager und mache gerade eine Weiterbildung.', ar: 'شكرًا. أنا من القاهرة وعايش في ألمانيا من سنتين. بشتغل في المخزن وبعمل دورة تدريبية حاليًا.' },
      { who: 'A', de: 'Warum möchten Sie bei uns arbeiten?', ar: 'ليه عايز تشتغل عندنا؟' },
      { who: 'B', de: 'Weil Sie mit internationalen Kunden arbeiten. Meine Erfahrung mit Logistik und Sprachen passt gut dazu.', ar: 'لأنكم بتشتغلوا مع عملاء دوليين. خبرتي في اللوجستيك واللغات تناسب ده كويس.' },
      { who: 'A', de: 'Wie gut ist Ihr Deutsch?', ar: 'ألماني بتاعك إيه مستواه؟' },
      { who: 'B', de: 'Ich verstehe fast alles im Alltag. Am Telefon muss ich manchmal nachfragen, aber ich lerne jeden Tag.', ar: 'بفهم تقريبًا كل حاجة في اليومي. في التليفون أحيانًا بطلب إعادة، بس بتعلم كل يوم.' },
      { who: 'A', de: 'Was sind Ihre Schwächen?', ar: 'إيه نقاط ضعفك؟' },
      { who: 'B', de: 'Ich arbeite manchmal zu genau und brauche länger. Aber ich habe gelernt, Prioritäten zu setzen.', ar: 'أحيانًا بدقق أكتر من اللازم وبتأخر. بس اتعلمت أحدد الأولويات.' },
      { who: 'A', de: 'Gut. Und was erwarten Sie gehaltlich?', ar: 'كويس. وتتوقع مرتب قد إيه؟' },
      { who: 'B', de: 'Ich orientiere mich an vergleichbaren Stellen, also etwa 2.400 Euro brutto. Ist das realistisch?', ar: 'بمشي على الوظائف المشابهة، يعني حوالي ٢٤٠٠ يورو إجمالي. ده واقعي؟' },
      { who: 'A', de: 'Ja, das ist im Rahmen. Wir melden uns nächste Woche.', ar: 'أيوه، ده في الحدود. هنكلمك الأسبوع الجاي.' }
    ],
    q: {
      q: 'هو رد على سؤال «نقاط ضعفك» إزاي؟',
      opts: ['قال إنه بيدقق أكتر من اللازم بس اتعلم يحدد الأولويات', 'قال إنه مبيسيبش الشغل غير لما يخلص', 'قال إنه مبيعرفش يتكلم ألماني كويس', 'رفض يجيب على السؤال'],
      a: 0,
      why: 'قال «Ich arbeite manchmal zu genau und brauche länger» — يعني بيدقق زيادة، وبعدها قال إنه اتعلم يحدد الأولويات.'
    }
  },
  {
    id: 'D-B1.2',
    level: 'B1',
    title: 'التدفئة بايظة وصاحب الشقة مش راضي',
    scene: 'التدفئة مش شغالة من يومين، وبتكلم صاحب الشقة. الموقف محتاج مؤدب وحاسم في نفس الوقت.',
    lines: [
      { who: 'B', de: 'Guten Tag, hier ist Ahmed aus dem dritten Stock. Die Heizung funktioniert seit zwei Tagen nicht.', ar: 'نهارك سعيد، أنا أحمد من الدور التالت. التدفئة مش شغالة من يومين.' },
      { who: 'A', de: 'Das tut mir leid. Haben Sie schon beim Hausmeister gefragt?', ar: 'أنا آسف. سألت البواب؟' },
      { who: 'B', de: 'Ja, er sagt, er kann das nicht reparieren. Es ist ein Problem mit der Anlage.', ar: 'أيوه، بيقول مش قادر يصلحها. المشكلة في الوحدة نفسها.' },
      { who: 'A', de: 'Ich kümmere mich darum, aber das dauert vielleicht eine Woche.', ar: 'هتابع الموضوع، بس يمكن ياخد أسبوع.' },
      { who: 'B', de: 'Eine Woche ist zu lang. Es sind draußen minus fünf Grad. Könnten Sie einen Handwerker schneller schicken?', ar: 'أسبوع كتير. برة خمسة تحت الصفر. تقدر تبعت فني أسرع؟' },
      { who: 'A', de: 'Ich versuche es. Sonst stelle ich Ihnen einen Heizlüfter zur Verfügung.', ar: 'هحاول. وإلا هوفرلك دفاية.' },
      { who: 'B', de: 'Das wäre eine Lösung, aber ich möchte auch, dass die Miete für diese Tage reduziert wird.', ar: 'دي حل، بس أنا عايز كمان الإيجار يتخفض عن الأيام دي.' },
      { who: 'A', de: 'Das können wir besprechen, wenn das Problem behoben ist.', ar: 'نقدر نتكلم في ده لما المشكلة تتحل.' },
      { who: 'B', de: 'Gut. Ich schreibe Ihnen heute eine E-Mail, damit wir alles schriftlich haben.', ar: 'تمام. هبعتلك إيميل النهارده عشان كل حاجة تبقى مكتوبة.' }
    ],
    q: {
      q: 'هو طلب إيه في الآخر؟',
      opts: ['إن المشكلة تتكتب في إيميل وتتخصم أيام من الإيجار', 'إنه يمشي من الشقة فورًا', 'إنه يستنى أسبوع من غير كلام', 'إنه يدفع زيادة'],
      a: 0,
      why: 'طلب تخفيض الإيجار («dass die Miete reduziert wird») وقال إنه هيبعت إيميل عشان كل حاجة تبقى مكتوبة.'
    }
  },
  {
    id: 'D-B1.3',
    level: 'B1',
    title: 'اجتماع شغل: المشروع متأخر',
    scene: 'اجتماع قصير في الشغل، المشروع متأخر أسبوعين، وكل واحد بيقول رأيه.',
    lines: [
      { who: 'A', de: 'Wir liegen zwei Wochen hinter dem Plan. Was schlagen Sie vor?', ar: 'إحنا متأخرين أسبوعين عن الخطة. بتقترح إيه؟' },
      { who: 'B', de: 'Meiner Meinung nach liegt das Problem bei der Abstimmung zwischen den Teams.', ar: 'في رأيي المشكلة في التنسيق بين الفرق.' },
      { who: 'A', de: 'Und was wäre Ihre Lösung?', ar: 'وإيه الحل بتاعك؟' },
      { who: 'B', de: 'Einerseits brauchen wir klarere Aufgaben, andererseits ein kurzes Treffen jeden Morgen.', ar: 'من ناحية محتاجين مهام أوضح، ومن ناحية تانية اجتماع قصير كل صباح.' },
      { who: 'A', de: 'Das kostet Zeit. Ich bin nicht sicher, ob das hilft.', ar: 'ده بياخد وقت. مش متأكد إنه هيساعد.' },
      { who: 'B', de: 'Das stimmt, aber zehn Minuten am Tag sparen uns vielleicht zwei Wochen am Ende.', ar: 'صح، بس عشر دقايق في اليوم ممكن يوفروا أسبوعين في الآخر.' },
      { who: 'A', de: 'Einverstanden. Wer übernimmt die Moderation?', ar: 'موافق. مين هيمسك إدارة الاجتماع؟' },
      { who: 'B', de: 'Ich könnte das übernehmen, wenn Sie möchten.', ar: 'أقدر أعملها لو تحب.' },
      { who: 'A', de: 'Gut, dann ab morgen. Und bitte dokumentieren Sie die Ergebnisse.', ar: 'تمام، يبقى من بكرة. ووثّق النتايج لو سمحت.' }
    ],
    q: {
      q: 'إيه اللي اتفقوا عليه آخر حاجة؟',
      opts: ['اجتماع عشر دقايق كل صباح، وهو اللي هيمسكه', 'إن المشروع يتأجل شهر', 'إنهم يلغوا الاجتماعات خالص', 'إن حد تاني يمسك المشروع'],
      a: 0,
      why: 'اقترح عشر دقايق كل صباح، وافق المدير وقال «dann ab morgen»، وسأله مين هيمسك، فرد إنه يقدر يعملها.'
    }
  }
];

window.PRON_B1 = [
  {
    id: 'P-B1.1',
    level: 'B1',
    title: 'النبر في الكلمات المركبة: Arbeitszimmer مش ArbeitsZIMMER',
    focus: 'الكلمة المركبة نبرها على الجزء الأول · الأفعال المنفصلة نبرها على الحرف',
    explain: 'الألماني بيبني كلمات طويلة بضم كلمتين. النبر بيروح على <b>الجزء الأول</b>: <b>ARbeitszimmer</b> (أوضة الشغل)، <b>HAUStür</b> (باب البيت)، <b>BAHNHof</b> (المحطة)، <b>KREISlauf</b>. لو نبرت الجزء التاني الكلمة تبان أعجمية على الألماني على طول. وفي الأفعال المنفصلة النبر على الحرف: <b>AUFstehen</b>، <b>EINkaufen</b>، <b>ANrufen</b> — وده اللي بيفرق بين <b>UMfahren</b> (تلف حوالين) و<b>umFAHren</b> (تدوسه).',
    pairs: [
      { a: 'ARbeitszimmer', b: 'ArbeitsZIMMER', ar: 'الصح الأول: النبر على Arbeits' },
      { a: 'UMfahren', b: 'umFAHren', ar: 'الأول = تلف حواليه · التاني = تخبطه' }
    ],
    items: [
      { de: 'Arbeitszimmer', hint: 'AR-beits-tsimer — أوضة الشغل' },
      { de: 'Bahnhof', hint: 'BAHN-hof — محطة القطر' },
      { de: 'Haustür', hint: 'HAUS-tür — باب البيت' },
      { de: 'einkaufen', hint: 'AIN-kaufen — يشتري (النبر على ein)' },
      { de: 'anrufen', hint: 'AN-rufen — يتصل (النبر على an)' },
      { de: 'Krankenhaus', hint: 'KRAN-ken-haus — مستشفى' }
    ]
  },
  {
    id: 'P-B1.2',
    level: 'B1',
    title: 'الكلام السريع: اللي بيتاكل من الكلمة',
    focus: '-en في آخر الفعل بتخف · nicht/nichts · مجموعات الحروف',
    explain: 'الألماني في الكلام العادي مش بينطق كل حرف. نهاية الفعل <b>-en</b> بتبقى <b>-n</b> خفيفة: <b>machen</b> = «ماخن»، <b>haben</b> = «هابن»، <b>sprechen</b> = «شبريشن». و<b>ich habe</b> في الكلام بتبقى «ich hab». و<b>nicht</b> بتنتهي بـ<t> واضحة، لكن <b>nichts</b> بزيادة <b>s</b> — والفرق ده بيفرق في المعنى. والمجموعات الصعبة: <b>Herbst</b> (هيرپست)، <b>Arzt</b> (آرتست)، <b>selbst</b> (زيلپست) — الحروف كلها بتتنطق، مفيش حرف بيتشال.',
    pairs: [
      { a: 'nicht', b: 'nichts', ar: 'مش · ولا حاجة — الـs بتغير المعنى' },
      { a: 'machen', b: 'mach', ar: 'ماخن · ماخ (في الكلام السريع)' }
    ],
    items: [
      { de: 'Ich habe nichts gesagt.', hint: 'إش هابه نيشts جِزاخت — مقولتش حاجة' },
      { de: 'Wir machen das morgen.', hint: 'فير ماخن داس مورغن' },
      { de: 'Er ist Arzt.', hint: 'إر إست آرتست — الحروف كلها بتتنطق' },
      { de: 'Ich verstehe das nicht.', hint: 'إش فيرشتيه داس نيشت' },
      { de: 'Im Herbst regnet es oft.', hint: 'إم هيرپست ريجنت إس أوفت' },
      { de: 'Das habe ich selbst gemacht.', hint: 'داس هابه إش زيلپست جِماخت' }
    ]
  }
];
