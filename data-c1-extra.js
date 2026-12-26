/* C1 — حوارات وتدريب نطق */
window.DIALOGUES_C1 = [
  {
    id: 'D-C1.1',
    level: 'C1',
    title: 'تقييم أداء: كلام صريح من غير جرح',
    scene: 'مراجعة سنوية. مديرك عنده ملاحظات، وإنت عندك مطالب. المطلوب: تعترف بالنقد وتدافع عن موقفك بلغة مهنية.',
    lines: [
      { who: 'A', name: 'المدير', de: 'Ich habe den Eindruck, dass die Abstimmung im Team zuletzt schwieriger geworden ist.', ar: 'عندي انطباع إن التنسيق في الفريق بقى أصعب في الفترة الأخيرة.' },
      { who: 'B', name: 'إنت', de: 'Das sehe ich teilweise auch so. Allerdings lag das vor allem an den zwei neuen Projekten.', ar: 'أنا شايف ده جزئيًا برضه. بس السبب الأساسي كان المشروعين الجداد.' },
      { who: 'A', name: 'المدير', de: 'Dem ist entgegenzuhalten, dass die Termine trotzdem gehalten wurden.', ar: 'وده يرد عليه إن المواعيد رغم كده اتظبطت.' },
      { who: 'B', name: 'إنت', de: 'Das stimmt. Was mir wichtig ist, ist eine klarere Aufgabenverteilung.', ar: 'ده صح. اللي يهمني هو توزيع أوضح للمهام.' },
      { who: 'A', name: 'المدير', de: 'Einverstanden. Sofern wir das schriftlich festhalten, wäre das umsetzbar.', ar: 'موافق. بشرط نكتبه، ده قابل للتنفيذ.' },
      { who: 'B', name: 'إنت', de: 'Gut. Und hinsichtlich der Gehaltsanpassung würde ich gern eine Perspektive hören.', ar: 'كويس. وبخصوص تعديل المرتب، كنت عايز أعرف فيه أفق ولا لأ.' },
      { who: 'A', name: 'المدير', de: 'Das dürfte im zweiten Quartal möglich sein, vorausgesetzt, die Zahlen bleiben stabil.', ar: 'ده غالبًا ممكن في الربع التاني، بشرط إن الأرقام تفضل مستقرة.' },
      { who: 'B', name: 'إنت', de: 'Damit kann ich arbeiten. Ich schicke Ihnen bis Freitag eine Zusammenfassung.', ar: 'ده أقدر أشتغل عليه. هبعتلك ملخص قبل الجمعة.' },
      { who: 'A', name: 'المدير', de: 'Gern. Und danke, dass Sie so offen gesprochen haben.', ar: 'العفو. وشكرًا إنك اتكلمت بصراحة كده.' }
    ],
    q: {
      q: 'إيه الشرط اللي حطه المدير على زيادة المرتب؟',
      opts: ['إن الأرقام تفضل مستقرة، وغالبًا في الربع التاني', 'إنه يشتغل ساعات أطول', 'إن الفريق كله يوافق', 'إنه يقدم استقالة ويرجع تاني'],
      a: 0,
      why: 'قال «im zweiten Quartal … vorausgesetzt, die Zahlen bleiben stabil» — الربع التاني بشرط استقرار الأرقام.'
    }
  },
  {
    id: 'D-C1.2',
    level: 'C1',
    title: 'مناقشة تقرير: أرقام مش مقنعة',
    scene: 'اجتماع لمراجعة دراسة داخلية. النتائج مش واضحة، ولازم تناقش المنهجية بلغة أكاديمية من غير ما تهاجم اللي عملها.',
    lines: [
      { who: 'A', name: 'الباحث', de: 'Die Auswertung zeigt einen klaren Zusammenhang zwischen Aufwand und Ergebnis.', ar: 'التحليل بيوضح علاقة واضحة بين المجهود والنتيجة.' },
      { who: 'B', name: 'إنت', de: 'Hinsichtlich der Stichprobe habe ich eine Frage: Wie groß war sie?', ar: 'بخصوص العينة عندي سؤال: كانت قد إيه؟' },
      { who: 'A', name: 'الباحث', de: 'Achtzig Personen, alle aus einem Standort.', ar: 'تمانين شخص، كلهم من موقع واحد.' },
      { who: 'B', name: 'إنت', de: 'Angesichts dieser Größe dürften die Ergebnisse nur eingeschränkt übertragbar sein.', ar: 'على ضوء الحجم ده، النتايج غالبًا مش قابلة للتعميم إلا بحدود.' },
      { who: 'A', name: 'الباحث', de: 'Das ist ein berechtigter Einwand. Allerdings handelt es sich um eine erste Erhebung.', ar: 'ده اعتراض في محله. بس دي أول عملية جمع بيانات.' },
      { who: 'B', name: 'إنت', de: 'Verstehe. Es wäre hilfreich, wenn die Einschränkung im Bericht genannt würde.', ar: 'فهمت. هيبقى مفيد لو القيد ده اتذكر في التقرير.' },
      { who: 'A', name: 'الباحث', de: 'Das lässt sich ergänzen. Sofern die Leitung zustimmt, machen wir eine zweite Erhebung.', ar: 'ده ينفع يتضاف. بشرط موافقة الإدارة، نعمل عملية تانية.' },
      { who: 'B', name: 'إنت', de: 'Gut. Zusammenfassend würde ich sagen: solide Basis, aber noch kein Beweis.', ar: 'كويس. في الختام أقول: أساس محترم، بس لسه مش دليل.' }
    ],
    q: {
      q: 'إيه الاعتراض الأساسي على الدراسة؟',
      opts: ['العينة صغيرة وكلها من موقع واحد فمش قابلة للتعميم', 'الأرقام قديمة', 'الباحث مش مؤهل', 'الدراسة غالية'],
      a: 0,
      why: 'تمانين شخص من موقع واحد، والاعتراض إن النتايج مش قابلة للتعميم إلا بحدود.'
    }
  },
  {
    id: 'D-C1.3',
    level: 'C1',
    title: 'عقد إيجار تجاري: تفاوض على البنود',
    scene: 'بتأجر مكان لمشروع صغير. العقار مكتوب فيه بنود صارمة. المطلوب: تعديل بندين، بلغة رسمية وواضحة.',
    lines: [
      { who: 'A', name: 'المالك', de: 'Der Vertrag läuft fünf Jahre, eine vorzeitige Kündigung ist ausgeschlossen.', ar: 'العقد خمس سنين، والإنهاء المبكر مستبعد.' },
      { who: 'B', name: 'إنت', de: 'Fünf Jahre sind angesichts der aktuellen Lage schwierig. Wäre eine Laufzeit von drei Jahren denkbar?', ar: 'خمس سنين صعبة على ضوء الوضع الحالي. ينفع مدة تلات سنين؟' },
      { who: 'A', name: 'المالك', de: 'Sofern die Miete entsprechend steigt, könnte ich darüber sprechen.', ar: 'بشرط إن الإيجار يزيد بشكل مناسب، أقدر أتكلم في ده.' },
      { who: 'B', name: 'إنت', de: 'Das ist nachvollziehbar. Allerdings müsste dann eine Option auf Verlängerung enthalten sein.', ar: 'ده مفهوم. بس يبقى لازم يكون فيه خيار تمديد.' },
      { who: 'A', name: 'المالك', de: 'Einverstanden, es sei denn, ich benötige die Räume selbst.', ar: 'موافق، إلا لو احتجت المكان بنفسي.' },
      { who: 'B', name: 'إنت', de: 'Das wäre dann mit einer Frist von sechs Monaten mitzuteilen, oder?', ar: 'يبقى لازم أعرف قبلها بست شهور، صح؟' },
      { who: 'A', name: 'المالك', de: 'Richtig. Und die Nebenkosten werden jährlich abgerechnet.', ar: 'صح. والمصاريف الإضافية بتتحسب سنويًا.' },
      { who: 'B', name: 'إنت', de: 'In Ordnung. Ich würde den Vertrag gern vor der Unterschrift prüfen lassen.', ar: 'تمام. كنت عايز أراجع العقد قبل التوقيع.' },
      { who: 'A', name: 'المالك', de: 'Kein Problem. Senden Sie mir die Anmerkungen bis Ende der Woche.', ar: 'مفيش مشكلة. ابعتلي الملاحظات قبل آخر الأسبوع.' }
    ],
    q: {
      q: 'إيه الاستثناء اللي حطه المالك على التمديد؟',
      opts: ['إنه ممكن يحتاج المكان لنفسه، بشرط إبلاغ ست شهور قبلها', 'إن الإيجار يتضاعف', 'إن المستأجر يدفع تأمين إضافي', 'إن العقد يبقى خمس سنين'],
      a: 0,
      why: 'قال «es sei denn, ich benötige die Räume selbst»، وبعدها اتفقوا على إبلاغ قبل ست شهور.'
    }
  }
];

