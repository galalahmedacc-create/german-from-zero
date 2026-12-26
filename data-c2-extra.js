/* C2 — حوارات وتدريب نطق */
window.DIALOGUES_C2 = [
  {
    id: 'D-C2.1',
    level: 'C2',
    title: 'مقابلة لمنصب قيادي: اللغة تحت الضغط',
    scene: 'مقابلة لمنصب مدير فريق. الأسئلة مفتوحة، والمطلوب موقف واضح مش إجابات محفوظة.',
    lines: [
      { who: 'A', name: 'المقابل', de: 'Was qualifiziert Sie Ihrer Ansicht nach für diese Führungsrolle?', ar: 'إيه اللي يؤهلك من وجهة نظرك للدور القيادي ده؟' },
      { who: 'B', name: 'إنت', de: 'Zum einen habe ich drei Jahre ein Team von acht Personen geführt, zum anderen kenne ich die Prozesse aus der Praxis.', ar: 'من ناحية قدت فريق من تمانية لمدة تلات سنين، ومن ناحية تانية أنا عارف العمليات من الشغل نفسه.' },
      { who: 'A', name: 'المقابل', de: 'Und was wäre Ihre erste Maßnahme?', ar: 'وإيه أول إجراء ليك؟' },
      { who: 'B', name: 'إنت', de: 'Zunächst würde ich die Erwartungen klären. Ohne klare Ziele ist jede Strukturreform verfrüht.', ar: 'في البداية هوضح التوقعات. من غير أهداف واضحة أي إصلاح هيكلي بيبقى سابق لأوانه.' },
      { who: 'A', name: 'المقابل', de: 'Ein Kollege behauptet, Sie seien zu ungeduldig.', ar: 'فيه زميل بيقول إنك متسرع.' },
      { who: 'B', name: 'إنت', de: 'Das räume ich teilweise ein. Allerdings hat Ungeduld auch Projekte gerettet, die sonst verschleppt worden wären.', ar: 'أنا مسلّم بكده جزئيًا. بس التسرع كمان أنقذ مشاريع كانت هتتأجل.' },
      { who: 'A', name: 'المقابل', de: 'Wie gehen Sie mit Widerstand um?', ar: 'بتتعامل مع المقاومة إزاي؟' },
      { who: 'B', name: 'إنت', de: 'Indem ich zuerst zuhöre und dann Entscheidungen begründe. Widerstand verschwindet nicht durch Anweisungen.', ar: 'بإني أسمع الأول وبعدها أبرر القرارات. المقاومة مبتختفيش بالأوامر.' },
      { who: 'A', name: 'المقابل', de: 'Gut. Eine letzte Frage: Was würden Sie anders machen als Ihr Vorgänger?', ar: 'كويس. سؤال أخير: إيه اللي هتعمله غير اللي قبلك؟' },
      { who: 'B', name: 'إنت', de: 'Ich würde die Verantwortung klarer verteilen, statt alles zentral zu entscheiden.', ar: 'هوزع المسؤولية بوضوح أكتر، بدل ما كل حاجة تتقرر مركزيًا.' }
    ],
    q: {
      q: 'إيه أول إجراء قال إنه هيعمله؟',
      opts: ['توضيح التوقعات قبل أي إصلاح هيكلي', 'تغيير الفريق كله', 'تقليل عدد الاجتماعات', 'زيادة الميزانية'],
      a: 0,
      why: 'قال «Zunächst würde ich die Erwartungen klären» — الأول التوقعات، وبعدها أي إصلاح.'
    }
  },
  {
    id: 'D-C2.2',
    level: 'C2',
    title: 'مناظرة: الشغل من البيت بين الحرية والرقابة',
    scene: 'مناظرة داخل شركة. الطرف التاني بيطالب برجوع كامل للمكتب. المطلوب: تسليم، اعتراض، بديل عملي.',
    lines: [
      { who: 'A', name: 'الطرف التاني', de: 'Ohne Präsenz geht die Teamkultur verloren. Das ist doch offensichtlich.', ar: 'من غير حضور ثقافة الفريق بتضيع. وده واضح.' },
      { who: 'B', name: 'إنت', de: 'Das räume ich ein — Präsenz hat einen Wert. Allerdings zeigt unsere Umfrage, dass die Zufriedenheit im Homeoffice gestiegen ist.', ar: 'أنا مسلّم بكده — للحضور قيمة. بس الاستبيان بتاعنا بيقول إن الرضا زاد في الشغل من البيت.' },
      { who: 'A', name: 'الطرف التاني', de: 'Zufriedenheit ist kein Ergebnis.', ar: 'الرضا مش نتيجة شغل.' },
      { who: 'B', name: 'إنت', de: 'Richtig. Deshalb schlage ich zwei feste Bürotage vor, an denen alle da sind — für Austausch, nicht für Kontrolle.', ar: 'صح. عشان كده أقترح يومين ثابتين في المكتب الكل يكون موجود فيهم — للتواصل مش للرقابة.' },
      { who: 'A', name: 'الطرف التاني', de: 'Und wenn jemand nicht kommen kann?', ar: 'ولو حد مش قادر ييجي؟' },
      { who: 'B', name: 'إنت', de: 'Dann gilt eine Ausnahme, sofern die Aufgabe es zulässt. Entscheidend ist das Ergebnis, nicht der Stuhl.', ar: 'يبقى فيه استثناء بشرط إن المهمة تسمح. المهم النتيجة مش الكرسي.' },
      { who: 'A', name: 'الطرف التاني', de: 'Das wäre ein Kompromiss, mit dem ich leben könnte.', ar: 'ده حل وسط أقدر أعيش معاه.' },
      { who: 'B', name: 'إنت', de: 'Gut. Dann halten wir fest: zwei Präsenztage, klare Ausnahmen, Evaluation nach drei Monaten.', ar: 'كويس. يبقى نتفق: يومين حضور، استثناءات واضحة، وتقييم بعد تلات شهور.' }
    ],
    q: {
      q: 'إيه الحل اللي اتوصلوا له؟',
      opts: ['يومين حضور ثابتين، استثناءات واضحة، وتقييم بعد تلات شهور', 'رجوع كامل للمكتب', 'شغل من البيت بالكامل', 'إلغاء الاستبيان'],
      a: 0,
      why: 'اليومين + الاستثناءات + التقييم بعد تلات شهور — ده اللي اتفقوا عليه في الآخر.'
    }
  },
  {
    id: 'D-C2.3',
    level: 'C2',
    title: 'مراجعة نص أدبي: الراوي مش الكاتب',
    scene: 'ندوة صغيرة عن قصة قصيرة. المطلوب: تحليل بأدوات، مش انطباع شخصي.',
    lines: [
      { who: 'A', name: 'المشرف', de: 'Was fällt Ihnen an der Erzählweise auf?', ar: 'إيه اللي لفت نظرك في طريقة الحكي؟' },
      { who: 'B', name: 'إنت', de: 'Der Erzähler ist unzuverlässig: Er widerspricht sich zweimal, ohne dass es kommentiert wird.', ar: 'الراوي مش موثوق: بيتناقض مرتين من غير أي تعليق.' },
      { who: 'A', name: 'المشرف', de: 'Und welche Funktion hat das?', ar: 'وده وظيفته إيه؟' },
      { who: 'B', name: 'إنت', de: 'Es legt nahe, dass die Erinnerung der Figur selbst das Thema ist — nicht die Ereignisse.', ar: 'ده بيشير إن ذاكرة الشخصية نفسها هي الموضوع، مش الأحداث.' },
      { who: 'A', name: 'المشرف', de: 'Wie deuten Sie das Meer als Motiv?', ar: 'بتأوّل البحر كموتيف إزاي؟' },
      { who: 'B', name: 'إنت', de: 'Das Meer steht für das, was sich nicht festhalten lässt — passend zur unzuverlässigen Erinnerung.', ar: 'البحر بيرمز للي مش ممكن يتمسك بيه — وده متسق مع الذاكرة غير الموثوقة.' },
      { who: 'A', name: 'المشرف', de: 'Überzeugend. Und die Ironie am Ende?', ar: 'مقنع. والسخرية في الآخر؟' },
      { who: 'B', name: 'إنت', de: 'Die entsteht durch den Kontrast zwischen dem, was er sagt, und dem, was der Leser ahnt.', ar: 'بتبقى من التناقض بين اللي هو بيقوله واللي القارئ بيحسه.' }
    ],
    q: {
      q: 'إيه الفكرة اللي بيدافع عنها في التحليل؟',
      opts: ['إن الموضوع هو ذاكرة الشخصية نفسها مش الأحداث', 'إن القصة سيرة ذاتية للكاتب', 'إن البحر مجرد خلفية', 'إن النهاية سعيدة'],
      a: 0,
      why: 'قال إن الراوي مش موثوق، وده بيشير إن الذاكرة نفسها هي الموضوع.'
    }
  }
];

