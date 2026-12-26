/* B2 — حوارات وتدريب نطق */
window.DIALOGUES_B2 = [
  {
    id: 'D-B2.1',
    level: 'B2',
    title: 'فاتورة غلط: شكوى رسمية من غير عصبية',
    scene: 'وصلتلك فاتورة كهربا فيها مبلغ مش منطقي. بتكلم خدمة العملاء، والهدف: توضيح + مطالبة مكتوبة، من غير ما تفقد هدوءك.',
    lines: [
      { who: 'A', name: 'خدمة العملاء', de: 'Guten Tag, Kundenservice Meyer. Wie kann ich Ihnen helfen?', ar: 'نهارك سعيد، خدمة العملاء ماير. أقدر أساعدك إزاي؟' },
      { who: 'B', name: 'إنت', de: 'Guten Tag. Es geht um meine Rechnung vom März. Der Betrag ist fast doppelt so hoch wie sonst.', ar: 'نهارك سعيد. الموضوع فاتورة مارس. المبلغ تقريبًا ضعف المعتاد.' },
      { who: 'A', name: 'خدمة العملاء', de: 'Haben Sie den Zählerstand selbst abgelesen?', ar: 'إنت قريت العداد بنفسك؟' },
      { who: 'B', name: 'إنت', de: 'Ja, und ich habe ein Foto gemacht. Der Verbrauch kann so nicht stimmen.', ar: 'أيوه، وصورت صورة. الاستهلاك مش ممكن يبقى كده.' },
      { who: 'A', name: 'خدمة العملاء', de: 'Ich sehe hier eine Schätzung. Die wird automatisch erstellt, wenn kein Stand vorliegt.', ar: 'أنا شايف هنا تقدير. ده بيتعمل أوتوماتيك لو مفيش قراءة.' },
      { who: 'B', name: 'إنت', de: 'Dann bitten Sie bitte um eine Korrektur. Ich hätte gern eine schriftliche Bestätigung.', ar: 'يبقى اطلبوا تصحيح. وكنت عايز تأكيد مكتوب.' },
      { who: 'A', name: 'خدمة العملاء', de: 'Das kann ich veranlassen. Die Bearbeitung dauert etwa zehn Werktage.', ar: 'أقدر أعمل ده. المعالجة بتاخد حوالي عشرة أيام عمل.' },
      { who: 'B', name: 'إنت', de: 'Zehn Tage sind lang, allerdings akzeptiere ich das, wenn die Frist schriftlich bestätigt wird.', ar: 'عشرة أيام كتير، بس هقبل لو المدة اتأكدت كتابة.' },
      { who: 'A', name: 'خدمة العملاء', de: 'In Ordnung. Sie erhalten heute noch eine E-Mail.', ar: 'تمام. هيوصلك إيميل النهارده.' },
      { who: 'B', name: 'إنت', de: 'Danke. Bis zum Eingang der Bestätigung zahle ich den strittigen Betrag nicht.', ar: 'شكرًا. لحد ما ييجي التأكيد، مش هدفع المبلغ المتنازع عليه.' },
      { who: 'A', name: 'خدمة العملاء', de: 'Das ist Ihr gutes Recht. Ich vermerke es im System.', ar: 'ده حقك. هسجله في النظام.' }
    ],
    q: {
      q: 'إيه اللي طلبه العميل في الآخر؟',
      opts: ['تأكيد مكتوب بالمدة، وإنه مش هيدفع المبلغ لحد ما ييجي', 'إن الفاتورة تتلغي خالص', 'إن حد ييجي يقرا العداد بكرة', 'إنه يدفع نص المبلغ'],
      a: 0,
      why: 'طلب تأكيد كتابي للمدة، وقال إنه مش هيدفع المبلغ المتنازع عليه لحد ما ييجي التأكيد.'
    }
  },
  {
    id: 'D-B2.2',
    level: 'B2',
    title: 'عقد شقة: البنود اللي بتفرق',
    scene: 'بتقرا عقد إيجار مع صاحب الشقة. في بنود عن الـNebenkosten والتجديد والمدة. لازم تفهم كل بند قبل ما توقّع.',
    lines: [
      { who: 'A', name: 'صاحب الشقة', de: 'Die Miete beträgt 850 Euro kalt, die Nebenkosten werden jährlich abgerechnet.', ar: 'الإيجار ٨٥٠ يورو بارد، والمصاريف الإضافية بتتحسب سنويًا.' },
      { who: 'B', name: 'إنت', de: 'Welche Kosten sind in den Nebenkosten enthalten?', ar: 'إيه المصاريف اللي داخلة في الإضافية؟' },
      { who: 'A', name: 'صاحب الشقة', de: 'Wasser, Müll und die Heizung. Strom zahlen Sie selbst.', ar: 'المية والزبالة والتدفئة. الكهربا إنت بتدفعها.' },
      { who: 'B', name: 'إنت', de: 'Und wie hoch war die Nachzahlung im letzten Jahr?', ar: 'وكام كان المبلغ الإضافي اللي اتدفع السنة اللي فاتت؟' },
      { who: 'A', name: 'صاحب الشقة', de: 'Etwa 300 Euro. Das hängt vom Verbrauch ab.', ar: 'حوالي ٣٠٠ يورو. ده بيعتمد على الاستهلاك.' },
      { who: 'B', name: 'إنت', de: 'Verstehe. Der Vertrag läuft zwei Jahre, dessen Verlängerung muss ich drei Monate vorher kündigen, richtig?', ar: 'فهمت. العقد سنتين، وتجديده لازم أبلغ قبلها بتلات شهور، صح؟' },
      { who: 'A', name: 'صاحب الشقة', de: 'Genau. Und die Kaution beträgt zwei Monatsmieten.', ar: 'بالظبط. والتأمين شهرين إيجار.' },
      { who: 'B', name: 'إنت', de: 'Könnten wir die Kündigungsfrist auf einen Monat verkürzen?', ar: 'ينفع نقصر مدة الإبلاغ لشهر؟' },
      { who: 'A', name: 'صاحب الشقة', de: 'Darüber können wir sprechen, wenn Sie länger bleiben möchten.', ar: 'نقدر نتكلم في ده لو عايز تفضل أطول.' },
      { who: 'B', name: 'إنت', de: 'Gut. Dann würde ich den Vertrag gern vor der Unterschrift prüfen lassen.', ar: 'كويس. يبقى كنت عايز أراجع العقد قبل التوقيع.' }
    ],
    q: {
      q: 'إيه اللي مش داخل في الـNebenkosten؟',
      opts: ['الكهربا', 'المية', 'التدفئة', 'الزبالة'],
      a: 0,
      why: 'صاحب الشقة قال «Strom zahlen Sie selbst» — الكهربا على المستأجر.'
    }
  },
  {
    id: 'D-B2.3',
    level: 'B2',
    title: 'تفاوض على المرتب من غير مواجهة',
    scene: 'شغال سنة ونص، ومهامك زادت. عايز تتكلم في المرتب. المطلوب: حجة واضحة ورقم، ومرونة في الشكل.',
    lines: [
      { who: 'B', name: 'إنت', de: 'Hätten Sie kurz Zeit? Ich würde gern über meine Aufgaben und das Gehalt sprechen.', ar: 'عندك دقيقة؟ كنت عايز أتكلم عن مهامي والمرتب.' },
      { who: 'A', name: 'المدير', de: 'Natürlich. Was liegt dir auf dem Herzen?', ar: 'طبعًا. إيه اللي في بالك؟' },
      { who: 'B', name: 'إنت', de: 'Seit letztem Jahr betreue ich zusätzlich zwei Kunden. Die Verantwortung ist deutlich gestiegen.', ar: 'من السنة اللي فاتت بتابع عميلين زيادة. المسؤولية زادت بشكل واضح.' },
      { who: 'A', name: 'المدير', de: 'Das stimmt, allerdings war das eine Übergangslösung.', ar: 'ده صح، بس ده كان حل مؤقت.' },
      { who: 'B', name: 'إنت', de: 'Es läuft seit acht Monaten so. Deshalb hätte ich gern eine Anpassung von etwa zehn Prozent.', ar: 'ماشي كده من تمان شهور. عشان كده كنت عايز تعديل حوالي ١٠٪.' },
      { who: 'A', name: 'المدير', de: 'Zehn Prozent sind viel in der aktuellen Lage.', ar: '١٠٪ كتير في الوضع الحالي.' },
      { who: 'B', name: 'إنت', de: 'Das verstehe ich. Wäre eine schrittweise Erhöhung denkbar, zum Beispiel fünf Prozent jetzt und fünf in sechs Monaten?', ar: 'أنا فاهم ده. ينفع زيادة على مراحل، يعني ٥٪ دلوقتي و٥٪ بعد ست شهور؟' },
      { who: 'A', name: 'المدير', de: 'Das könnte ich vorschlagen. Ich brauche aber eine schriftliche Zusammenfassung deiner Aufgaben.', ar: 'أقدر أقترح ده. بس محتاج ملخص مكتوب لمهامك.' },
      { who: 'B', name: 'إنت', de: 'Mache ich bis Freitag. Vielen Dank, dass Sie sich Zeit nehmen.', ar: 'هعمله قبل الجمعة. شكرًا إنك بتدي وقت.' },
      { who: 'A', name: 'المدير', de: 'Gern. Und bring beim nächsten Gespräch konkrete Zahlen mit.', ar: 'العفو. وهات أرقام محددة في الكلام الجاي.' }
    ],
    q: {
      q: 'إيه البديل اللي اقترحه الموظف؟',
      opts: ['زيادة على مرحلتين: ٥٪ دلوقتي و٥٪ بعد ست شهور', 'زيادة ١٠٪ فورًا أو استقالة', 'مكافأة بدل الزيادة', 'ساعات عمل أقل بنفس المرتب'],
      a: 0,
      why: 'اقترح «schrittweise Erhöhung»: خمسة دلوقتي وخمسة بعد ست شهور.'
    }
  }
];

