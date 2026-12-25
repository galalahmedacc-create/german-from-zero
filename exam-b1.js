/* B1 — نموذج امتحان على شكل Goethe */
window.EXAM_B1 = {
  name: 'نموذج B1 — على شكل Goethe',
  note: 'أربعة أقسام: Hören · Lesen · Schreiben · Sprechen. الاستماع والقراءة بيتصححوا آلي بصرامة، والكتابة والكلام بتقيّم نفسك بالإجابة النموذجية.',
  sections: [
    {
      skill: 'listening',
      title: 'Hören — استماع',
      minutes: 35,
      intro: 'دوس على الصوت، اسمع مرة واحدة بس زي الامتحان، وبعدها اختار.',
      items: [
        { q: 'إيه المشكلة اللي بيتكلموا عنها؟', audio: 'Bei uns ist die Heizung ausgefallen. Der Hausmeister sagt, die Anlage muss komplett erneuert werden.', opts: ['التدفئة بايظة ومحتاجة تجديد', 'المية مقطوعة', 'الكهربا فيها مشكلة'], a: 0 },
        { q: 'هو بيشتغل إيه؟', audio: 'Ich arbeite seit drei Jahren in einem Lager. Ich kontrolliere die Lieferungen und schreibe Berichte.', opts: ['في مخزن، بيراجع الشحنات ويكتب تقارير', 'سواق', 'في مطعم'], a: 0 },
        { q: 'الميعاد اتغير لإمتى؟', audio: 'Der Termin am Dienstag fällt aus. Wir treffen uns stattdessen am Freitag um zehn Uhr im Besprechungsraum zwei.', opts: ['الجمعة الساعة ١٠ في قاعة ٢', 'التلات الساعة ١٠', 'الجمعة الساعة ٢'], a: 0 },
        { q: 'ليه الكورس مناسبله؟', audio: 'Der Kurs ist abends, zweimal pro Woche. Das passt gut, weil ich tagsüber arbeite.', opts: ['لأنه بالليل وبعد الشغل', 'لأنه مجاني', 'لأنه أونلاين بس'], a: 0 },
        { q: 'هو محتاج إيه عشان يقدم؟', audio: 'Für die Bewerbung brauchen wir Ihren Lebenslauf, Ihre Zeugnisse und ein kurzes Anschreiben.', opts: ['CV والشهادات وخطاب قصير', 'صورة شخصية بس', 'شهادة صحية'], a: 0 },
        { q: 'الشقة فيها إيه مشكلة؟', audio: 'Die Wohnung ist schön, aber sie liegt an einer Hauptstraße. Nachts ist es ziemlich laut.', opts: ['على شارع رئيسي وصوتها عالي بالليل', 'صغيرة أوي', 'مفيش فيها مطبخ'], a: 0 }
      ]
    },
    {
      skill: 'reading',
      title: 'Lesen — قراءة',
      minutes: 45,
      intro: 'نصوص من الشغل والحياة اليومية. اقرا بسرعة ودوّر على المطلوب بس.',
      items: [
        { q: 'إيه المطلوب من الموظفين؟', passage: 'Liebe Kolleginnen und Kollegen, ab Montag gilt eine neue Regel: Bitte tragen Sie im Lager Sicherheitsschuhe. Wer keine hat, kann sie beim Hausmeister abholen.', opts: ['يلبسوا أحذية أمان في المخزن', 'يوصلوا بدري', 'يشتغلوا أونلاين'], a: 0 },
        { q: 'ليه بيعتذر؟', passage: 'Sehr geehrte Frau Klein, leider muss ich unser Treffen am Mittwoch absagen. Ich bin kurzfristig auf Dienstreise. Könnten wir es auf nächste Woche verschieben?', opts: ['لأنه مسافر شغل فجأة', 'لأنه عيان', 'لأنه مش فاهم الموضوع'], a: 0 },
        { q: 'الإعلان بيطلب إيه؟', passage: 'Wir suchen eine Mitarbeiterin für den Empfang. Sie sollten Deutsch und Englisch sprechen und freundlich mit Kunden umgehen. Arbeitszeit: 30 Stunden pro Woche.', opts: ['ألماني وإنجليزي وتعامل مع العملاء، ٣٠ ساعة أسبوعيًا', 'شهادة جامعية، دوام كامل', 'خبرة ٥ سنين'], a: 0 },
        { q: 'الشقة متاحة من امتى وكام؟', passage: 'Helle 3-Zimmer-Wohnung mit Balkon, 78 m², ab 1. Dezember frei. Miete 890 Euro warm plus Kaution (zwei Monatsmieten).', opts: ['من أول ديسمبر، ٨٩٠ يورو شامل + تأمين شهرين', 'من أول نوفمبر، ٧٨٠ يورو', 'من بكرة، بدون تأمين'], a: 0 },
        { q: 'إيه اللي بيتغير في القطر؟', passage: 'Wegen Bauarbeiten fährt die S-Bahn am Wochenende nur bis Ostbahnhof. Bitte nutzen Sie die Buslinie 145 oder die U-Bahn.', opts: ['القطر بيقف عند أوستبانهوف ويستخدم أتوبيس ١٤٥ أو المترو', 'القطر ملغي خالص', 'القطر بيشتغل عادي'], a: 0 },
        { q: 'هو مبسوط من الشغل الجديد؟', passage: 'Die Arbeit macht mir Spaß, aber die Kollegen sprechen sehr schnell. Manchmal verstehe ich in Besprechungen nur die Hälfte. Ich habe deshalb einen Sprachkurs angefangen.', opts: ['مبسوط بس الألماني السريع صعب عليه فبدأ كورس', 'مش مبسوط وعايز يمشي', 'مبسوط وكل حاجة سهلة'], a: 0 }
      ]
    },
    {
      skill: 'writing',
      title: 'Schreiben — كتابة',
      minutes: 40,
      intro: 'اكتب في المساحة، وبعدها قيّم نفسك بالمعايير. في الامتحان بتكتب على ورقة.',
      tasks: [
        {
          ar: 'اكتب إيميل لصاحب الشقة: التدفئة بايظة من يومين، اطلب فني، واقترح ميعاد.',
          de: 'Schreiben Sie eine E-Mail an Ihren Vermieter: Die Heizung ist seit zwei Tagen kaputt. Bitten Sie um einen Handwerker und schlagen Sie einen Termin vor.',
          minWords: 60,
          checks: ['تحية رسمية (Sehr geehrter Herr …)', 'المشكلة واضحة ومتى بدأت (seit zwei Tagen)', 'طلب مؤدب (Könnten Sie bitte …)', 'اقتراح ميعاد (Wäre es möglich, dass …)', 'ختام رسمي (Mit freundlichen Grüßen)']
        },
        {
          ar: 'اكتب إيميل لشركة: بتقدم على وظيفة، اذكر خبرتك وليه إنت مناسب.',
          de: 'Schreiben Sie eine kurze Bewerbung: Nennen Sie Ihre Erfahrung und warum Sie geeignet sind.',
          minWords: 60,
          checks: ['تحية رسمية', 'الوظيفة مذكورة بالاسم', 'خبرة محددة (seit … Jahren / ich habe … gemacht)', 'سبب واضح للاختيار (weil / deshalb)', 'ختام رسمي']
        }
      ]
    },
    {
      skill: 'speaking',
      title: 'Sprechen — كلام',
      minutes: 15,
      intro: 'اتكلم بصوت عالي، وبعدها اسمع النموذج وقارن. سجّل نفسك لو المايك شغال.',
      prompts: [
        { ar: 'قدّم نفسك: اسمك، منين، شغلك، وليه بتتعلم ألماني. (دقيقة ونص)', de: 'Stellen Sie sich vor.', model: 'Ich heiße Galal Ahmed und komme aus Kairo. Ich lebe seit zwei Jahren in Deutschland und arbeite in einem Lager. Ich lerne Deutsch, weil ich hier langfristig arbeiten möchte und weil ich mit meinen Kollegen besser sprechen will.', modelAr: 'اسمي جلال أحمد ومن القاهرة. عايش في ألمانيا من سنتين وبشتغل في مخزن. بتعلم ألماني عشان عايز أشتغل هنا على المدى الطويل وعشان أقدر أتكلم مع زمايلي أحسن.' },
        { ar: 'اتفق مع صاحبك على ميعاد للعشاء: اقترح يوم ووقت، واسأله لو يناسبه، واقترح بديل.', de: 'Verabreden Sie sich mit einem Freund zum Abendessen.', model: 'Wollen wir am Samstag um acht Uhr essen gehen? Passt dir das? Wenn nicht, könnten wir auch am Sonntag um sieben. Ich würde mich freuen.', modelAr: 'تحب نروح نتعشى السبت الساعة تمانية؟ يناسبك؟ لو لأ، نقدر الأحد الساعة سبعة. هكون مبسوط.' },
        { ar: 'قول رأيك: هل الأفضل تسكن في وسط المدينة ولا برة؟ واذكر سببين.', de: 'Was ist besser: in der Stadt oder außerhalb wohnen?', model: 'Meiner Meinung nach ist es besser, außerhalb zu wohnen. Einerseits ist die Miete niedriger, andererseits ist es ruhiger. Allerdings braucht man länger zur Arbeit. Deshalb hängt es davon ab, wo man arbeitet.', modelAr: 'في رأيي الأفضل تسكن برة. من ناحية الإيجار أرخص، ومن ناحية تانية أهدى. بس بتاخد وقت أطول للشغل. عشان كده بيعتمد على مكان شغلك.' }
      ]
    }
  ]
};