window.PRON_C2 = [
  {
    id: 'P-C2.1',
    level: 'C2',
    title: 'نبرة الجملة الطويلة: الجملة الثانوية بتنزل',
    focus: 'الجملة الثانوية نغمة هابطة، والرئيسية بترجع تطلع',
    explain: 'في الجمل الطويلة، النغمة بتعمل شكل موجة: الجملة الرئيسية بتطلع، والثانوية بتنزل في آخرها، وبعدها الرئيسية بترجع تطلع. لو نطقت كله بنفس النغمة، السامع بيفقد التركيز — مش لأن الكلمات غلط، لأن الأذن محتاجة إشارات. والأهم: الكلمة اللي قبل الفعل في آخر الجملة الثانوية بتاخد نبر أقوى.',
    pairs: [
      { a: '… weil die Zahlen steigen ↘', b: '… weil die Zahlen steigen ↗', ar: 'الثانوية بتنتهي بنغمة هابطة' },
      { a: 'Zunächst ↘ | dann ↗', b: 'Zunächst ↗ | dann ↘', ar: 'التقسيم بيدي إشارة للانتقال' }
    ],
    items: [
      { de: 'Obwohl die Zahlen gut sind, bleiben Risiken.', hint: 'نغمة هابطة على sind، وبعدها طلوع' },
      { de: 'Zunächst prüfen wir die Daten, anschließend entscheiden wir.', hint: 'وقفة بعد Daten' },
      { de: 'Es ist entscheidend, dass die Frist eingehalten wird.', hint: 'نبر على eingehalten' },
      { de: 'Angesichts der Lage empfehlen wir eine vorsichtige Planung.', hint: 'وقفة بعد Lage' },
      { de: 'Das räume ich ein, allerdings nur teilweise.', hint: 'وقفة بعد ein' },
      { de: 'Zusammenfassend lässt sich sagen, dass beide Seiten Punkte haben.', hint: 'نغمة هابطة في الآخر' }
    ]
  },
  {
    id: 'P-C2.2',
    level: 'C2',
    title: 'الكلمات الصغيرة: نبرة doch وja',
    focus: 'الأدوات دي بتتنطق أخف، لكن النبرة هي اللي بتحمل المعنى',
    explain: '<b>doch</b> و<b>ja</b> و<b>halt</b> كلمات صغيرة، لكن نبرتها هي اللي بتغير المعنى. <b>doch</b> التصحيحية بتاخد نبر أعلى شوية وبتطلع في الآخر (<b>Das ist DOCH nicht fair</b>)، و<b>ja</b> الملاحظة بتتنطق هادية (<b>Du bist ja müde</b>). لو نبرت <b>ja</b> بقوة، الجملة تتحول لاتهام. و<b>halt</b> بتتنطق قصيرة وسريعة — هي أداة استسلام مش أداة نقاش.',
    pairs: [
      { a: 'Das ist DOCH nicht fair.', b: 'Das ist doch nicht fair.', ar: 'الأولى اعتراض قوي، التانية أهدى' },
      { a: 'Du bist ja müde.', b: 'Du bist JA müde.', ar: 'التانية بتبان اتهام' }
    ],
    items: [
      { de: 'Das ist doch nicht fair!', hint: 'نبر على doch، نغمة معترضة' },
      { de: 'Du bist ja müde.', hint: 'ja هادية — ملاحظة' },
      { de: 'Ich bin halt müde.', hint: 'halt قصيرة وسريعة' },
      { de: 'Komm doch mal vorbei!', hint: 'doch دافية، مش أمر' },
      { de: 'Das wird wohl nicht reichen.', hint: 'wohl هادية — توقع' },
      { de: 'Schau mal her.', hint: 'mal سريعة وخفيفة' }
    ]
  }
];