window.PRON_C1 = [
  {
    id: 'P-C1.1',
    level: 'C1',
    title: 'الكلمات الطويلة: فين النبر في المركبات',
    focus: 'المركب بياخد نبر الجزء الأول، والبادئة المنفصلة نبرها عليها',
    explain: 'الكلمات الطويلة مش صعبة لو عرفت فين النبر: المركب بياخد النبر على <b>الجزء الأول</b> (<b>VERsicherung</b>، <b>VERtrauen</b>، <b>VERhandlung</b>)، والأفعال اللي بتبدأ بـ<b>ver-/be-/er-</b> النبر على الجذر (<b>verSIchern</b>، <b>beSTÄtigen</b>، <b>erKLÄren</b>). ولاحظ الفرق: <b>überSETzen</b> (ينقل/يترجم) و<b>Übersetzen</b> (معدية العبّارة) — نفس الحروف ونبرين مختلفين ومعنيين مختلفين.',
    pairs: [
      { a: 'übersetzen', b: 'Übersetzen', ar: 'يترجم · العبّارة' },
      { a: 'VERsicherung', b: 'verSIcherung', ar: 'الصح الأول: النبر على Ver' }
    ],
    items: [
      { de: 'Die Versicherung deckt den Schaden.', hint: 'دي فيرشيرونغ — النبر على Ver' },
      { de: 'Wir müssen das bestätigen.', hint: 'فير موسن داس بشتيتيغن — النبر على STÄ' },
      { de: 'Er kann das erklären.', hint: 'إر كان داس إركليغن — النبر على KLÄ' },
      { de: 'Die Verhandlung war erfolgreich.', hint: 'دي فيرهاندلونغ — النبر على VER' },
      { de: 'Sie übersetzt den Vertrag.', hint: 'زي إبَرزتست — النبر على SET (يترجم)' },
      { de: 'Die Übersetzung ist gut.', hint: 'دي إبَرزتسونغ — النبر على Ü' }
    ]
  },
  {
    id: 'P-C1.2',
    level: 'C1',
    title: 'الجمل الطويلة: الوقفات والإيقاع',
    focus: 'الجملة الطويلة بتتقسم بوقفات، والـdass/weil بياخدوا نغمة هابطة',
    explain: 'في الجمل الطويلة، الألماني بيوقف قبل الجملة الثانوية وبعدها، والنغمة بتهدى في الآخر. الجملة الثانوية بـ<b>dass/weil/obwohl</b> بتاخد نغمة هابطة في آخرها، لكن الجملة الرئيسية اللي بعدها بترجع تطلع. لو نطقت الجملة الطويلة على نفس النغمة من الأول للآخر، السامع بيفقد الخيط — مش لأن الكلمات غلط، لأن الإيقاع مش بيدلّه.',
    pairs: [
      { a: 'Ich glaube | dass er kommt.', b: 'Ich glaube dass er kommt.', ar: 'الوقفة قبل dass بتخلي الجملة مفهومة' },
      { a: '… ist wichtig ↗ , weil … ↘', b: '… ist wichtig, weil … ↗', ar: 'الثانوية بتنتهي بنغمة هابطة' }
    ],
    items: [
      { de: 'Ich habe den Eindruck, dass wir mehr Zeit brauchen.', hint: 'وقفة بعد Eindruck' },
      { de: 'Obwohl die Zahlen gut sind, bleiben Risiken.', hint: 'وقفة بعد sind، نغمة هابطة في الشطر الأول' },
      { de: 'Es ist wichtig, dass die Frist eingehalten wird.', hint: 'وقفة بعد wichtig' },
      { de: 'Wir liefern am Montag, es sei denn, es gibt Probleme.', hint: 'وقفة قبل es sei denn وبعدها' },
      { de: 'Angesichts der Kosten empfehlen wir eine kleinere Lösung.', hint: 'وقفة بعد Kosten' },
      { de: 'Zusammenfassend lässt sich sagen, dass beide Seiten Punkte haben.', hint: 'وقفة بعد sagen' }
    ]
  }
];
