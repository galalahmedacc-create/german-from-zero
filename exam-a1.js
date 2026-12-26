/* exam-a1 — نموذج امتحان على شكل Goethe */
window.EXAM_A1 = {
 "name": "نموذج A1 — على شكل Goethe",
 "note": "أربع أقسام زي الامتحان الحقيقي: Hören (استماع) · Lesen (قراءة) · Schreiben (كتابة) · Sprechen (كلام). المدة تقريبية على شكل الامتحان الرسمي، والتصحيح آلي للاستماع والقراءة بس.",
 "sections": [
  {
   "skill": "listening",
   "title": "Hören — استماع",
   "minutes": 20,
   "intro": "دوس على زرار الصوت واسمع الجملة، وبعدها اختار الإجابة الصح. زي الامتحان: اسمع مرة واحدة.",
   "items": [
    {
     "q": "القطر لهامبورغ بيمشي الساعة كام؟",
     "audio": "Der Zug nach Hamburg fährt um neun Uhr fünfzehn von Gleis drei.",
     "opts": [
      "٩:٥٠",
      "١٠:١٥",
      "٩:١٥"
     ],
     "a": 2
    },
    {
     "q": "كام تذكرة طلب؟",
     "audio": "Ich möchte zwei Fahrkarten nach Berlin, bitte.",
     "opts": [
      "تذكرة واحدة",
      "تذكرتين",
      "تلات تذاكر"
     ],
     "a": 1
    },
    {
     "q": "الفطار بينتهي الساعة كام؟",
     "audio": "Das Frühstück ist von sieben bis zehn Uhr.",
     "opts": [
      "٧:٠٠",
      "٩:٠٠",
      "١٠:٠٠"
     ],
     "a": 2
    },
    {
     "q": "الشقة في الدور الكام؟",
     "audio": "Meine Wohnung ist im dritten Stock, neben dem Supermarkt.",
     "opts": [
      "الأول",
      "التاني",
      "التالت"
     ],
     "a": 2
    },
    {
     "q": "فيه مواعيد عند الدكتور النهارده؟",
     "audio": "Der Arzt hat heute leider keine Termine mehr.",
     "opts": [
      "أيوه، بعد الضهر",
      "لأ، خلصت المواعيد",
      "أيوه، الصبح"
     ],
     "a": 1
    },
    {
     "q": "بيشتغل فين؟",
     "audio": "Ich heiße Markus Weber und arbeite bei einer Bank.",
     "opts": [
      "مدرسة",
      "بنك",
      "مستشفى"
     ],
     "a": 1
    }
   ]
  },
  {
   "skill": "reading",
   "title": "Lesen — قراءة",
   "minutes": 25,
   "intro": "اقرا النص القصير واختار الإجابة. زي الامتحان: مفيش قاموس.",
   "items": [
    {
     "q": "المتحف بيقفل يوم إيه؟",
     "passage": "Liebe Gäste, das Museum ist am Montag geschlossen.",
     "opts": [
      "الجمعة",
      "الأحد",
      "الاتنين"
     ],
     "a": 2
    },
    {
     "q": "يوم الأحد السوبر ماركت؟",
     "passage": "Supermarkt: Geöffnet von 8 bis 20 Uhr, Sonntag geschlossen.",
     "opts": [
      "مفتوح عادي",
      "مفتوح نص اليوم",
      "مقفول"
     ],
     "a": 2
    },
    {
     "q": "كورس الألماني في قاعة كام؟",
     "passage": "Kurs Deutsch A1 beginnt am 5. September, 18 Uhr, Raum 204.",
     "opts": [
      "٤٠٢",
      "٢٠٤",
      "٢٠"
     ],
     "a": 1
    },
    {
     "q": "ممنوع إيه؟",
     "passage": "Bitte nicht rauchen!",
     "opts": [
      "الأكل",
      "التدخين",
      "الكلام"
     ],
     "a": 1
    },
    {
     "q": "الإيجار الشهري كام؟",
     "passage": "Wohnung: 2 Zimmer, 55 m², 600 Euro pro Monat, ab 1. Oktober frei.",
     "opts": [
      "٥٥ يورو",
      "٢٠٠ يورو",
      "٦٠٠ يورو"
     ],
     "a": 2
    },
    {
     "q": "لازم تعمل إيه عند الدكتور كلاين؟",
     "passage": "Praxis Dr. Klein: Termine nur mit Anmeldung.",
     "opts": [
      "تدخل على طول",
      "تحجز ميعاد الأول",
      "تكلم بعد الضهر بس"
     ],
     "a": 1
    }
   ]
  },
  {
   "skill": "writing",
   "title": "Schreiben — كتابة",
   "minutes": 20,
   "intro": "اكتب في المساحة، وبعدها قارن بالإجابة النموذجية وقيّم نفسك. في الامتحان الحقيقي بتكتب على ورقة.",
   "tasks": [
    {
     "ar": "اكتب رسالة قصيرة لصاحب الشقة: عايز تشوف الشقة، واسأل عن الميعاد المناسب.",
     "de": "Schreiben Sie eine kurze Nachricht an den Vermieter: Sie möchten die Wohnung sehen.",
     "minWords": 20,
     "checks": [
      "بدأت بتحية (Guten Tag / Hallo)",
      "قلت عايز أشوف الشقة (Ich möchte die Wohnung sehen)",
      "سألت عن ميعاد (Wann können wir uns treffen?)",
      "ختمت بتحية (Viele Grüße)"
     ]
    },
    {
     "ar": "اكتب ٣ جمل عن نفسك: اسمك، منين، وبتعمل إيه.",
     "de": "Schreiben Sie drei Sätze über sich: Name, Herkunft, Beruf.",
     "minWords": 15,
     "checks": [
      "Ich heiße…",
      "Ich komme aus…",
      "Ich arbeite / Ich lerne…"
     ]
    }
   ]
  },
  {
   "skill": "speaking",
   "title": "Sprechen — كلام",
   "minutes": 15,
   "intro": "اتكلم بصوت عالي، وبعدها اسمع الإجابة النموذجية وقارن. تقدر تستخدم المايك لو متاح.",
   "prompts": [
    {
     "ar": "عرّف نفسك: اسمك، منين، وبتعمل إيه.",
     "de": "Stellen Sie sich vor.",
     "model": "Ich heiße Galal. Ich komme aus Ägypten. Ich lerne Deutsch und arbeite als Ingenieur.",
     "modelAr": "اسمي جلال. أنا من مصر. بتعلم ألماني وبشتغل مهندس."
    },
    {
     "ar": "اطلب قهوة وحاجة حلوة بأدب.",
     "de": "Bestellen Sie im Café.",
     "model": "Ich möchte einen Kaffee und ein Stück Kuchen, bitte.",
     "modelAr": "عايز قهوة وقطعة كيك لو سمحت."
    },
    {
     "ar": "اسأل حد عن شقته: فين؟ وكام الإيجار؟",
     "de": "Fragen Sie nach der Wohnung.",
     "model": "Wo ist die Wohnung? Wie viel kostet sie pro Monat?",
     "modelAr": "الشقة فين؟ وإيجارها كام في الشهر؟"
    }
   ]
  }
 ]
};