window.PRON_B2 = [
  {
    id: 'P-B2.1',
    level: 'B2',
    title: 'نبر الجملة: الكلمة المهمة بتعلى',
    focus: 'النبر بيقع على المعلومة الجديدة، مش على أول كلمة',
    explain: 'في الجملة الألمانية، النبر مش على كل كلمة بالتساوي: الكلمة اللي فيها المعلومة الجديدة بتعلى، والباقي بيهدى. في <b>Ich fahre morgen nach Berlin</b> النبر على <b>Berlin</b>. ولو عايز تصحح معلومة غلط، النبر بيروح على الكلمة اللي بتصححها: <b>Nein, ich fahre MORGEN, nicht heute</b>. وده اللي بيفرق بين جملة عادية وجملة فيها اعتراض.',
    pairs: [
      { a: 'Ich fahre MORGEN nach Berlin.', b: 'Ich fahre morgen nach BERLIN.', ar: 'الأولى بتصحح اليوم، التانية بتصحح المكان' },
      { a: 'Ich habe das nicht gesagt.', b: 'ICH habe das nicht gesagt.', ar: 'التانية بت accuse حد تاني' }
    ],
    items: [
      { de: 'Ich fahre morgen nach Berlin.', hint: 'النبر على BER-lin' },
      { de: 'Nein, ich fahre MORGEN, nicht heute.', hint: 'النبر على MOR-gen للتصحيح' },
      { de: 'Das habe ich nicht gesagt.', hint: 'النبر على GEsagt أو nicht حسب القصد' },
      { de: 'Wir treffen uns um acht am Bahnhof.', hint: 'النبر على ACHT أو BAHN-hof' },
      { de: 'Er hat den Termin leider abgesagt.', hint: 'النبر على AB-gesagt' },
      { de: 'Ich hätte gern einen Kaffee.', hint: 'النبر على KAF-fee، والنغمة بتطلع في الآخر' }
    ]
  },
  {
    id: 'P-B2.2',
    level: 'B2',
    title: 'أصوات بتفضح اللهجة: ü، r، و-ig',
    focus: 'الـü والـr في الآخر والـ-ig',
    explain: 'تلات أصوات بتفرق بين اللي اتعلم من كتاب واللي سمع كتير: <b>ü</b> (زي «إي» بضم الشفايف: <b>für</b>, <b>müssen</b>), <b>r</b> في آخر الكلمة بتخف لصوت قريب من «أ» (<b>der</b> = دِيَا، <b>arbeiten</b> = آربايتن، <b>Uhr</b> = أُوَا), و<b>-ig</b> في الآخر بتتنطق «ش» خفيفة (<b>wichtig</b> = فيشتِش، <b>zwanzig</b> = تسفانتسش). كمان <b>-er</b> في الآخر بتبقى «أ»: <b>Lehrer</b> = ليرَا.',
    pairs: [
      { a: 'wichtig', b: 'wischtig', ar: 'الاتنين صح: -ig بتتنطق «ش» خفيفة' },
      { a: 'der Lehrer', b: 'der Lehrerrr', ar: 'الصح الأول: -er بتخف لـ«أ»' }
    ],
    items: [
      { de: 'Ich möchte für dich arbeiten.', hint: 'إش موشته فُور دِش آربايتن' },
      { de: 'Das ist wichtig.', hint: 'داس إست فيشتِش' },
      { de: 'Der Lehrer kommt gleich.', hint: 'ديا ليرَا كومت جلايش' },
      { de: 'Zwanzig Minuten, bitte.', hint: 'تسفانتسش مينوتن، بيته' },
      { de: 'Wie spät ist es?', hint: 'في شبيت إست إس — الـä مفتوحة' },
      { de: 'Mein Bruder wohnt in München.', hint: 'ماين برودَا فونت إن مونشن' }
    ]
  }
];
