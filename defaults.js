/* ==========================================================================
   The content as it was before the dashboard. The page loads this only when
   /api/content.js fails (see index.html), so nobody downloads it twice.
   Edit content at admin.mecha30.com, not here.
   ========================================================================== */

// Quizzes and midterms, with what each one covers
MASTER_QUIZZES.push(...[
  {
    id: "gen-quiz-2",
    code: "GEN G119",
    title: "Quiz 2 — Marketing (Chapter 2)",
    type: "Quiz (5 Mins)",
    instructor: "Dr. Tamer El-Hariry",
    dateDisplay: "Sunday, October 25, 2026 (الأحد 25 أكتوبر 2026 — 8:00 ص)",
    countdownBadge: "الأحد 25 أكتوبر",
    date: "2026-10-25",
    start: "2026-10-25T08:00:00",
    deadline: "2026-10-25T08:05:00",
    dueDate: "2026-10-25T08:00:00",
    room: "مدرج 3103-414",
    accent: "#06b6d4",
    accentName: "cyan",
    submissionUrl: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0",
    instructions: [
      "الأحد 25 أكتوبر 8:00 ص (مدرج 3103-414) • مدة الكويز 5 دقائق فقط (نفس نظام كويز 1).",
      "المحتوى المقرر: المحاضرة الثانية (Chapter 2: Marketing Strategy) كاملة.",
      "الامتحان 20 سؤال سريع (MCQ + صح وغلط) يحتاج سرعة فائقة في الحل والتظليل.",
      "تم توفير بنك الأسئلة بالكامل (125 سؤال) مع محاكي تفاعلي ذكي للتدريب على سرعة الحل قبل المحاضرة."
    ],
    lectures: [
      { id: "gen-lec-2", title: "سلايدات المحاضرة الثانية (Chapter 2: Marketing Strategy)", slides: "https://drive.google.com/file/d/1r3PrYQiXtpfFhpJbFhv0a0pK9qf2g045/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "gen-tb-2", title: "بنك أسئلة الشابتر الثاني (Test Bank CH 2 - 125 Questions)", pdf: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk" },
      { id: "gen-sum-2", title: "ملخص الشابتر الثاني الشامل (Marketing Summary CH 2)", pdf: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk" }
    ],
    practice: [
      { id: "gen-sim-2", title: "المحاكي التفاعلي الذكي لكويز 2 (Quiz 2 Arena Simulator)", url: "javascript:openMarketingQuiz2Modal()" }
    ],
    formula: [
      { id: "gen-form-1", title: "BCG Growth-Share Matrix & Strategic Business Units (SBUs)" },
      { id: "gen-form-2", title: "Product/Market Expansion Grid (Ansoff Matrix) & 4Ps Mix" }
    ]
  },
  {
    id: "mdp-quiz-1",
    code: "MDP G121",
    title: "Quiz 1 — Crystal Structure (5 درجات)",
    type: "Quiz (5 Marks)",
    instructor: "Dr. Ehab & Dr. Mamdouh",
    dateDisplay: "Tuesday, October 20, 2026 (الثلاثاء 20 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-20",
    start: "2026-10-20T08:00:00",
    deadline: "2026-10-20T10:00:00",
    dueDate: "2026-10-20T08:00:00",
    room: "مدرج 7104",
    content: "Crystal Structure — 5 درجات (5 Marks)",
    accent: "#f59e0b",
    accentName: "amber",
    instructions: [
      "المكان والموعد: مدرج 7104 — الثلاثاء 20 أكتوبر 2026.",
      "الدرجة: 5 درجات (5 Marks).",
      "🎯 مفيش أسئلة نظري إن شاء الله — الأسئلة مسائل وتطبيقات شبه اللي اتحلت في السكشن بالظبط.",
      "⚠️ الشيت فيه حاجات مش بتيجي في الامتحان، فالمذاكرة الأساسية تكون من سلايدات السكشن مع حل الأسئلة اللي فيها + كويز وأسينمنت السنة اللي فاتت.",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. مذاكرة سلايدات السكشن وحل الأسئلة والمسائل اللي جواها (Tutorial Slides).",
      "2. حل كويز السنة اللي فاتت 2025/2026 (محلول ديجيتال وخط إيد).",
      "3. للتدريب الإضافي: حل أسينمنت السنة اللي فاتت 2025/2026 (شبه أسئلتنا جداً)."
    ],
    sheets: [
      { id: "mdp-tut-slides", title: "1. Tutorial Slides (سلايدات السكشن - أساسي)", pdf: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { id: "mdp-past-quiz", title: "2. كويز السنة اللي فاتت 2025/2026 + الحلول", pdf: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { id: "mdp-past-assign", title: "3. أسينمنت السنة اللي فاتت 2025/2026 + الحلول", pdf: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" }
    ],
    submissionUrl: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr"
  },
  {
    id: "epe-quiz-1",
    code: "EPE G113",
    title: "Quiz 1 — Circuit Analysis Methods (Nodal, Mesh, Thevenin...)",
    type: "Quiz (30 Mins)",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Tuesday, October 27, 2026 (الثلاثاء 27 أكتوبر 2026 — 10:00 ص)",
    countdownBadge: "الثلاثاء 27 أكتوبر",
    date: "2026-10-27",
    start: "2026-10-27T10:00:00",
    deadline: "2026-10-27T10:30:00",
    dueDate: "2026-10-27T10:00:00",
    room: "مدرج 7104-360",
    content: "Circuit Analysis (Nodal, Mesh, Superposition, Thevenin, Source Transformation)",
    duration: "⏱️ نصف ساعة (30 دقيقة)",
    marks: "Quiz 1",
    accent: "#fb923c",
    accentName: "orange",
    submissionUrl: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
    solutionUrl: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    instructions: [
      "الموعد والمكان: الثلاثاء القادم 27 أكتوبر 2026 — في ميعاد المحاضرة (10:00 ص - مدرج 7104-360).",
      "مدة الكويز: ⏱️ نصف ساعة (30 دقيقة).",
      "شكل ومحتوى الامتحان: سؤال واحد عبارة عن دائرة كهربية (Circuit) يطلب حلها بأكثر من طريقة: (Nodal, Mesh, Superposition, Thevenin, Source Transformation...).",
      "المقرر داخل حتى شيت الطرق (شيت 3 بترتيب الدرايف / شيت 4 بترتيب المعيد).",
      "⚠️ تنبيه هام جداً: المصادر المعتمدة (Dependent Sources) ملغية في أسئلة Thevenin و Superposition!",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. 🔥 الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh): أهم حاجة تتحل وتتذاكر كل فكرة وتفصيلة فيها.",
      "2. ✨ ملخص أهم التركات والأفكار للشيت الأخير.",
      "3. 📚 أسئلة المرجع: ركز على الأسئلة من 6 لـ 9 (الحل النموذجي مرفوع على الدرايف).",
      "4. 📝 كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)."
    ],
    sheets: [
      {
        id: "epe-sheet-methods",
        title: "🔥 1. الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh)",
        pdf: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
        sol: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii"
      },
      {
        id: "epe-sheet-ref",
        title: "📚 3. أسئلة المرجع (ركز على الأسئلة من 6 لـ 9)",
        pdf: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
        sol: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_"
      }
    ],
    lectures: [
      {
        id: "epe-summary-tricks",
        title: "✨ 2. ملخص أهم التركات والأفكار للشيت الأخير",
        slides: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk"
      }
    ],
    practice: [
      {
        id: "epe-past-exams",
        title: "📝 4. كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)",
        url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_"
      }
    ],
    formula: [
      {
        id: "epe-form-1",
        title: "قواعد Nodal & Mesh Analysis و Supernode / Supermesh",
        url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk"
      },
      {
        id: "epe-form-2",
        title: "Thevenin, Norton & Superposition (بدون Dependent Sources)",
        url: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii"
      }
    ],
    officialLinks: [
      {
        title: "🔥 1. الشيت الأهم (شيت 3 درايف / 4 معيد — Nodal & Mesh)",
        url: "https://drive.google.com/drive/folders/1pj7mKzRcy2QrC__ZFXAxjSmxQHK51Iii",
        icon: "🔥"
      },
      {
        title: "✨ 2. ملخص أهم التركات والأفكار للشيت الأخير",
        url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk",
        icon: "✨"
      },
      {
        title: "📚 3. أسئلة المرجع (ركز على الأسئلة من 6 لـ 9)",
        url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
        icon: "📚"
      },
      {
        title: "📝 4. كويزات وميدات سابقة من قسم كهرباء (نفس المحتوى)",
        url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_",
        icon: "📝"
      }
    ]
  },
  {
    id: "emc-quiz-1",
    code: "EMC G101",
    title: "Quiz 1 — MOI & Plane Kinematics of Rigid Bodies",
    type: "Quiz",
    instructor: "Dr. Samir Hedeyma",
    dateDisplay: "Wednesday, October 28, 2026 (الأربعاء 28 أكتوبر 2026 — ميعاد المحاضرة 2:00 م)",
    countdownBadge: "28 أكتوبر 2026",
    date: "2026-10-28",
    start: "2026-10-28T14:00:00",
    deadline: "2026-10-28T15:50:00",
    dueDate: "2026-10-28T14:00:00",
    room: "مدرج 7104-360",
    content: "Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies)",
    accent: "#8b5cf6",
    accentName: "purple",
    submissionUrl: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT",
    instructions: [
      "الموعد والمكان: الأربعاء 28 أكتوبر 2026 — مدرج 7104-360 (ميعاد المحاضرة 2:00 م).",
      "المحتوى المقرر: Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies) كامل.",
      "خطة المذاكرة الموصى بها بالترتيب:",
      "1. سلايدات Chapter 1 (MOI) و Chapter 2 (Kinematics) كاملة.",
      "2. حل شيت 1 (CG & MOI) وشيت 2 (Kinematics) ومراجعة الحل النموذجي.",
      "3. فيديوهات المعيدين: Velocity & Acceleration Relation، Rolling، و IC."
    ],
    lectures: [
      { id: "emc-q1-lec-1", title: "Ch1: CG & MOI + Ch2: Velocity Relation (Slides)", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view?usp=drivesdk" },
      { id: "emc-q1-lec-2", title: "Ch2: Kinematics of Rigid Bodies — VR, AR, Rolling & IC (Slides)", slides: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "emc-q1-sht-1", title: "Sheet 1 — CG & MOI (فولدر الشيت والحلول)", pdf: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg" },
      { id: "emc-q1-sht-2", title: "Sheet 2 — Kinematics of Rigid Bodies", pdf: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk", sol: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk" }
    ],
    practice: [
      { id: "emc-q1-vid-1", title: "م. أحمد فوزي — ملخص Chapter 2 كامل + حل الشيت", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { id: "emc-q1-vid-2", title: "م. إنجي — شرح Velocity Relation", url: "https://youtu.be/i-sy90j-dp0?si=0x6Gq3x90j46zYw5" },
      { id: "emc-q1-vid-3", title: "م. إنجي — شرح Acceleration Relation", url: "https://youtu.be/VqL2COYs3yc?si=hZ5VoeohJOYNhmgj" },
      { id: "emc-q1-vid-4", title: "مسائل محلولة على الـ AR من الشيت", url: "https://youtu.be/8vMHDoNCpLk?si=cR-bYSb4cF9vf7kv" },
      { id: "emc-q1-vid-5", title: "م. إنجي — شرح الـ Rolling", url: "https://youtu.be/7XZuHoI1fmg?si=if-1aQxsVYGTmCX5" },
      { id: "emc-q1-vid-6", title: "حل مسائل على الـ Rolling", url: "https://youtu.be/6LOrpFrexE0?si=-_MRSFBx3G67O0Qu" },
      { id: "emc-q1-vid-7", title: "م. إنجي — شرح Instantaneous Center (IC)", url: "https://youtu.be/PJJ5JOMR8yY?si=VGRgmuaUWuvBKlvQ" }
    ]
  },
  {
    id: "the-1",
    code: "EMC G101",
    title: "Take-Home Exam 1 — Model (P200)",
    type: "Take-Home Exam",
    instructor: "Dr. Samir Hedeyma",
    dateDisplay: "الجمعة 9 أكتوبر 2026 (7:00 م)",
    countdownBadge: "3d 22h 50m",
    start: "2026-09-25T19:00:00",
    deadline: "2026-10-09T19:00:00",
    accent: "#8b5cf6",
    accentName: "purple",
    submissionUrl: "https://sites.google.com/eng.cu.edu.eg/planedynamics100",
    instructions: [
      "أسئلة امتحان Model P200 المعتمد.",
      "اختار (No / None) لو الناتج طلع فرق أكتر من 1.5%.",
      "الإجابة الغلط عليها خصم -25% من الدرجة.",
      "التسليم في أول 12 ساعة بياخد بونص +10% إضافي.",
      "الموقع الرسمي للتسليم: sites.google.com/eng.cu.edu.eg/planedynamics100"
    ],
    lectures: [
      { id: "emc-lec-1", title: "Lecture 1 - Intro + Ch1: CG & MOI", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view" },
      { id: "emc-lec-2", title: "Lecture 2 - Curvilinear Motion & Velocity Relations", slides: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view" }
    ],
    sheets: [
      { id: "emc-sht-1", title: "Take-Home Exam 1 (P200) Question Paper", pdf: "https://drive.google.com/file/d/1G7wTSWQLSn8PGk4c76svzkVSXQMhf2Mk", sol: "" },
      { id: "emc-sht-2", title: "Sheet 1 - Intro + Ch1: CG & MOI", pdf: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg", sol: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg" }
    ],
    practice: [
      { id: "emc-vid-1", title: "Video 1 - Velocity Analysis (Eng. Ingy)", url: "https://youtu.be/i-sy90j-dp0" },
      { id: "emc-vid-2", title: "Video 2 - Sheet Problems (Eng. Ahmed Fawzy)", url: "https://youtu.be/mrLEzczCxpc" }
    ],
    formula: [
      { id: "emc-form-1", title: "قوانين الحركة في خط مستقيم والمنحنيات" },
      { id: "emc-form-2", title: "قواعد مركز الدوران اللحظي للسرعة (IC)" }
    ]
  },
  {
    id: "mth-assign-1",
    code: "MTH G102",
    title: "Assignment 2 — Linear Algebra (Vector Spaces & Subspaces)",
    type: "Assignment",
    instructor: "Dr. Lucy & Dr. Sara",
    dateDisplay: "متابعة في المحاضرة بالاسم (عليه بونص مع د. لوسي)",
    countdownBadge: "Active Bonus 🎯",
    start: "2026-10-20T08:00:00",
    deadline: "2026-11-10T11:00:00",
    deadlinesByGroup: {
      "ME1-01": "2026-11-10T09:00:00",
      "ME1-02": "2026-11-10T10:00:00",
      "ME1-03": "2026-11-10T13:00:00",
      "ME1-04": "2026-11-10T11:00:00"
    },
    accent: "#38bdf8",
    accentName: "cyan",
    submissionUrl: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    instructions: [
      "📝 الأسئلة اللي علينا في Assignment 2 في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24.",
      "⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش فسيبوها دلوقتي.",
      "🚨 ملحوظة مهمة جداً: د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة! فضروري الناس تحل والإجابات هتنزل قريباً إن شاء الله ❤️",
      "📌 بالنسبة لـ Sheet 1 (Revision): هتلاقوا مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم، ود. سارة هتخلي درجات أعمال السنة على كويزين.",
      "📋 د. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد، والـ boards بتاعت السكشن بتنزل كل أسبوع على الدرايف."
    ],
    lectures: [
      { id: "mth-la-lec2", title: "Lecture 2 PDF — Vector Spaces & Subspaces (Dr. Lucy)", slides: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" }
    ],
    sheets: [
      { id: "mth-la-asgn2", title: "Assignment 2 (المطلوب: من 1 لـ 11، سؤال 16(ii)، من 19 لـ 24)", pdf: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" }
    ],
    practice: [
      { id: "mth-notes-essam", title: "Notes Dr. Ahmed Essam (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { id: "mth-notes-nabila", title: "Notes Dr. Nabila (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" }
    ],
    formula: [
      { id: "mth-form-req", title: "الأسئلة اللي علينا: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 (وأي سؤال عن Basis أو Dimension أو Span لسه مخدناهوش)" },
      { id: "mth-form-lucy", title: "د. لوسي ممكن تنادي أسماء عشوائي في آخر المحاضرة تشوف حل الـ assignment وتدي بونص ❤️" }
    ]
  },
  {
    id: "epe-assign-2",
    code: "EPE G113",
    title: "Assignment 2 — Chapter 2 Problems (21 مسائل)",
    type: "Assignment",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Thursday, October 22, 2026 (12:30 PM — قاعة 14301)",
    countdownBadge: "منتهي / Expired",
    start: "2026-10-22T12:30:00",
    deadline: "2026-10-22T15:30:00",
    dueDate: "2026-10-22T12:30:00",
    room: "14301 (Faculty Hall)",
    accent: "#fb923c",
    accentName: "orange",
    submissionUrl: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk",
    instructions: [
      "📍 موعد ومكان التسليم: الخميس 22 أكتوبر 2026 في السكشن (قاعة 14301 - فترة 12:30 أو فترة 2:00) على ورق A4 (الاسم، الكود، السكشن، القسم).",
      "أرقام المسائل المطلوبة من Chapter 2 (إجمالي 21 مسألة):",
      "Chapter 2 (Part 1): 2.12, 2.13, 2.18, 2.23, 2.24, 2.25, 2.31, 2.32, 2.35, 2.36, 2.34, 2.44, 2.47, 2.59, 2.70, 2.71, 2.72, 2.78",
      "Chapter 2 (Part 2): 2.45, 2.53, 2.76",
      "👥 مسموح للطالب تسليم الأسينمنت الخاص به وأسينمنت لزميل واحد فقط كحد أقصى.",
      "🎥 السكشن هيتصور فيديو وهينزل على يوتيوب للشرح والمراجعة."
    ],
    sheets: [
      {
        id: "epe-sht-2",
        title: "Assignment 2 — Chapter 2 Problems (ملف الأسينمنت)",
        pdf: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
        sol: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk"
      }
    ]
  },
  {
    id: "mth-quiz-1",
    code: "MTH G102",
    title: "Quiz 1 — Double Integrals (10 درجات)",
    type: "Quiz (10 Marks)",
    instructor: "Dr. Ahmed Abdelnaby & Dr. Lucy",
    dateDisplay: "Monday, October 12, 2026 (الإثنين 12 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-12",
    start: "2026-10-12T11:00:00",
    deadline: "2026-10-12T11:35:00",
    dueDate: "2026-10-12T11:00:00",
    room: "مدرج 3002",
    accent: "#38bdf8",
    accentName: "cyan",
    instructions: [
      "الموعد والمكان: الإثنين 12 أكتوبر 2026 — 11:00 ظهراً بمدرج 3002 مجمع للأربع سكاشن.",
      "الدرجة ونوع الأسئلة: 10 درجات (MCQ - 5 أسئلة) في 30-35 دقيقة على أول محاضرتين فقط (Double Integrals).",
      "التصحيح على التظليل فقط، ممنوع الموبايل، والجلوس بمقعد فاضي بين كل طالب.",
      "الكود المكون من 7 أرقام يوضع قبله صفر على الشمال في التظليل.",
      "💡 تريكة هامة: الأسئلة لا تخرج عن أشكال الـ Graphs المشروحة بالمحاضرة."
    ],
    sheets: [
      { id: "mth-sht-1", title: "1. شيت 1 والأسينمنت (Double Integrals)", pdf: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0" },
      { id: "mth-sol-1", title: "2. الحل النموذجي لشيت 1 (Double Integrals Solution)", pdf: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { id: "mth-drv-1", title: "3. فولدر درايف الكويز الرسمي", pdf: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8" }
    ],
    submissionUrl: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8",
    solutionUrl: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N"
  },
  {
    id: "epe-assign-1",
    code: "EPE G113",
    title: "Assignment 1 — DC Circuits & Basic Quantities",
    type: "Assignment",
    instructor: "Dr. Electrical Staff",
    dateDisplay: "Thursday, October 15, 2026 (الخميس 15 أكتوبر 2026)",
    countdownBadge: "منتهي / Expired",
    date: "2026-10-15",
    start: "2026-10-15T12:30:00",
    deadline: "2026-10-15T15:30:00",
    dueDate: "2026-10-15T12:30:00",
    room: "14301",
    accent: "#fb923c",
    accentName: "orange",
    instructions: [
      "تسليم Assignment 1 في السكشن على ورق A4.",
      "محتوى الشيت: DC Circuits & Basic Electrical Quantities.",
      "انتهت فترة التسليم الرسمية للأسبوع المنتهي."
    ],
    sheets: [
      { id: "epe-sht-1", title: "1. Sheet 1: DC Circuits & Basic Electrical Quantities", pdf: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk" },
      { id: "epe-sol-1", title: "2. الحل النموذجي لـ Sheet 1", pdf: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" }
    ],
    submissionUrl: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk"
  }
]);

// Assignments with a deadline
COURSE_STATIC_ASSIGNMENTS.push(...[
  {
    id: "mth-assign-1",
    code: "MTH G102",
    title: "Assignment 2 — Linear Algebra (Vector Spaces & Subspaces)",
    type: "Assignment",
    day: "Tuesday",
    start: "2026-10-20T08:00:00",
    deadlinesByGroup: {
      "ME1-01": "2026-11-10T09:00:00",
      "ME1-02": "2026-11-10T10:00:00",
      "ME1-03": "2026-11-10T13:00:00",
      "ME1-04": "2026-11-10T11:00:00"
    },
    folderUrl: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    desc: `الأسئلة اللي علينا في Assignment 2 في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 (أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش).
• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة!
• بالنسبة لـ Sheet 1 (Revision): مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين.`,
    note: "ضروري الناس تحل عشان د. لوسي بتنادي أسماء عشوائي في المحاضرة وتدي بونص والإجابات هتنزل قريباً إن شاء الله ❤️"
  },
  {
    id: "epe-assign-2",
    code: "EPE G113",
    title: "Assignment 2 — Chapter 2 Problems (21 مسائل)",
    type: "Assignment",
    day: "Thursday",
    start: "2026-10-22T12:30:00",
    deadline: "2026-10-22T15:30:00",
    dueDate: "2026-10-22T12:30:00",
    deadlinesByGroup: {
      "ME1-01": "2026-10-22T14:00:00",
      "ME1-02": "2026-10-22T14:00:00",
      "ME1-03": "2026-10-22T15:30:00",
      "ME1-04": "2026-10-22T15:30:00"
    },
    folderUrl: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk",
    solutionUrl: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk",
    desc: `مسائل Chapter 2 المطلوبة (إجمالي 21 مسألة):
• Chapter 2 (Part 1): 2.12, 2.13, 2.18, 2.23, 2.24, 2.25, 2.31, 2.32, 2.35, 2.36, 2.34, 2.44, 2.47, 2.59, 2.70, 2.71, 2.72, 2.78
• Chapter 2 (Part 2): 2.45, 2.53, 2.76
• تسليم Assignment 2 في السكشن على ورق A4 (الاسم، الكود، السكشن، القسم).
• مسموح للطالب تسليم الأسينمنت بتاعه وأسينمنت لزميل واحد فقط كحد أقصى.`,
    note: "موعد ومكان التسليم: الخميس 22 أكتوبر في السكشن (قاعة 14301 - Faculty Hall) فترتين: (12:30 - 2:00) و (2:00 - 3:30). السكشن هيتصور فيديو وهينزل على يوتيوب."
  }
]);

// Week by week: lecture, sheet, videos and tools of each course
DEFAULT_WEEKLY_GUIDES.push(...[
  // ===================== WEEK 1 =====================
  {
    week: "Week 1",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 1: Double Integrals (Part 1)",
    slides_url: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8",
    sheet: "Sheet 1 & Assignment 1",
    sheet_url: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0",
    solution_url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات حل الشيت والأسينمنت لزميلكم مهاب 🤍",
    playlists: [
      { title: "م. عمار ياسر (الفيديو للآخر)", url: "https://youtu.be/IfuyRoFzthk?si=a71lDUGo6x5WT_36" },
      { title: "م. أحمد المغربي (الفيديو الأول للآخر)", url: "https://youtu.be/VlDgu4dylLU?si=KHdffO0btzRircFE" },
      { title: "م. أحمد المغربي (الفيديو التاني لحد الدقيقة 30:45)", url: "https://youtu.be/8ANactIJ6Sk?si=6qaK7EO2R-LSh9BB" },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (مسائل محلولة لدكتور أحمد)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "Section Boards (سبورات السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف ده، وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🎯 تريكة دكتور أحمد للميد: دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub — بيبقى 5 أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، وبعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك 5 أسئلة جداد كل مرة عشان تمرن نفسك!"
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 1",
    week_label: "Week 01 • Lec 1",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 1: Basic Electrical Concepts, Charge, Current, Voltage & Power",
    slides_url: "https://drive.google.com/file/d/1eYqdE-2HMOQRyHotKQBGmBegnZMcyoZW/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص المحاضرة الأولى (Summary of Lec 1)", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" }
    ],
    sheet: "Sheet 1: DC Circuits & Basic Electrical Quantities",
    sheet_url: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk",
    solution_label: "حل شيت 1 (Solutions of Sheet 1)",
    practice: "بلاي ليستات الشرح للمحاضرة الأولى (م. عمار ياسر & م. محمد ماهر) + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (الفيديو الأول)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (الفيديو التاني لحد الدقيقة 18:38)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "⏱️ اسمع الفيديو التاني لحد الدقيقة 18:38 بس" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://www.youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE", note: "⚠️ خد بالك: م. طارق البغدادي مش شارح المحاضرة الأولى في البلاي ليست دي" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي (مصدر إضافي للكورس)", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ],
    summaries: [
      { title: "Summary of Lecture 1 (ملخص المحاضرة الأولى)", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" },
      { title: "Sheet 1 (ملف الشيت الأول)", url: "https://drive.google.com/file/d/1z48ZfG-2CW86dlEJATipW1t-4ZNmwDru/view?usp=drivesdk" },
      { title: "Solutions of Sheet 1 (الحل النموذجي لشيت 1)", url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" }
    ],
    important_notes: [
      "💡 إزاي تلم المحاضرة الأولى في السريع: عدي على السلايدز أو الملخص، واسمع الفيديو الأول عند م. عمار ياسر أو الفيديو التاني لحد الدقيقة 18:38 عند م. محمد ماهر (وخد بالك إن م. طارق البغدادي مش شارح المحاضرة الأولى)، وبعدها حل شيت 1 وراجع حله وبالتوفيق ♥️"
    ],
    summary_title: "ملخص المحاضرة الأولى (Summary of Lecture 1)",
    summary_url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk"
  },

  // ===================== WEEK 2 =====================
  {
    week: "Week 2",
    code: "GEN G119",
    lectures: "Lecture 2: Introduction to Marketing (Chapter 1)",
    slides_url: "https://drive.google.com/file/d/1hpxjsk85GE0iYuF3zo-QdzqD4xPtL7VF/view?usp=drivesdk",
    sheet: "Test Bank CH1 (بنك الأسئلة المباشر)",
    sheet_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk",
    practice: "⚠️ كويز الأحد: 20 سؤال في 5 دقائق (مكس MCQ و True/False) من أسئلة الـ Test Bank مباشرة.",
    playlists: [],
    summary_title: "ملف بنك الأسئلة لشابتر 1 (Test Bank CH1)",
    summary_url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk"
  },
  {
    week: "Week 2",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 2: Double Integrals (Part 2) — Polar Regions + Applications",
    slides_url: "https://drive.google.com/file/d/1IxaAIvGE0t4ysmkjteIsfPXMAZHJOBgY/view?usp=drivesdk",
    sheet: "Sheet 2 & Assignment 2",
    sheet_url: "https://drive.google.com/drive/folders/19hZKh8cS5TjO4l0RpP5lFuxBabD98xjV",
    solution_url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات زميلكم مهاب لحل الشيت 🤍",
    playlists: [
      { 
        title: "م. عمار ياسر — شرح سريع لتحويلات الـ coordinates", 
        url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW",
        note: "💡 شرح سريع لتحويلات الـ coordinates كانت المفروض تتشرح في calc2 وهنحتاجها جداً هنا"
      },
      { title: "م. عمار ياسر — Polar regions", url: "https://youtu.be/QDhYk9H45NU?si=wno0MdzjRioiUxn5" },
      { title: "م. عمار ياسر — Applications", url: "https://youtu.be/j6eAM5iBsIw?si=DVE7LnWR4YTDNMpC" },
      { 
        title: "م. أحمد المغربي (من دقيقة 30:45 للآخر)", 
        url: "https://youtu.be/8ANactIJ6Sk?si=K3ngEnj_URhjy7Tl",
        note: "⚠️ من دقيقة 30:45 للآخر بس مش شارح الـ mass والـ CG في الفيديو ده"
      },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (مسائل محلولة لدكتور أحمد)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "Section Boards (سبورات السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "⚠️ خلي بالك في الفيديوهات: فيديو م. عمار الأول بيشرح تحويلات الـ coordinates اللي كانت المفروض تتشرح في calc2 وهنحتاجها، وفيديو م. أحمد المغربي من دقيقة 30:45 للآخر بس مش شارح الـ mass والـ CG في الفيديو ده.",
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف، وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد."
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 2",
    week_label: "Week 02 • Lec 2",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 2: Circuit Elements, Ohm's & Kirchhoff's Laws (KCL & KVL)",
    slides_url: "https://drive.google.com/file/d/1MASUBb7z-9mqOAarKOa4Iu-fomUtfbk_/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص المحاضرة الثانية (Summary of Lec 2)", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" }
    ],
    sheet: "Reference Questions (من 1 لـ 5) + General Questions + Assignment 1",
    sheet_url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk",
    sheet_label: "أسئلة عامة (General Questions)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    solution_label: "أسئلة المرجع (من 1 لـ 5)",
    sheet_note: "أسئلة الـ Reference المطلوبة هي (من 1 لـ 5) وم. عمار ياسر حاللهم بالتفصيل في فيديوهاته + الأسايمنت الأول وحله تحت",
    sheet_extra_pills: [
      { ico: "📄", text: "الأسايمنت الأول (Assignment 1)", url: "https://drive.google.com/file/d/1wdMXfEZxaxknFyneFmon_wg_nKdFrMYq/view?usp=drivesdk" },
      { ico: "✅", text: "حل الأسايمنت الأول", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk", isSolution: true }
    ],
    practice: "متابعة فيديوهات الشرح وحل أسئلة الريفرنس (1 لـ 5) والـ 80 سؤال في فيديو م. محمد ماهر رقم 5",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (من فيديو 2 لـ 6)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 حالل أسئلة المرجع من 1 لـ 5 بالتفصيل جوه الفيديوهات" },
      { title: "بلاي ليست م. محمد ماهر (من فيديو 2 لحد 5)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "🔥 الفيديو رقم 5 حل فيه 80 سؤال لحد ما وقفنا — كنز للتدريب!" },
      { title: "بلاي ليست م. طارق البغدادي (من فيديو 1 لحد 4)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Summary of Lecture 2 (ملخص المحاضرة الثانية)", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (من 1 لـ 5)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "General Questions (أسئلة عامة)", url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk" },
      { title: "الأسايمنت الأول (Assignment 1)", url: "https://drive.google.com/file/d/1wdMXfEZxaxknFyneFmon_wg_nKdFrMYq/view?usp=drivesdk" },
      { title: "حل الأسايمنت الأول (Solution)", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk" }
    ],
    important_notes: [
      "📚 أسئلة الـ Reference على المحاضرة دي من سؤال 1 لحد 5، وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته (من فيديو 2 لـ 6).",
      "🔥 لو عايز تظبط إيدك في الحل بدري: الفيديو رقم 5 في بلاي ليست م. محمد ماهر حالل فيه 80 سؤال لحد الجزئية اللي وقفنا عندها، ومعاك كمان ملف الـ General Questions والأسايمنت الأول بحله ♥️"
    ],
    summary_title: "ملخص المحاضرة الثانية + مرجع المادة (Reference PDF)",
    summary_url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk"
  },
  {
    week: "Week 2",
    code: "EMC G101",
    lectures: "MOI & Chapter 2: Velocity Relation (أول 10 سلايدات)",
    slides_url: "https://drive.google.com/file/d/1-iSeDxQBp2CzrkH5JE1Ae7YdpMDTAfXP/view?usp=drivesdk",
    sheet: "Dynamics Sheet 2 (حل مسائل الـ Velocity Relation)",
    sheet_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg",
    solution_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg",
    practice: "ملاحظة: تجاهل أي سؤال مش على الـ velocity relation أو خارج أول 10 سلايدات. مفيش THE 2 هذا الأسبوع (هينزل 9 أكتوبر).",
    playlists: [
      { title: "محاضرة د. سمير (حتى د 22:55)", url: "https://youtu.be/271VDK8ocjM?feature=shared" },
      { title: "م. إنجي عبد الهادي — شرح كامل", url: "https://youtu.be/i-sy90j-dp0?si=0x6Gq3x90j46zYw5" },
      { title: "م. أحمد فوزي — شرح (حتى د 19:07)", url: "https://youtu.be/mrLEzczCxpc?si=1E9jbeCub09J0Tk7" },
      { title: "م. أحمد فوزي — حل الشيت", url: "https://youtu.be/mrLEzczCxpc?si=1E9jbeCub09J0Tk7" },
      { title: "م. إنجي عبد الهادي — حل الشيت", url: "https://youtu.be/XwngcLrhn6Y?si=rWD-1xlps0HQnJlU" }
    ],
    summary_title: "شيت الديناميكا بالحلول المؤقتة (فولدر كامل)",
    summary_url: "https://drive.google.com/drive/folders/1TBDzw8XTrf6iuYgT_73Ybhus1JbJa1pg"
  },
  {
    week: "Week 2",
    code: "MDP G111",
    lectures: "Sheet 1 Drafting & Assembly Preparation (SolidWorks)",
    slides_url: "https://drive.google.com/file/d/10oN0aJWUZiwggmvpu4ME9gls1j9w9fUj/view?usp=sharing",
    sheet: "Sheet 1: Parts Modeling & Assembly",
    sheet_url: "https://drive.google.com/file/d/1fYCgFoRqTcviWlFMxohYt6fCcgslsCSc/view?usp=drive_link",
    solution_url: "https://drive.google.com/drive/folders/1dOrqTikw_D613Q41u_HDWvRGAYDLYHpV?usp=sharing",
    practice: "لازم نيجي السكشن فاهمين تجميع أجزاء شيت 1 والـ Mates لتطبيقه في المعمل فوراً.",
    playlists: [
      { title: "تجميع شيت 1 (Part 1)", url: "https://drive.google.com/file/d/1mK6r0yRNkTf28udOOf-U_K71Jm5D6Yjb/view?usp=drive_link" },
      { title: "تجميع شيت 1 (Part 2)", url: "https://drive.google.com/file/d/1o-tgm2oNpf0Rj-VTp7IQcKE52v_4WSOt/view?usp=drive_link" },
      { title: "سيكشن شيت 1 — Pulley Bracket (رسم وتجميع)", url: "https://youtu.be/4FEoVuc008I?si=52u5KRwbj4kuBA1j" },
      { title: "إعدادات واختصارات البرنامج", url: "https://drive.google.com/file/d/1h7lj8A75cTz23cUCWo1fv9c0YdwsRILn/view?usp=drive_link" },
      { title: "شرح الـ Assembly (عربي)", url: "https://youtu.be/yHaJ_zHIyeA?si=ajGUIoQpTawLVulI" },
      { title: "شرح الـ Assembly (إنجليزي لـ د 47:00)", url: "https://youtu.be/dH0DSG7izfI?si=URc0WC8PRQxDF5SS" },
      { title: "Mechanical Mates", url: "https://youtu.be/4pW44cpxWLE?si=kTDTha4czs0YKnrs" },
      { title: "Advanced Mates", url: "https://youtu.be/G0cOEzjq_EM?si=78ZIxnis_pk6SSAz" }
    ],
    summary_title: "فولدر تحميل الـ Practice Parts للتدريب المباشر",
    summary_url: "https://drive.google.com/drive/folders/1dOrqTikw_D613Q41u_HDWvRGAYDLYHpV?usp=sharing"
  },
  {
    week: "Week 2",
    code: "MDP G121",
    lectures: "Lecture 2: Atomic Structure & Interatomic Bonding",
    slides_url: "https://drive.google.com/file/d/1CJCEFMrqSer9hOn7gX3QFyZAvvxZU-pc/view?usp=drivesdk",
    sheet: "Sheet 1: Atomic Structure",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/12pqBhB9emTEJJ_FOJuADYodRBAR_aR5r/view?usp=drivesdk",
    practice: "حل مسائل شيت 1 ومراجعة نوتس الحضور اللي الدكتور قالها ومش في السلايدات",
    playlists: [
      { title: "سكشن م. هدى — شيت 1", url: "https://youtu.be/Jo-RnOPva2k?si=bwFRLumev2WuQqvJ" },
      { title: "سلايدات السكشن (Tutorial)", url: "https://drive.google.com/file/d/1gyQ0HaX5ldQ7cEXsFLWQETodXqzggJ0R/view?usp=drivesdk" }
    ],
    summary_title: "ملخص المحاضرة (Digital & Handwritten) + نوتس الحضور",
    summary_url: "https://drive.google.com/file/d/1ToJ6RyZkci6O59E6ViwJKagDcCVkryQj/view?usp=drivesdk"
  },

  // ===================== WEEK 3 =====================
  {
    week: "Week 3",
    week_label: "Week 03 • Ch.3",
    code: "GEN G119",
    status_badge: "✅ كويز 3 انتهى (Chapter 3)",
    lectures: "Guide for Quiz 3 | Marketing — Lecture Slides 3 (Chapter 3: Analyzing the Marketing Environment)",
    slides_url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk",
    sheet: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث — 125 سؤال)",
    sheet_url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk",
    solution_label: "Chapter 3 summary",
    practice: "⚡ كويز 3 في المحاضرة يوم الأحد 1 نوفمبر الساعة 8:00 ص (مدرج 3103-414) — 20 سؤال في 5 دقائق من الـ Test Bank • اتدرب على المحاكي التفاعلي!",
    playlists: [
      { title: "🎮 محاكي الـ Test Bank وامتحان كويز 3 التفاعلي (Quiz 3 Simulator)", url: "javascript:openMarketingQuiz3Modal()" }
    ],
    summaries: [
      { title: "Lecture Slides 3 (سلايدات المحاضرة الثالثة — Chapter 3)", url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk" },
      { title: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث المباشر)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "Chapter 3 summary - translated (ملخص الشابتر الثالث مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 3 ماركتنج (Chapter 3): الأحد 1 نوفمبر 2026 الساعة 8:00 صباحاً داخل المحاضرة بمدرج 3103-414.",
      "⏱️ نظام الكويز والدرجات: نفس نظام ودرجات الكويزات اللي فاتت بالظبط — مدته 5 دقائق فقط، 20 سؤال عشوائي (MCQ + True/False) بالنص من الـ Test Bank.",
      "🎮 نصيحة مهمة: افتح محاكي كويز 3 وحل البنك الكامل (125 سؤال) بالتصحيح الفوري وبعدها جرب تحدي الـ 5 دقائق عشان تضمن السرعة والـ Full Mark!"
    ],
    summary_title: "Chapter 3 summary + Translated Summary + Test Bank CH 3",
    summary_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    code: "MTH G102",
    lectures: "Weekly Guide for Lecture 3 | Triple Integrals",
    slides_url: "https://drive.google.com/file/d/1WMinLYkB2MufXbRGEIMaWb7RpO-aFcoI/view?usp=drivesdk",
    sheet: "Sheet 3 & Assignment 3",
    sheet_url: "https://drive.google.com/drive/folders/1rSzLpNFrfMowDXk_LmRi6rvEIaj50DfI",
    solution_url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk",
    solution_label: "Solved Problems By Dr. Ahmed",
    practice: "فيديوهات الشرح (م. عمار ياسر & م. أحمد المغربي) + فيديوهات زميلكم مهاب لحل الشيت 🤍",
    playlists: [
      { 
        title: "م. عمار ياسر — فيديو تحويلات الـ coordinates", 
        url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW" 
      },
      { 
        title: "م. عمار ياسر — Triple integrals", 
        url: "https://youtu.be/GZdX5oC2-ao?si=Hc0YaCaPAz1J8Ck-" 
      },
      { 
        title: "م. عمار ياسر — Triple integrals Applications", 
        url: "https://youtu.be/WKqhfOQqlsc?si=vEq1ZXLXlzCFrEfX",
        note: "⚠️ في الميد الـ Integration داخل لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش"
      },
      { 
        title: "م. أحمد المغربي — Triple Integrals", 
        url: "https://youtu.be/PCabbIgzCFc?si=oBs-Nsh75EyEnB-f",
        note: "⚠️ هتلاقوا هنا في الـ applications الـ moment of inertia، دي مش معانا"
      },
      { title: "فيديوهات شرح وحل أسئلة الـ Sheet والـ Assignment — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Notes (نوتس وملخصات المحاضرة)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" },
      { title: "Solved Problems By Dr. Ahmed (Triple Integrals)", url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "درايف فيديوهات حل الشيت والأسينمنت (زميلكم مهاب 🤍)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    important_notes: [
      "⚠️ تنبيه فيديو م. أحمد المغربي: هتلاقوا هنا في الـ applications جزئية الـ moment of inertia، دي مش معانا.",
      "🎯 بالنسبة للميدتيرم:\n• هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ integration هيبقى كله MCQ وهيبقى لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش\n• الـ Linear هيبقى كله مقالي أو جزء مقالي وجزء MCQ\n• احتمال يبقى عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا (ده مثال)\n• دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub بيبقى خمس أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، بعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك خمس أسئلة جداد كل مرة عشان تمرن نفسك.",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🤍 عشان لو حد عنده مشكلة في حل الـ sheet أو الـ assignment: زميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت وإزاي تتحل على الدرايف وبردو بتنزل على درايف الدفعة مع الحل.. يا ريت تدعوله دعوة حلوة 🤍"
    ],
    summary_title: "Notes + Solved Problems By Dr. Ahmed",
    summary_url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx"
  },
  {
    week: "Week 3",
    code: "EMC G101",
    lectures: "Chapter 2: Kinematics of Rigid Bodies (VR & AR, Constraints & Motion Types)",
    slides_url: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk",
    slides_note: "حتى سلايد 24 فقط",
    lecture_videos: [
      { title: "المحاضرة الرسمية — الجزء الأول", url: "https://youtu.be/271VDK8ocjM?feature=shared" },
      { title: "المحاضرة الرسمية — الجزء الثاني (حتى الدقيقة 07:00 فقط)", url: "https://youtu.be/EC0HXPnV3uQ?si=NTSlVYzk6j9ji5kI" },
      { title: "المحاضرة الرسمية — الجزء الثالث", url: "https://youtu.be/ZbQGqbTudbA?si=FHSYoL3iJPlY4Ttg" }
    ],
    sheet: "Dynamics Sheet 2: Kinematics of Rigid Bodies",
    sheet_url: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk",
    sheet_note: "حل أي مسائل خاصة بـ VR & AR فقط، والباقي لسه مأخدنهوش",
    practice: "سكاشن وتطبيقات المعيدين (شرح Acceleration Relation وحل مسائل الشيت)",
    playlists: [
      { title: "م. أحمد فوزي (ملخص الشابتر كاملاً + حل الشيت)", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { title: "م. إنجي (شرح Acceleration Relation)", url: "https://youtu.be/VqL2COYs3yc?si=hZ5VoeohJOYNhmgj" },
      { title: "م. إنجي (تصوير السكشن - حتى الدقيقة 32:00 شرح AR)", url: "https://youtu.be/ySiDSb0gbAo?si=hBQYD6hF8kSEGq2J" },
      { title: "مسائل محلولة Solved Problems على الـ AR من الشيت", url: "https://youtu.be/8vMHDoNCpLk?si=cR-bYSb4cF9vf7kv" }
    ],
    minutes: {
      the: "تيك هوم 2 (THE 2): ينزل رسمياً يوم الجمعة 9 أكتوبر.",
      covered: "Velocity & Acceleration Relation، و Types of Constraints، و Types of Motion.",
      remaining: "الـ IC (Instantaneous Center) والـ Rolling."
    },
    important_notes: [
      "🚫 مفيش كويز الأسبوع الجاي: الكويز غالباً هيكون في الأسبوع السادس.",
      "🎯 الأسبوع القادم إن شاء الله هنخلص Chapter 2 كاملاً.",
      "💡 متقلقوش من لخبطة الأسبوع ده، الدكتور لسه ما خلصش الشابتر، ومشاكلكم واقتراحاتكم محل اهتمام وشغالين عليها، متنسوش تملوا فورم المتابعة وبالتوفيق يا باشمهندسين ❤️🙏"
    ],
    summary_title: "الحل النموذجي لشيت 2 (Model Solution)",
    summary_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    code: "MDP G121",
    tool: {
      title: "⚡ آلة حاسبة تفاعلية: رسم واستنتاج Miller Indices [uvw] & (hkl)",
      desc: "أداة عملية لحساب ورسم الـ Unit cell والمتجهات والمستويات خطوة بخطوة مع تمثيل SVG حي لمسائل الشيت.",
      description: "أداة عملية لحساب ورسم الـ Unit cell والمتجهات والمستويات خطوة بخطوة مع تمثيل SVG حي لمسائل الشيت.",
      url: "crystal-tool.html",
      link: "crystal-tool.html",
      badge: "Interactive Tool 🛠️"
    },
    lectures: "Lecture 3: Crystal Structure",
    slides_url: "https://drive.google.com/file/d/1MiCum9ETO6BT9InyOzEu1xqT4mmjHl-3/view?usp=drivesdk",
    recordings_url: "https://drive.google.com/drive/folders/1JJXsMCKmnz0ysbthqYHOMoRPzVLgQdN_",
    attendance_notes_url: "https://drive.google.com/file/d/1ZrcZEmi24DKJyH7NvTrgJ11UP-Rh7hK-/view?usp=drivesdk",
    sheet: "Sheet: Crystal Structure",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1yE3S4yvIePQnkyjYJVP12yQcQRYzXVz5/view?usp=drivesdk",
    practice: "سكاشن وتطبيقات م. هدى (سلايد السكشن + فيديوهات الشرح)",
    playlists: [
      { title: "سلايد السكشن (Tutorial Slides)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "سكشن م. هدى — جزء 1", url: "https://youtu.be/jtAnYnw8cyI?si=3Kbjrc_zFtLJIXIy" },
      { title: "سكشن م. هدى — جزء 2", url: "https://youtu.be/MmA4d50-h6E?si=XWDYIO78es-sygIC" }
    ],
    summaries: [
      { title: "1. Tutorial Slides (سلايدات السكشن - أساسي)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "2. كويز السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { title: "3. أسينمنت السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" },
      { title: "ملخص ديجيتال (Digital Summary)", url: "https://drive.google.com/file/d/1Mcap0HK9q-2pebDIXGQchmnIO8IhuAOt/view?usp=drivesdk" },
      { title: "ملخص بخط اليد (Handwritten Summary)", url: "https://drive.google.com/file/d/1sn-VDItU0oWDFHDKZ6vi3yKAIXjPh2Fn/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 1 رسمي (5 درجات): الثلاثاء 20 أكتوبر 2026 بمدرج 7104.",
      "🎯 توجيه المعيد: مفيش أسئلة نظري إن شاء الله — الأسئلة مسائل وتطبيقات شبه اللي اتحلت في السكشن بالظبط.",
      "⚠️ الشيت فيه حاجات مش بتيجي في الامتحان، فالمذاكرة الأساسية تكون من سلايدات السكشن وحل مسائلها + كويز وأسينمنت السنة اللي فاتت.",
      "📋 خطة المذاكرة بالترتيب: 1. سلايدات السكشن (Tutorial Slides) • 2. كويز 2025/2026 • 3. أسينمنت 2025/2026."
    ],
    summary_title: "ملخص ديجيتال + ملخص بخط اليد (Crystal Structure)",
    summary_url: "https://drive.google.com/file/d/1Mcap0HK9q-2pebDIXGQchmnIO8IhuAOt/view?usp=drivesdk"
  },
  {
    week: "Week 3",
    week_label: "Week 03 • Lec 3",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 3: Circuit Analysis Techniques (Nodal, Mesh, Superposition & Thevenin)",
    slides_url: "https://drive.google.com/file/d/1HJUZR3zjcdc59Re0-F4Ksg6it7MZ2JNS/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📕", text: "ملخص ونوتس المحاضرة (Summary & Notes)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" }
    ],
    sheet: "Sheet 3 (طرق تحليل الدوائر) + Reference Questions (من 6 لـ 9) + Assignment 2",
    sheet_url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk",
    sheet_label: "ملف شيت 3 (Sheet 3)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk",
    solution_label: "الحل النموذجي لشيت 3 (Sheet 3 Solution)",
    sheet_note: "أسئلة المرجع المطلوبة من 6 لـ 9 (وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته) • جزء Norton ملغي ومش هييجي Dependent Source في Thevenin",
    sheet_extra_pills: [
      { ico: "📚", text: "Reference Questions (من 6 لـ 9)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { ico: "📄", text: "ملف Assignment 2", url: "https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk" },
      { ico: "✅", text: "حل Assignment 2", url: "https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk", isSolution: true }
    ],
    practice: "شروحات طرق الحل (Nodal, Mesh, Superposition, Thevenin) + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (من فيديو 7 لـ 10)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 حالل أسئلة الـ Reference من 6 لـ 9 بالتفصيل في الفيديوهات دي" },
      { title: "بلاي ليست م. محمد ماهر (من فيديو 7 لـ 9)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست م. طارق البغدادي (من فيديو 5 لـ 10)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Summary and Notes (ملخص ونوتس المحاضرة 3)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" },
      { title: "Sheet 3 (شيت 3 كامل)", url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk" },
      { title: "Sheet 3 Solution (حل شيت 3)", url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (من 6 لـ 9)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "ملخص أهم التركات والأفكار", url: "https://drive.google.com/file/d/1k7DsSMELdv1FK6vDfaKlP3ijnM5Zly7k/view?usp=drivesdk" }
    ],
    important_notes: [
      "🚫 تنبيهات مهمة جداً للمنهج:\n• جزء Norton ملغي من علينا.\n• مش هييجي Dependent Source في أسئلة Thevenin أو Superposition.",
      "📚 في المحاضرة التالتة حلّينا شيت 3 بالكامل (مرفوع الشيت وحله النموذجي وبلاي ليست حل الشيتات بالكامل)، وفي المرجع علينا الأسئلة من 6 لـ 9 وبشمهندس عمار ياسر حاللهم بالتفصيل في فيديوهاته (من 7 لـ 10) ♥️"
    ],
    summary_title: "Summary & Notes + حل شيت 3 + أسئلة المرجع (6 لـ 9)",
    summary_url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk"
  },

  // ===================== WEEK 4 =====================
  {
    week: "Week 4",
    code: "MTH G102",
    lectures: "Linear Algebra Lec. 1 Guide (Dr. Lucy PDF + مراجعة الـ Matrices)",
    slides_url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY",
    slides_note: "معظم الحاجات اللي اتشرحت تعتبر مراجعة على حاجات قديمة والدكتور منبهة الناس تكون مراجعة القديم بعد كدا",
    sheet: "Sheet 1 (Revision) — Linear Algebra",
    sheet_url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk",
    reference_url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    solution_label: "Section Boards (الـ Boards بتاعت السكشن)",
    sheet_note: "هتلاقوا الشيت مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين",
    practice: "ماتيريال مجمع للـ Linear Algebra عشان تعرفوا تقدروا تذاكروا منين (محاضرات وسكاشن من أكتر من دكتور ومعيد + شيتات ونوتس أقسام تانية)",
    playlists: [
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "فيديوهات شرح وحل أسئلة الشيت والأسينمنت — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Dr. Lucy PDF (Linear Algebra Lec. 1)", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "مراجعة الـ Matrices من د. لوسي (يفضل قريتها قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "Sheet 1 (Revision)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "Notes (Other Departments — نوتس أقسام تانية)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "📘 مراجعة الـ Matrices: بما إن الأسبوع ده بداية الـ Linear Algebra، دكتور لوسي باعتة مراجعة للـ Matrices عشان الناس تفتكر المعلومات.. جزء كبير منها اتاخد في إعدادي ما عدا بعض التفاصيل وهي هتبقى كاتبة إنها هتتشرح خلال المحاضرات إن شاء الله، فيفضل الناس تكون قريتها قبل المحاضرة عشان متبقاش تايهة.",
      "📝 بخصوص Sheet 1 وأعمال السنة: معظم الحاجات اللي اتشرحت تعتبر مراجعة على حاجات قديمة والدكتور منبهة الناس تكون مراجعة القديم بعد كدا.. هتلاقوا الشيت مكتوب عليه Assignment بس هو بنسبة كبيرة مش هيتسلم ود. سارة هتخلي درجات أعمال السنة على كويزين.",
      "📚 ماتيريال مجمع للينير: جمعنالكم هنا لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد في ملف الـ Doc، وكمان فولدرات Sheets و Notes من أقسام تانية عشان تعرفوا تقدروا تذاكروا منين.",
      "📌 حضور السكشن والـ Boards: كل أسبوع إن شاء الله الـ boards بتاعت السكشن هتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
      "🎯 بالنسبة للميدتيرم:\n• هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ integration هيبقى كله MCQ وهيبقى لغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش\n• الـ Linear هيبقى كله مقالي أو جزء مقالي وجزء MCQ\n• احتمال يبقى عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا (ده مثال)\n• دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub بيبقى خمس أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، بعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك خمس أسئلة جداد كل مرة عشان تمرن نفسك."
    ],
    summary_title: "Dr. Lucy PDF + Matrices Revision + ماتيريال اللينير المجمع",
    summary_url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY"
  },
  {
    week: "Week 4",
    code: "EMC G101",
    lectures: "Chapter 2: Kinematics of Rigid Bodies (Complete) — Rolling & Instantaneous Center (IC)",
    slides_url: "https://drive.google.com/file/d/1raAP-bxC_Z8xD0bTM2kAL0LCd9p2CzvB/view?usp=drivesdk",
    slides_note: "من أول سلايد 25",
    lecture_videos: [
      { title: "المحاضرة الرسمية — جزء 1", url: "https://youtu.be/giQo5Y4eiI0?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 2", url: "https://youtu.be/sp7gcWN7xlQ?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 3", url: "https://youtu.be/RlgPz8shjlk?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 4", url: "https://youtu.be/RIAgLNMOKFA?feature=shared" },
      { title: "المحاضرة الرسمية — جزء 5 (من أول الدقيقة 07:00)", url: "https://youtu.be/EC0HXPnV3uQ?si=NTSlVYzk6j9ji5kI" }
    ],
    sheet: "Dynamics Sheet 2: Kinematics of Rigid Bodies (Full Sheet & Solutions)",
    sheet_url: "https://drive.google.com/file/d/1J0UdPRuvF4PgX-rLrunlO9UbOhmtY7Fq/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk",
    sheet_note: "تم إنهاء جميع موضوعات وتطبيقات الشابتر بالكامل",
    practice: "سكاشن وتطبيقات المعيدين (شرح الـ Rolling و IC وتصوير السكشن وحل الشيت)",
    playlists: [
      { title: "م. أحمد فوزي (ملخص الشابتر كامل + حل الشيت)", url: "https://youtu.be/mrLEzczCxpc?si=MAmczw5ZQU4y3Qc8" },
      { title: "م. إنجي (تصوير السكشن - من الدقيقة 32:00)", url: "https://youtu.be/ySiDSb0gbAo?si=hBQYD6hF8kSEGq2J" },
      { title: "شرح الـ Rolling (م. إنجي)", url: "https://youtu.be/7XZuHoI1fmg?si=if-1aQxsVYGTmCX5" },
      { title: "حل ومسائل على الـ Rolling", url: "https://youtu.be/6LOrpFrexE0?si=-_MRSFBx3G67O0Qu" },
      { title: "شرح الـ Instantaneous Center - IC (م. إنجي)", url: "https://youtu.be/PJJ5JOMR8yY?si=VGRgmuaUWuvBKlvQ" }
    ],
    minutes: {
      covered: "تم إنهاء Chapter 2 بالكامل."
    },
    important_notes: [
      "🎯 كويز الديناميكا بنسبة كبيرة هيكون في الأسبوع السادس إن شاء الله وهيشمل Chapter 1 & 2.",
      "💡 متنسوش تملوا فورم المتابعة عشان نقدر نساعدكم ونشوف المشاكل اللي بتواجهكم.. وبالتوفيق يا باشمهندسين ❤️🙏"
    ],
    summary_title: "الحل النموذجي لشيت 2 (Model Solution)",
    summary_url: "https://drive.google.com/file/d/1GfpDWDYV4baCYyvacoUA3GbmPHdx-eBw/view?usp=drivesdk"
  },
  {
    week: "Week 4",
    code: "MDP G121",
    status_badge: "⏳ جاري التحديث",
    status_note: "جاري التحديث: حل الشيت والملخصات هينزلوا تباعاً بعد المحاضرة إن شاء الله 🙏❤️",
    lectures: "Lecture 4: Crystal Defects (Imperfections in Solids)",
    slides_url: "https://drive.google.com/file/d/1tEW3eBlGIv5WB_f8Eq4AbLHhYqtzG3KL/view?usp=drivesdk",
    recordings_url: "https://drive.google.com/drive/folders/1anhqoJvjUJDHc12odOCViNQIpcif7r-H",
    sheet: "Sheet: Crystal Structure & Defects (Full Sheet)",
    sheet_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk",
    sheet_note: "⏳ جاري التحديث: حل الشيت والملخصات هينزلوا تباعاً بعد المحاضرة إن شاء الله 🙏❤️",
    practice: "سكاشن وتطبيقات م. هدى (سلايد السكشن + فيديو شرح Crystal Defects)",
    playlists: [
      { title: "سلايد السكشن (Tutorial Slides)", url: "https://drive.google.com/file/d/1OzufpD58SXoC0X4iEtB2aePV-6fa6a6o/view?usp=drivesdk" },
      { title: "سكشن م. هدى — شرح Crystal Defects", url: "https://youtu.be/w23wUdV8MGU?si=2y7HiExW8SfUj4jR" }
    ],
    important_notes: [
      "⚡ كويز 1 ماتيريل: تم الانتهاء منه يوم الثلاثاء 20 أكتوبر بمدرج 7104 (5 درجات).",
      "حل الشيت والملخصات مرفوعة ومتاحة للرجوع إليها في أي وقت 🙏❤️"
    ],
    summary_title: "ملف الشيت الكامل (Full Sheet)",
    summary_url: "https://drive.google.com/file/d/1mXr5-izCJgscySTAENhL1C3NiZRxp81v/view?usp=drivesdk"
  },
  {
    week: "Week 4",
    week_label: "Week 04 • Lec 4",
    code: "EPE G113",
    lectures: "Study Guide for Lecture 4: Source Transformation, Dependent Sources & Intro to AC",
    slides_url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk",
    slides_note: "في المحاضرة دي الدكتور عدّى على الـ Source Transformation وحل مسألتين، اتكلم نظري في الـ Dependent Sources، وبدأ في الـ AC لحد سلايد 7 بس قبل الـ Phase Shift (مقدمة)",
    minutes: {
      covered: "عدّى على الـ Source Transformation وحل عليها مسألتين • اتكلم على شوية نظري في الـ Dependent Sources • بدأ في الـ AC لحد سلايد 7 قبل الـ Phase Shift (يعتبر مقدمة)."
    },
    sheet: "Sheet 4 (Dependent Sources) + سكشن شيت 4 من المعيد + Reference (سؤال 10) + الكويز بحله",
    sheet_url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk",
    sheet_label: "ملف شيت 4 (Sheet 4)",
    solution_url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk",
    solution_label: "الحل النموذجي لشيت 4 (Sheet 4 Solution)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    sheet_note: "الشيت أسئلة عادية زي شيت 3 بس مدخل فيها الـ Dependent Source • تحديث المعيد: أول سؤالين (1, 2) مش ملغيين ومحلولين في فولدر سكشن شيت 4 • أسئلة 8, 9 ملغية تماماً • أي مسألة فيها Dependent ومطلوب حلها بـ Thevenin أو Superposition ملغية",
    sheet_extra_pills: [
      { ico: "👨‍🏫", text: "سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ", isSolution: true },
      { ico: "📚", text: "Reference Question (سؤال 10)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { ico: "⚡", text: "الكويز بحله (مهم تصحح غلطاتك!)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk", isSolution: true },
      { ico: "📂", text: "فولدر الأسايمنتات المجمع بحلهم (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    practice: "تصوير سكشن الخميس (الشرح + الحل) + فيديوهات م. عمار وم. محمد ماهر وم. طارق البغدادي + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "تصوير سكشن يوم الخميس — فيديو الشرح", url: "https://youtu.be/RdmmDwaq6Rs?si=GRPdzrAFajZybpck" },
      { title: "تصوير سكشن يوم الخميس — فيديو الحل", url: "https://youtu.be/dfmMVzQv7CU?si=AOfOkD4OiLI9Olqw" },
      { title: "بلاي ليست م. عمار ياسر (فيديو 11 + فيديو 12 لحد الدقيقة 9)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam", note: "💡 م. عمار حالل سؤال 10 بتاع الريفرنس في فيديو 11، وفيديو 12 معانا لحد الدقيقة 9 بس" },
      { title: "بلاي ليست م. محمد ماهر", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست م. طارق البغدادي (فيديو 12)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "بلاي ليست لحل الشيتات بالكامل (All Sheets Solution)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "Sheet 4 (شيت 4 — Dependent Sources)", url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk" },
      { title: "Sheet 4 Solution (حل شيت 4)", url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk" },
      { title: "سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ" },
      { title: "الكويز بحله (مهم جداً تعرف غلطاتك وتصححها ♥)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "Reference Question 10 (حله م. عمار في فيديو 11)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "فولدر الأسايمنتات المجمع بحلهم (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" },
      { title: "أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "كويزات وميدات سابقة من قسم كهرباء", url: "https://drive.google.com/drive/folders/1fouTNz6FgVSRZiIz61iDARn_pIRdVxW_" }
    ],
    important_notes: [
      "📌 ركز أوي في تفاصيل شيت 4 والملغي:\n• الشيت أسئلة عادية زي اللي في شيت 3 بالظبط بس مدخل فيها الـ Dependent Source (وكان آخر شيت داخل في الميد).\n• ✅ تعديل مهم بخصوص السؤالين 1 و 2: في الأول كنا معتبرينهم ملغيين مؤقتاً عشان متشرحوش في المحاضرة، بس المعيد شرحهم ونزلهم في «سكشن شيت 4» وأكد إن أول سؤالين مش ملغيين!\n• 🚫 الأسئلة 8 و 9 في شيت 4 ملغية من المنهج تماماً.\n• 🚫 جزء Norton ملغي من المنهج.\n• 🚫 الأسئلة اللي فيها Dependent Source وطالب تحلها بـ Thevenin أو Superposition ملغية (مش بيجي Dependent Source في Thevenin).",
      "⚡ الكويز بحله مرفوع فوق: مهم جداً تفتحه وتعرف غلطاتك كانت فين وتصححها بإيدك ♥️",
      "😂 تنبيه الأسايمنتات (للناس اللي كانت بتنقل): الأسايمنتات كلها بحلهم مرفوعين في الفولدر المجمع، واللي بيحلهم بإيده بيعرف يحل في الامتحانات كويس جداً!"
    ],
    summary_title: "شيت 4 بحله + سكشن شيت 4 من المعيد + الكويز بحله",
    summary_url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk"
  },
  // ===================== WEEK 5 =====================
  {
    week: "Week 5",
    code: "MTH G102",
    lectures: "Linear Algebra Lec. 2 Guide: Vector Spaces & Subspaces",
    slides_url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk",
    slides_note: "Lecture PDF (Dr. Lucy) + محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes",
    sheet: "Assignment 2 (Vector Spaces & Subspaces)",
    sheet_url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd",
    solution_label: "Section Boards (الـ Boards بتاعت السكشن)",
    sheet_note: "علينا فيه الأسئلة دي في الأسبوع ده: من 1 لـ 11 • سؤال 16(ii) • من 19 لـ 24 | ⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش",
    practice: "نوتس الأقسام التانية (د. أحمد عصام ود. نبيلة) + الماتيريال المجمع للينير وفيديوهات حل الشيت 🤍",
    playlists: [
      { title: "Dr. Ahmed Essam Notes (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "Dr. Nabila Notes (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "Lectures & Sections (لينكات محاضرات وسكاشن للمادة من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "فيديوهات شرح وحل أسئلة الشيت والأسينمنت — زميلكم مهاب 🤍", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    summaries: [
      { title: "Lecture PDF — Dr. Lucy (Lec. 2: Vector Spaces & Subspaces)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "Assignment 2 (Vector Spaces & Subspaces — المطلوب: 1-11, 16ii, 19-24)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "Notes (Other Departments) — Dr. Ahmed Essam (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "Notes (Other Departments) — Dr. Nabila (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "Notes (Other Departments — نوتس أقسام تانية عامة)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" }
    ],
    important_notes: [
      "📝 الأسئلة اللي علينا في Assignment 2 في الأسبوع ده:\n• من 1 لـ 11\n• سؤال 16(ii)\n• من 19 لـ 24\n⚠️ أي سؤال أو نقطة متعلقة بـ Basis أو Dimension أو Span لسه مخدناهوش.",
      "🚨 ملحوظة مهمة جداً: د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة! الشغل ده اللي هو الـ assignment اللي بيتبعت ومذاكرتك للمادة، وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة.. فضروري الناس تحل والإجابات هتنزل قريباً إن شاء الله ❤️",
      "🎯 محتوى الميد (مهم جداً): محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes! (والميد من 30 درجة: Linear 15 مقالي أو جزء مقالي وجزء MCQ + Integration 15 كله MCQ لغاية الـ Triple Integrals قبل الـ applications في مستوى الـ practice quiz اللي على LectraHub).",
      "📋 كل أسبوع إن شاء الله الـ boards بتاعت السكشن بتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد."
    ],
    summary_title: "Dr. Lucy Lec. 2 PDF + Notes (Dr. Ahmed Essam & Dr. Nabila)",
    summary_url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk"
  },
  {
    week: "Week 5",
    week_label: "Week 05 • Lec 5",
    code: "EPE G113",
    status_badge: "⚡ محاضرة ما قبل الميدتيرم (AC Part 1)",
    lectures: "Study Guide for Lecture 5: AC Circuits Analysis — Part 1 (The Lecture Before Midterm)",
    slides_url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk",
    slides_note: "سلايدات الـ AC (المحاضرة اللي كانت قبل الميدتيرم على طول)",
    sheet: "AC Sheet (Sheet 5 — لحد سؤال 17 / Until Question 17) + Reference (سؤال 11)",
    sheet_url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk",
    sheet_label: "شيت الـ AC (Sheet 5)",
    solution_url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk",
    solution_label: "Sheet 5 Solution Part 1 (لحد سؤال 17)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    sheet_note: "المطلوب من شيت الـ AC على المحاضرة دي لحد سؤال 17 بس (Until Question 17) + سؤال رقم 11 من الـ Reference",
    sheet_extra_pills: [
      { ico: "📚", text: "Reference Question (سؤال 11)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    practice: "فيديو 12 عند م. عمار ياسر وفيديو 12 عند م. محمد ماهر + بلاي ليست حل الشيتات بالكامل",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (فيديو 12)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (فيديو 12)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "بلاي ليست لحل الشيتات بالكامل (All Sheets Solutions)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ],
    summaries: [
      { title: "Lecture 5 Slides (سلايدات الـ AC)", url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk" },
      { title: "AC Sheet — Sheet 5 (لحد سؤال 17)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "Sheet 5 Solution Part 1 (حل شيت 5 لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "Reference (المرجع المعتمد)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Question 11 (سؤال 11 في المرجع)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    important_notes: [
      "⚡ دي المحاضرة الخامسة (اللي كانت قبل الميدتيرم) وفيها تأسيس وتطبيقات الـ AC والـ Phasors.",
      "📝 في شيت الـ AC (Sheet 5) هتحل لحد سؤال 17 بس على المحاضرة دي، وحلهم مرفوع في ملف Sheet 5 Solution Part 1، ومعاك سؤال رقم 11 في أسئلة الريفرنس ♥️"
    ],
    summary_title: "Sheet 5 Solution Part 1 (لحد سؤال 17) + Reference Q11",
    summary_url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk"
  },
  // ===================== WEEK 6 =====================
  {
    week: "Week 6",
    week_label: "Week 06 • Ch.3",
    code: "GEN G119",
    status_badge: "✅ كويز 3 انتهى (Chapter 3)",
    lectures: "Guide for Quiz 3 | Marketing — Lecture Slides 3 (Chapter 3: Analyzing the Marketing Environment)",
    slides_url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk",
    sheet: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث — 125 سؤال)",
    sheet_url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk",
    solution_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk",
    solution_label: "Chapter 3 summary",
    practice: "⚡ كويز 3 في المحاضرة يوم الأحد 1 نوفمبر الساعة 8:00 ص (مدرج 3103-414) — 20 سؤال في 5 دقائق من الـ Test Bank • اتدرب على المحاكي التفاعلي!",
    playlists: [
      { title: "🎮 محاكي الـ Test Bank وامتحان كويز 3 التفاعلي (Quiz 3 Simulator)", url: "javascript:openMarketingQuiz3Modal()" }
    ],
    summaries: [
      { title: "Lecture Slides 3 (سلايدات المحاضرة الثالثة — Chapter 3)", url: "https://drive.google.com/file/d/1aSFxFFrrNP9L-v8YpoBlIA8tuurNxh_s/view?usp=drivesdk" },
      { title: "Test Bank CH 3 (بنك أسئلة الشابتر الثالث المباشر)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "Chapter 3 summary - translated (ملخص الشابتر الثالث مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" }
    ],
    important_notes: [
      "⚡ كويز 3 ماركتنج (Chapter 3): الأحد 1 نوفمبر 2026 الساعة 8:00 صباحاً داخل المحاضرة بمدرج 3103-414.",
      "⏱️ نظام الكويز والدرجات: نفس نظام ودرجات الكويزات اللي فاتت بالظبط — مدته 5 دقائق فقط، 20 سؤال عشوائي (MCQ + True/False) بالنص من الـ Test Bank.",
      "🎮 نصيحة مهمة: افتح محاكي كويز 3 وحل البنك الكامل (125 سؤال) بالتصحيح الفوري وبعدها جرب تحدي الـ 5 دقائق عشان تضمن السرعة والـ Full Mark!"
    ],
    summary_title: "Chapter 3 summary + Translated Summary + Test Bank CH 3",
    summary_url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk"
  },
  {
    week: "Week 6",
    week_label: "Week 06 • Lec 6 & 7",
    code: "EPE G113",
    status_badge: "🔥 أحدث جايد • المحاضرة 6 و 7 (Power & Power Correction)",
    lectures: "Study Guide for Lecture 6 & 7: AC Power Analysis & Power Factor Correction",
    slides_url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk",
    slides_note: "سلايدات جزء الباور والباور كوريكشن (Power & Power Factor Correction) • وفي المرجع شرح شابتر 9 و 10 و 11",
    recordings_url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing",
    lecture_extra_pills: [
      { ico: "📖", text: "المرجع (شابتر 9، 10، 11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" }
    ],
    minutes: {
      covered: "خلصنا جزء الـ Power والـ Power Factor Correction (شابتر 9 و 10 و 11 في المرجع)، وبكدا خلصنا شيت الـ AC كله ما عدا الـ 3-Phase.",
      remaining: "لسه فاضل جزء الـ 3-Phase في شيت الـ AC."
    },
    sheet: "AC Sheet (كامل ما عدا الـ 3-Phase) + Reference (12، 13، 14، 15) + أسايمنت 3 و 4 المعدلين",
    sheet_url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk",
    sheet_label: "شيت الـ AC كامل (ما عدا الـ 3-Phase)",
    reference_url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk",
    solution_url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_",
    solution_label: "أسئلة المرجع (12، 13، 14، 15)",
    sheet_note: "خلصنا شيت الـ AC كله ولسه فاضل بس الـ 3-Phase • وأسايمنت 3 و 4 اتعدلوا واتشالت منهم الأسئلة الملغية واتسلموا مع بعض الخميس 26/11 (+ تسليم أسايمنت 2 للي مسلمهوش)",
    sheet_extra_pills: [
      { ico: "✅", text: "Sheet 5 Solution Part 1 (لحد س17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk", isSolution: true },
      { ico: "📂", text: "أسايمنت 3 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz", isSolution: true },
      { ico: "📂", text: "أسايمنت 4 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF", isSolution: true },
      { ico: "📁", text: "فولدر الأسايمنتات المجمع (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    practice: "فيديوهات م. عمار ياسر (14 لـ 17) وم. محمد ماهر (الفيديو قبل الأخير + الأخير) + م. طارق البغدادي وم. عبدالرحمن فرغلي وحل الشيتات",
    playlists: [
      { title: "بلاي ليست م. عمار ياسر (الفيديوهات 14، 15، 16، 17)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "بلاي ليست م. محمد ماهر (الفيديو قبل الأخير + الفيديو الأخير)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy", note: "🔥 الفيديو قبل الأخير حل وشرح فيه Nodal و Mesh وخلافه في الـ AC + الفيديو الأخير للباور" },
      { title: "بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" },
      { title: "بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" }
    ],
    summaries: [
      { title: "سلايدات جزء الباور والباور كوريكشن (Lec 6 & 7 Slides)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل المحاضرة (ادعوا لزميلنا اللي سجل 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "AC Sheet (خلصناه كله ولسه فاضل الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "Reference (شرح شابتر 9، 10، 11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "Reference Questions (الأسئلة 12، 13، 14، 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "ملف أسايمنت 3 الأصلي", url: "https://drive.google.com/file/d/1leO3IASDQ5FL65O4pXGup_FPs3Q-OGlu/view?usp=drivesdk" },
      { title: "حل أسايمنت 3 الأصلي", url: "https://drive.google.com/file/d/1Po_ONatF8gXfvUnaeBuuKuWXAe4j0Xjb/view?usp=drivesdk" }
    ],
    important_notes: [
      "🎙️ تسجيل المحاضرة موجود فوق في قسم المحاضرة وتحت في اللينكات — ياريت كلنا ندعي لزميلنا اللي سجلها دعوة حلوة 🤍",
      "📘 محتوى المحاضرة 6 و 7: سلايدات جزء الباور والباور كوريكشن (Power & Power Factor Correction)، وموجود شرحها في المرجع في شابتر 9 و 10 و 11، وأسئلة الريفرنس اللي علينا هي (12، 13، 14، 15).",
      "📝 موقف شيت الـ AC والسكاشن:\n• خلصنا شيت الـ AC كله، ولسه فاضل بس جزء الـ 3-Phase.\n• محتوى السكشن على محاضرة الـ AC اللي اتشرحت قبل الميد وعلى محاضرة الأسبوع ده إن شاء الله.",
      "🚨 خلاصة تعديلات الأسايمنتات (3 و 4):\n• أسايمنت 4 مش ملغي! اتجمع تسليم أسايمنت 3 وأسايمنت 4 مع بعض يوم الخميس 26/11 (+ تسليم أسايمنت 2 للناس اللي مسلمتهوش).\n• كان فيه أسئلة ملغية مش علينا الدكتور كان حاططها في الأسايمنتات، فاتعدلت الأسايمنتات واتشالت الأسئلة الملغية منها — ذاكر وحل من فولدرات (أسايمنت 3 بحله المعدل) و(أسايمنت 4 بحله المعدل) المرفوعين فوق ♥️"
    ],
    summary_title: "سلايدات الباور والباور كوريكشن + تسجيل المحاضرة + أسايمنت 3 و 4 المعدلين",
    summary_url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk"
  },
  // ===================== WEEK 7 (CHAPTER 4 MARKETING) =====================
  {
    week: "Week 7",
    week_label: "Week 07 • Ch.4",
    code: "GEN G119",
    status_badge: "✅ Chapter 4 — تم الانتهاء من كويز 4",
    lectures: "Lecture Slides 4 (Chapter 4: Managing Marketing Information to Gain Customer Insights)",
    slides_url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk",
    lecture_extra_pills: [
      { ico: "📄", text: "ملخص الشابتر الرابع (Chapter 4 Summary)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" }
    ],
    sheet: "Test Bank CH 4 (بنك أسئلة الشابتر الرابع — 125 سؤال موضوعي)",
    sheet_url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk",
    sheet_label: "ملف Test Bank CH 4",
    solution_url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk",
    solution_label: "Chapter 4 Summary (الملخص)",
    sheet_note: "شامل الـ 125 سؤال الموضوعي (100 MCQ + 25 True/False) في الـ Test Bank بتاع شابتر 4.",
    practice: "تدريب ومراجعة على بنك أسئلة Chapter 4 من خلال المحاكي التفاعلي.",
    playlists: [
      { title: "🎮 محاكي Test Bank الماركتنج التفاعلي (Chapter 4 — 125 سؤال)", url: "javascript:openMarketingQuiz4Modal()", note: "متاح بوضع التدريب بالتصحيح الفوري أو نموذج اختبار سريع." }
    ],
    summaries: [
      { title: "Lecture Slides 4 (سلايدات المحاضرة الرابعة — Chapter 4)", url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk" },
      { title: "Test Bank CH 4 (بنك أسئلة الشابتر الرابع المباشر)", url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk" },
      { title: "Chapter 4 Summary (ملخص الشابتر الرابع)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" }
    ],
    important_notes: [
      "📘 محتوى Chapter 4: Managing Marketing Information to Gain Customer Insights (MIS، Internal Databases، Marketing Intelligence، Primary vs Secondary Data، Exploratory / Descriptive / Causal Research، CRM).",
      "🎯 للمراجعة في أي وقت: تقدر تفتح الملخص والسلايدز، أو تتدرب على الـ 125 سؤال في المحاكي التفاعلي بالتصحيح الفوري."
    ],
    summary_title: "Chapter 4 Summary + Test Bank CH 4 + Lecture Slides 4",
    summary_url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk"
  }
]);

// Announcements
DEFAULT_NOTIFICATIONS.push(...[
  {
    id: "notif-mth-guide-update",
    date: "30 Oct 2026",
    tag: "MTH G102 • Linear & Integration",
    title: "📐 تحديث شامل لماتيريال الماث (الـ Linear Algebra والـ Integration) ونظام الميد",
    body: "• نزل جايد الأسابيع كامل من Week 1 لـ Week 5 (Double & Triple Integrals + Linear Algebra Lec 1 & 2).\n• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي وتشوف حل الـ assignment ومذاكرتك وتدي بونص!\n• الميد من 30 درجة (15 Integration كله MCQ لغاية الـ Triple قبل الـ applications في مستوى الـ practice quiz على LectraHub + 15 Linear شامل كل حاجة د. لوسي بتقولها في المحاضرة).",
    actions: [
      { label: "📖 جايد الأسابيع", action: "openGuideWeek('Week 5', 'MTH G102')" },
      { label: "🔗 كل لينكات الماث", action: "openCourseLinksModal('MTH G102')" }
    ]
  },
  {
    id: "notif-emc-quiz-1",
    date: "28 Oct 2026",
    tag: "EMC G101 • Quiz 1",
    title: "⚡ كويز 1 ديناميكا — الأربعاء 28 أكتوبر",
    body: "📍 مدرج 7104-360 • الأربعاء 28 أكتوبر 2026 (ميعاد المحاضرة 2:00 م)\nالمحتوى المقرر: Chapter 1 (CG & MOI) + Chapter 2 (Plane Kinematics of Rigid Bodies).",
    actions: [
      { label: "🎯 تفاصيل الكويز", action: "openOfficialExamModal('emc-quiz-1')" },
      { label: "📚 دليل المذاكرة", action: "openQuizPrepGuide('emc-quiz-1')" }
    ]
  },
  {
    id: "notif-epe-assign-2",
    date: "22 Oct 2026",
    tag: "EPE G113 • Assignment 2 (منتهي)",
    title: "🚨 تسليم Assignment 2 (EPE G113) — [منتهي / Expired]",
    body: "📍 انتهت فترة التسليم الرسمي لـ Assignment 2 بنهاية يوم الخميس 22 أكتوبر 2026.\nالملف والحل النموذجي متاحان على الدرايف للرجوع إليهما.",
    actions: [
      { label: "📄 فتح ملف الأسينمنت", action: "window.open('https://drive.google.com/file/d/1sk39paE42hm7TO-I1t6XfnKKt4Bw50gl/view?usp=drivesdk', '_blank')" },
      { label: "✅ فتح الحل النموذجي", action: "window.open('https://drive.google.com/file/d/1Fb-jlC3OuiCCUsUGG6oqd5cxZMuT_m1_/view?usp=drivesdk', '_blank')" }
    ]
  },
  {
    id: "notif-mdp-quiz-1",
    date: "20 Oct 2026",
    tag: "MDP G121 • Quiz 1 (منتهي)",
    title: "⚡ Quiz 1 — Crystal Structure — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 1 ماتيريل يوم الثلاثاء 20 أكتوبر 2026 بمدرج 7104. سلايدات السكشن وحلول امتحانات السنة السابقة متاحة للأرشيف.",
    actions: [
      { label: "📘 Tutorial Slides", action: "window.open('https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk', '_blank')" },
      { label: "📝 Quiz 25/26 + الحل", action: "window.open('https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr', '_blank')" },
      { label: "📂 Assignment 25/26", action: "window.open('https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP', '_blank')" }
    ]
  },
  {
    id: "notif-epe-quiz-1",
    date: "27 Oct 2026",
    tag: "EPE G113 • Quiz 1 (منتهي)",
    title: "⚡ كويز 1 كهربية (Circuit Analysis) — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 1 كهربية يوم الثلاثاء 27 أكتوبر 2026. مصادر المذاكرة (شيت الطرق، ملخص التركات، أسئلة المرجع، والكويزات السابقة) متاحة في دليل الكويز وجايد الأسبوع السادس.",
    actions: [
      { label: "📚 دليل الكويز والمصادر", action: "openQuizPrepGuide('epe-quiz-1')" },
      { label: "📖 جايد الأسبوع السادس", action: "openGuideWeek('Week 6', 'EPE G113')" }
    ]
  },
  {
    id: "notif-gen-quiz-2",
    date: "25 Oct 2026",
    tag: "GEN G119 • Quiz 2 (منتهي)",
    title: "Marketing Quiz 2 (Chapter 2) — [منتهي / Expired]",
    body: "📍 تم الانتهاء من كويز 2 ماركتنج يوم الأحد 25 أكتوبر. بنك الأسئلة والمحاكي التفاعلي لسه متاحين للمراجعة قبل الميد.",
    actions: [
      { label: "🎮 محاكي كويز 2", action: "openMarketingQuiz2Modal()" }
    ]
  },
  {
    id: "ann-the-1",
    date: "5 Oct 2026",
    tag: "EMC G101",
    title: "Take-Home Exam 1 — Model P200",
    body: "امتحان الـ Take-Home الأول في الديناميكا متاح الآن، موعد التسليم الجمعة 9 أكتوبر الساعة 7:00 مساءً مع بونص 10% للتسليم المبكر."
  },
  { 
    id: "ann-01", 
    date: "8 Sep 2026", 
    tag: "Batch 30", 
    title: "Welcome to Mechanical Engineering (Batch 30)", 
    body: "Fall Semester timetable is active. Lectures commence Saturday, 19 September 2026." 
  }
]);

// Files and videos of a course, by group
Object.assign(COURSE_CUSTOM_LINKS, {
  "EMC G101": {
    title: "⚡ روابط ومصادر د. سمير هديمة المعتمدة",
    desc: "جميع الروابط، الفورمز، درايف المحاضرات، وشيتات المتابعة المعتمدة لمادة الديناميكا (Plane Dynamics 100) لدفعة 30 ❤️",
    sheets: [
      { title: "📁 فولدر درايف دكتور سمير الرسمي للمادة", url: "https://drive.google.com/drive/folders/1n9oTRCo6iE-k-MLe4rCGgVSnjuwtG1h_" },
      { title: "📚 فولدر محاضرات الـ PDF وشيتات التمارين", url: "https://drive.google.com/drive/folders/1fbGTWzv6phQayo0PzQAxfRg7v1kyk5_Y" },
      { title: "📝 رابط تسجيل بيانات أعمال السنة (فورم الموقع الرسمي)", url: "https://sites.google.com/eng.cu.edu.eg/planedynamics100" },
      { title: "📨 فورم طلب إعادة إرسال الامتحانات (THE) بأي وقت", url: "https://docs.google.com/forms/d/1DShk2ahQ0otap45Flo6RJbmlKzP4ScgKMfFRXnBAmO8/viewform?edit_requested=true" },
      { title: "📊 شيت متابعة أعمال السنة والدرجات الرسمية", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo" },
      { title: "📅 جدول ومواعيد المحاضرات بالتفصيل", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=807310814" },
      { title: "❓ شيت الأسئلة والاستفسارات الخاصة بالكورس", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=1442330133" },
      { title: "📋 شيت الإكسيل المجمع لكل روابط الكورس", url: "https://docs.google.com/spreadsheets/d/1vku_hv5X-4PMdHoPBlQ80XnTKzqsdp6GZdKIYh2fWbo/edit#gid=534482259" }
    ],
    social: [
      { title: "👥 جروب الفيسبوك الرسمي للمادة (MECN100)", url: "https://www.facebook.com/groups/138903046461531/" }
    ],
    videos: [
      { title: "🎬 شرح محاضرات الديناميكا يوتيوب — د. سمير هديمه", url: "https://www.youtube.com/playlist?list=PLYbUaz7Vj6gQPsCYu-Tao-RDAZQ3z_vEh" },
      { title: "🎬 فيديوهات سكاشن وتمارين — م. أحمد فوزي", url: "https://youtu.be/nDf__oCzpK8?t=0" },
      { title: "🎬 شرح سكاشن وحل مسائل — م. إنجي عبد الهادي", url: "https://www.youtube.com/playlist?list=PLSRWGfn5iCH9hwKUQfbIjGAFyruE6IsCA" }
    ]
  },
  "MTH G102": {
    title: "📐 كل روابط وماتيريال الـ Linear Algebra & Integration",
    desc: "تجميعة شاملة لكل ملفات المحاضرات، الشيتات، سبورات السكشن، الماتيريال المجمع، وفيديوهات الشرح وحل الشيتات لمادة الماث (MTH G102) ❤️",
    sheetsTitle: "📚 ملفات المحاضرات والشيتات والسبورات (Linear & Integration)",
    sheets: [
      { title: "📁 درايف الدفعة الرئيسي لمادة الماث", url: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD" },
      { title: "📋 Section Boards (الـ Boards بتاعت السكشن كل أسبوع — د. سارة)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "📄 مراجعة الـ Matrices من د. لوسي (مهم تتقري قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "📘 Linear Algebra Lec. 1 — Dr. Lucy PDF", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "📝 Linear Algebra Sheet 1 (Revision — مش هيتسلم)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "📘 Linear Algebra Lec. 2 — Vector Spaces & Subspaces (Dr. Lucy)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "📝 Assignment 2 — Vector Spaces (المطلوب: 1-11، 16ii، 19-24)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "📒 Notes د. أحمد عصام (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "📒 Notes د. نبيلة (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "📚 Lectures & Sections (لينكات محاضرات وسكاشن اللينير من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "📂 Sheets (Other Departments — شيتات أقسام تانية للينير)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "📂 Notes (Other Departments — نوتس أقسام تانية للينير)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "📘 Integration Lec. 1 Slides — Double Integrals (Part 1)", url: "https://drive.google.com/drive/folders/1WCbR1VLo8sUZ_x58Of08lW71aq5Ht9z8" },
      { title: "📝 Integration Sheet 1 & Assignment 1", url: "https://drive.google.com/drive/folders/1z47GRFcIBjHRVF7DKk5eBq-aUIWJv3j0" },
      { title: "📘 Integration Lec. 2 Slides — Polar Regions + Applications", url: "https://drive.google.com/file/d/1IxaAIvGE0t4ysmkjteIsfPXMAZHJOBgY/view?usp=drivesdk" },
      { title: "📝 Integration Sheet 2 & Assignment 2", url: "https://drive.google.com/drive/folders/19hZKh8cS5TjO4l0RpP5lFuxBabD98xjV" },
      { title: "✅ Solved Problems By Dr. Ahmed (Double Integrals)", url: "https://drive.google.com/drive/folders/1kKt7qJh3AtBWpXIWd1EuTtHlsuNvmH-N" },
      { title: "📘 Integration Lec. 3 Slides — Triple Integrals", url: "https://drive.google.com/file/d/1WMinLYkB2MufXbRGEIMaWb7RpO-aFcoI/view?usp=drivesdk" },
      { title: "📝 Integration Sheet 3 & Assignment 3", url: "https://drive.google.com/drive/folders/1rSzLpNFrfMowDXk_LmRi6rvEIaj50DfI" },
      { title: "✅ Solved Problems By Dr. Ahmed (Triple Integrals)", url: "https://drive.google.com/file/d/1T7Zpi2nwnzpuXCdauxkCZukg9xh5OkfX/view?usp=drivesdk" },
      { title: "📒 Integration Notes (ملخصات ونوتس التكامل)", url: "https://drive.google.com/drive/folders/1DDpbyWJji6Y1kazpLp_0GdmjcwjrMYIx" }
    ],
    social: [],
    videos: [
      { title: "🤍 فيديوهات زميلكم مهاب لشرح وحل أسئلة الـ Sheet والـ Assignment", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" },
      { title: "🎬 م. عمار ياسر — Double Integrals Part 1 (الفيديو للآخر)", url: "https://youtu.be/IfuyRoFzthk?si=a71lDUGo6x5WT_36" },
      { title: "🎬 م. عمار ياسر — تحويلات الـ coordinates (مهمة جداً من calc2)", url: "https://youtu.be/ndfc1-8hWuI?si=mTeyC2VR8GjKw6oW" },
      { title: "🎬 م. عمار ياسر — Polar regions (Double Integrals Part 2)", url: "https://youtu.be/QDhYk9H45NU?si=wno0MdzjRioiUxn5" },
      { title: "🎬 م. عمار ياسر — Double Integrals Applications", url: "https://youtu.be/j6eAM5iBsIw?si=DVE7LnWR4YTDNMpC" },
      { title: "🎬 م. عمار ياسر — Triple integrals", url: "https://youtu.be/GZdX5oC2-ao?si=Hc0YaCaPAz1J8Ck-" },
      { title: "🎬 م. عمار ياسر — Triple integrals Applications", url: "https://youtu.be/WKqhfOQqlsc?si=vEq1ZXLXlzCFrEfX" },
      { title: "🎬 م. أحمد المغربي — Double Integrals (الفيديو الأول للآخر)", url: "https://youtu.be/VlDgu4dylLU?si=KHdffO0btzRircFE" },
      { title: "🎬 م. أحمد المغربي — Double Integrals (الفيديو التاني: لـ 30:45 Lec1 ومن 30:45 Lec2 بدون mass/CG)", url: "https://youtu.be/8ANactIJ6Sk?si=6qaK7EO2R-LSh9BB" },
      { title: "🎬 م. أحمد المغربي — Triple Integrals (الـ moment of inertia في الـ applications مش معانا)", url: "https://youtu.be/PCabbIgzCFc?si=oBs-Nsh75EyEnB-f" },
      { title: "🎬 قائمة جبر خطي — د. أحمد عصام", url: "https://youtube.com/playlist?list=PLPAM-Io7zvPrGUSNKLNgSpSFhgGxiXexz&si=4jvfWlMZaTa4_vLb" },
      { title: "🎬 قائمة جبر خطي — د. سماح", url: "https://youtube.com/playlist?list=PLm0BTSPNOKJRl_MaRhKPKb46bv2RlR-bK&si=5IMdIy3hQ5bjb-NQ" }
    ]
  },
  "EPE G113": {
    title: "⚡ كل روابط وماتيريال الهندسة الكهربية (EPE G113)",
    desc: "تجميعة شاملة لكل المحاضرات (1 لـ 7)، الشيتات بحلولها، الأسايمنتات المعدلة بحلولها، أسئلة المرجع (1 لـ 15)، الكويز بحله، وكل قوائم اليوتيوب المعتمدة ❤️",
    sheetsTitle: "📚 المحاضرات والشيتات والأسايمنتات والمرجع (DC & AC)",
    sheets: [
      { title: "📁 درايف الدفعة الرئيسي لمادة الكهربية (EPE G113)", url: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link" },
      { title: "📖 المرجع المعتمد (Reference Book — شامل DC & AC Ch 9,10,11)", url: "https://drive.google.com/file/d/1jLDeeyKMwlKTqR9qK-z9fSm9zbTymtGh/view?usp=drivesdk" },
      { title: "📚 فولدر أسئلة المرجع المحلولة (من سؤال 1 لحد 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" },
      { title: "📘 Lecture 1 Slides + Summary", url: "https://drive.google.com/file/d/1eYqdE-2HMOQRyHotKQBGmBegnZMcyoZW/view?usp=drivesdk" },
      { title: "📕 Summary of Lecture 1", url: "https://drive.google.com/file/d/15OSsv6GFMQtj6et4yHNZ_EUM__P4fA_R/view?usp=drivesdk" },
      { title: "📝 Sheet 1 + Solutions of Sheet 1", url: "https://drive.google.com/file/d/1MwqPfN9_M0FV-izQkb1BIa3Bxezcb6hM/view?usp=drivesdk" },
      { title: "📘 Lecture 2 Slides", url: "https://drive.google.com/file/d/1MASUBb7z-9mqOAarKOa4Iu-fomUtfbk_/view?usp=drivesdk" },
      { title: "📕 Summary of Lecture 2", url: "https://drive.google.com/file/d/1ah1zMzvhlGSiAHZ5BS5nUcBSoCTRBybG/view?usp=drivesdk" },
      { title: "📝 General Questions (Lec 2)", url: "https://drive.google.com/file/d/1H8pCThnlGV_FK-B5qzBeJfQlAOiwCAjq/view?usp=drivesdk" },
      { title: "📄 Assignment 1 + حله", url: "https://drive.google.com/file/d/13851Hr66Ww4z-MJB-s6ypH-Ew1l0z4YF/view?usp=drivesdk" },
      { title: "📘 Lecture 3 Slides (Nodal, Mesh, Superposition, Thevenin)", url: "https://drive.google.com/file/d/1HJUZR3zjcdc59Re0-F4Ksg6it7MZ2JNS/view?usp=drivesdk" },
      { title: "📕 Summary & Notes (Lec 3)", url: "https://drive.google.com/file/d/1oEErfHjJWfuSoyuD5QOLWpcn1p4m5jmt/view?usp=drivesdk" },
      { title: "📝 Sheet 3", url: "https://drive.google.com/file/d/1Kf1F3m-ndFnupprhlhmgabnnSw-rLXHx/view?usp=drivesdk" },
      { title: "✅ Sheet 3 Solution", url: "https://drive.google.com/file/d/1cDFS39oP-hmMJ6qhpK071HOWgCjvdJeS/view?usp=drivesdk" },
      { title: "📘 Lecture 4 & 5 Slides (Source Trans., Dependent & AC)", url: "https://drive.google.com/file/d/14CZ82e7o6QMrj7bMYQXm2jbZQhcfY0EC/view?usp=drivesdk" },
      { title: "📝 Sheet 4 (Dependent Sources — س 8,9 ملغيين، وأول سؤالين معانا)", url: "https://drive.google.com/file/d/1Y_FQ1RzwN51ssHnaPCU7yViGOV2P2FF7/view?usp=drivesdk" },
      { title: "✅ Sheet 4 Solution", url: "https://drive.google.com/file/d/1gorcd4EwqLGO1FCe7-e0un0ehVvKFHI5/view?usp=drivesdk" },
      { title: "👨‍🏫 سكشن شيت 4 من المعيد (أول سؤالين مش ملغيين)", url: "https://drive.google.com/drive/folders/1O2-pVsZVVebD9Tc0KZaFKMvOWQTStTHQ" },
      { title: "⚡ الكويز بحله (Quiz 1 + Solution)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "📘 Lecture 6 & 7 Slides (Power & Power Factor Correction)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل محاضرة الـ Power (ادعوا لزميلنا 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "📝 AC Sheet (Sheet 5 — خلصناه كله ما عدا الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "✅ Sheet 5 Solution Part 1 (لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "📂 أسايمنت 3 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "📂 أسايمنت 4 بحله (النسخة المعدلة بعد حذف الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "📁 فولدر الأسايمنتات المجمع بحلولها (1 لـ 4)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" }
    ],
    social: [],
    videos: [
      { title: "🎬 بلاي ليست م. عمار ياسر (شرح + حل أسئلة المرجع بالتفصيل)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "🎬 بلاي ليست م. محمد ماهر (شرح DC & AC وحل مسائل)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "🎬 بلاي ليست لحل الشيتات بالكامل (All Sheets Solutions)", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "🎬 بلاي ليست م. طارق البغدادي (DC Circuits)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGbtc9feafUsl1zEtxOh9YE7&si=S0U210d0GHyLVxjF" },
      { title: "🎬 بلاي ليست م. طارق البغدادي (الكورس الشامل & AC)", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "🎬 بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" },
      { title: "🎬 تصوير سكشن الخميس — الشرح", url: "https://youtu.be/RdmmDwaq6Rs?si=GRPdzrAFajZybpck" },
      { title: "🎬 تصوير سكشن الخميس — الحل", url: "https://youtu.be/dfmMVzQv7CU?si=AOfOkD4OiLI9Olqw" }
    ]
  }
});

// Quick revision of a course
Object.assign(COURSE_CAPSULES, {
  "GEN G119": {
    code: "GEN G119",
    name: "Marketing & Entrepreneurship",
    hours: "2 Credit Hours",
    grading: "• 40 درجة كويزات (6 كويزات بيتاخد أعلى 4)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "الدكتور اللي كان بيدينا د. تامر الحريري (دكتور محترم جداً وهتحبوه).\nالدكتور بيدي 6 كويزات بياخد منهم أعلى 4، والأسئلة معاك حرفياً لأنها بتيجي من الـ Test Bank بالحرف وبنفس ترتيب الاختيارات!\nالميد حوالي 60 سؤال من الـ Test Bank، والفاينال حوالي 120 سؤال نفس الكلام.\nمادة سهلة ومادة A+، محتاجة بس إنك متظلمهاش في زحمة المواد التانية ووقت مذاكرتها مش كبير خالص.",
    links: [
      { title: "🎮 محاكي الـ Test Bank التفاعلي (شامل الشباتر 1 لـ 6)", url: "javascript:openMarketingQuizArenaModal()" },
      { title: "📘 Lecture Slides 4 (سلايدات الشابتر الرابع)", url: "https://drive.google.com/file/d/1svHYllhlA_s2X-DrXVnPsLX9pL250n5c/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 4 (بنك أسئلة الشابتر الرابع)", url: "https://drive.google.com/file/d/1G-WyQeFmG1soSZ-W-EFUNfJRiJRA7mgF/view?usp=drivesdk" },
      { title: "📄 Chapter 4 Summary (ملخص الشابتر الرابع)", url: "https://drive.google.com/file/d/1v5ZJMU4SytZaqoiMUu1_PJKdh90a2eU4/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 1 (بنك أسئلة الشابتر الأول)", url: "https://drive.google.com/file/d/1EcxDGu2vcXayuRs6Ytep9kYdLgqUInRs/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 2 (بنك أسئلة الشابتر الثاني)", url: "https://drive.google.com/file/d/1G5ztFeMyJ8C4aUQYxJIvS0-kJ-fP2Bqb/view?usp=drivesdk" },
      { title: "📝 Test Bank CH 3 (بنك أسئلة الشابتر الثالث)", url: "https://drive.google.com/file/d/1EdZgdJuzTUOsbJ5hHuSyx5hq7hmnL_GO/view?usp=drivesdk" },
      { title: "📄 Chapter 2 summary (ملخص الشابتر الثاني)", url: "https://drive.google.com/file/d/1QyXqM7S4ih0xRfDPx_PAdqo95NpPO1Zm/view?usp=drivesdk" },
      { title: "📄 Chapter 3 summary (ملخص الشابتر الثالث)", url: "https://drive.google.com/file/d/1UVTPYa8LbPdw9N145aCLuxIgsu6HpdMx/view?usp=drivesdk" },
      { title: "🌐 Chapter 3 summary - translated (الملخص مترجم)", url: "https://drive.google.com/file/d/1LLXzLrGXyjHMc8UMxXnlA_soyr8-AY6l/view?usp=drivesdk" },
      { title: "📁 درايف الدفعة في مادة الماركتنج والـ References", url: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0" }
    ],
    playlists: []
  },

  "MTH G102": {
    code: "MTH G102",
    name: "Linear Algebra & Multivariable Integration",
    hours: "3 Credit Hours",
    grading: "• الميد هيبقى 30 درجة: Linear 15 & Integration 15\n• الـ Integration في الميد: كله MCQ ولغاية الـ Triple Integrals قبل الـ applications عشان متشرحتش (وفي مستوى الـ practice quiz اللي على LectraHub)\n• الـ Linear في الميد: كله مقالي أو جزء مقالي وجزء MCQ (واحتمال عدد الأسئلة متساوي يعني 5 أسئلة integration قصادها 5 Linear وهكذا)\n• أعمال السنة: د. سارة هتخلي درجات أعمال السنة على كويزين (وشيت 1 المكتوب عليه Assignment بنسبة كبيرة مش هيتسلم) + د. لوسي ممكن تدي بونص في آخر المحاضرة لما بتنادي أسماء عشوائي من الكشف وتشوف حل الـ assignment ومذاكرتك!",
    tips: "خلاصة الكلام في الماث عشان متبقاش تايه:\n1. التكامل (Integration مع د. أحمد عبد النبي): دكتور أحمد قال إن الـ integration في الميد في مستوى الـ practice quiz اللي بينزله لكل محاضرة على LectraHub (بيبقى 5 أسئلة MCQ على كل محاضرة بتحلهم وتشوف صح ولا غلط، وبعد ما بتخلص تقدر تمتحنه تاني وبيجيبلك 5 أسئلة جداد كل مرة عشان تمرن نفسك) • وزميلكم مهاب منزل فيديوهات بيشرح فيها أسئلة الشيت والـ assignment وإزاي تتحل على الدرايف (يا ريت تدعوله دعوة حلوة 🤍).\n2. الجبر الخطي (Linear Algebra مع د. لوسي ود. سارة):\n• د. لوسي في آخر المحاضرة ممكن تنادي أسماء عشوائي من كشف الأسماء وتطلب تشوف شغلهم في المادة (الـ assignment اللي بيتبعت ومذاكرتك للمادة) وقالت إنها ممكن تدي بونص على ده وأوقات ممكن تكرر الاسم في أكتر من محاضرة، فضروري تحل أول بأول!\n• محتوى الميد هو أي حاجة د. لوسي هتقولها لغاية المحاضرة اللي قبل الميد حتى لو مش متقالة في الـ Lecture Notes!\n• كل أسبوع الـ boards بتاعت السكشن بتنزل على الدرايف، ود. سارة قالت اللي عايز يحضر من اللي عليهم سكشن الخميس يقدر يحضر يوم الاتنين لغاية ما نظبط المواعيد.",
    links: [
      { title: "📁 درايف الدفعة لمادة الماث", url: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD" },
      { title: "📋 Section Boards (الـ Boards بتاعت السكشن كل أسبوع)", url: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
      { title: "📄 مراجعة الـ Matrices (د. لوسي — تتقري قبل المحاضرة)", url: "https://drive.google.com/file/d/1Vum_-i5CsaKI9UA9xAPHUNT6lPLFxiy9/view?usp=drivesdk" },
      { title: "📘 Dr. Lucy PDF — Lec. 1 (Linear Algebra)", url: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY" },
      { title: "📝 Sheet 1 (Revision — مش هيتسلم)", url: "https://drive.google.com/file/d/1upmEswq82kaeBwUVaN6uaLBsSKOf0BL7/view?usp=drivesdk" },
      { title: "📘 Dr. Lucy PDF — Lec. 2 (Vector Spaces & Subspaces)", url: "https://drive.google.com/file/d/1tpwf5iFQtUYYbysdgd6nPySvu4nR_Jam/view?usp=drivesdk" },
      { title: "📝 Assignment 2 (المطلوب: 1-11، 16ii، 19-24 بدون Basis/Dim/Span)", url: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk" },
      { title: "📒 Notes د. أحمد عصام (Lecture 2 - Lecture 3)", url: "https://drive.google.com/drive/folders/146HDk9CbIz3KkN32koT77z829iJX-5Rq" },
      { title: "📒 Notes د. نبيلة (Lec. 2)", url: "https://drive.google.com/drive/folders/1K6d_p8vZ_nnDecvOx-qUVQRGSGQCD-H2" },
      { title: "📚 Lectures & Sections (ماتيريال مجمع للينير من أكتر من دكتور ومعيد)", url: "https://docs.google.com/document/d/1amjERn4hxxXyRtCzcF8shwyA9T3JiqE-AR5bcDqB2Bs/edit?usp=drivesdk" },
      { title: "📂 Sheets (Other Departments — شيتات أقسام تانية)", url: "https://drive.google.com/drive/folders/1VoWn26amBqIVtbHLHPU7Y6smEvMtZw1u" },
      { title: "📂 Notes (Other Departments — نوتس أقسام تانية)", url: "https://drive.google.com/drive/folders/1dtDpjRWhw3eykJYYhFOoqYE6lSl8PJSP" },
      { title: "🤍 فيديوهات حل الشيت والأسينمنت (زميلكم مهاب)", url: "https://drive.google.com/drive/folders/1ANvdKm4sinMPUX3E19Z7rmMD4M_j4d8m" }
    ],
    playlists: [
      { title: "🎬 جبر خطي — د. أحمد عصام (الأفضل لحفظ سيستم الحل)", url: "https://youtube.com/playlist?list=PLPAM-Io7zvPrGUSNKLNgSpSFhgGxiXexz&si=4jvfWlMZaTa4_vLb" },
      { title: "🎬 جبر خطي — د. سماح (الأفضل لفهم الـ Concepts)", url: "https://youtube.com/playlist?list=PLm0BTSPNOKJRl_MaRhKPKb46bv2RlR-bK&si=5IMdIy3hQ5bjb-NQ" },
      { title: "🎬 تكامل متعدد — سكاشن م. باسم", url: "https://youtube.com/playlist?list=PLMgw9qylvawgvPycR_kCxQV69oVBL1nfE&si=FwJb50mY-rE0DW4p" },
      { title: "🎬 تكامل متعدد — قناة م. أحمد المغربي", url: "https://youtube.com/playlist?list=PLdlvqNEtwNjpdMGBxLju2472aqK09shpE&si=4FsMR5X5ZEi2fkdm" }
    ]
  },

  "MDP G111": {
    code: "MDP G111",
    name: "Computer-Aided Mechanical Drafting (SolidWorks)",
    hours: "3 Credit Hours",
    grading: "• 40 درجة Classwork (سكاشن ورسم وتكليفات أسبوعية)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "المادة لا تعتمد على الرسم (كدراسة) إطلاقاً، المهم تكون فاهم إن ده هو الـ thickness بتاع ده وهكذا.\nكان بيدرسها د. مصطفى رشاد ود. عصام الجداوي، مش بيدققوا في الحضور بس بيقولوا كلام مهم في المحاضرة.\nفي الميد والفاينال بيطلب منك ترسم بماتريال معينة ويطلب الوزن، فلو راسم غلط الوزن مش هيطلع.\nمع البرنامج فيه جزء نظري مهم وعليه جزء مش قليل من الدرجة (المسامير والقلاووظ والسوست والـ keys والـ bearing)، ومفيش مصادر للنظري غير المحاضرة لأن المنهج بيتغير كل سنة.",
    links: [
      { title: "📁 درايف الدفعة لمادة السوليد", url: "https://drive.google.com/drive/folders/1fgyiZxQNzmAxajlpDtk0_RvijbvnlJf-" },
      { title: "📥 ملف اختصارات وتركات السوليد المعتمد (PDF)", url: "https://drive.google.com/file/d/1L3sQoOHH1M2o57PDNMIqmAp0c1gEEOrD/view?usp=drivesdk" },
      { title: "📖 كتاب رسم طيران (جه منه أغلب رسومات الامتحانات)", url: "https://drive.google.com/file/d/1fxMIKQySXbeZibpLqv_E_FEIb6AR-Q7v/view?usp=drivesdk" },
      { title: "📖 كتاب الرسم الميكانيكي (جه منه أغلب السكاشن)", url: "https://drive.google.com/file/d/1NuP1NAaLXCJ64rz3T9lrCTgDMe-sZvrV/view?usp=drivesdk" }
    ],
    playlists: [
      { title: "🎬 كورس تعليم SolidWorks (عربي)", url: "https://youtube.com/playlist?list=PLAAyGuHqGArb8PA0rz67umpZxo62YN6LJ&si=BZ26lY7_tPsE7-ZC" },
      { title: "🎬 كورس تعليم SolidWorks (إنجليزي)", url: "https://www.youtube.com/playlist?list=PLCyNBva9d5vc" }
    ]
  },

  "MDP G121": {
    code: "MDP G121",
    name: "Materials Science",
    hours: "3 Credit Hours",
    grading: "• 10 درجات أساينمنت (2 assignments كل واحد 5 درجات)\n• 15 درجة كويزات (4 كويزات بيتاخد أعلى 3، كل كويز 5 درجات مع دروب لأقل واحد)\n• 15 درجة لابات (تقريرين كل لاب 7.5 درجة، واللاب الثالث في الآخر معليهوش درجات)\n• 20 درجة ميدتيرم\n• 40 درجة فاينال",
    tips: "توزيعة درجات الماتيريال المعتمدة (دفعة 30):\nالمعيد أكد: 10 درجات أساينمنت + 15 درجة كويزات (اتفقنا على 4 كويزات يسيب أعلى 3 ويسقط الأقل) + 15 درجة ريبورتات لابات + 20 ميد + 40 فاينال.\nبيدخل اتنين دكاترة:\n1. د. إيهاب: احضروا شرحه كويس، بيتكلم عن Atomic structure و الـ stress strain curve (بيجي عليه سؤال في الميد)، والشيت كافي جداً.\n2. د. ممدوح: الـ Phase diagrams والـ Eutectic system.\n⚠️ تنبيه هام: جزء الـ Crystal Structure في المحاضرة 3 مهم للغاية وعليه كويز وأساينمنت.",
    links: [
      { title: "⚡ مصادر وخطة كويز 1 الرسمي (Crystal Structure - 5 درجات)", url: "https://drive.google.com/file/d/1Y5_Qf5AIDxCfrk-3xMhINI9qyEO-IDTc/view?usp=drivesdk" },
      { title: "📝 كويز ماتيريل السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1-yeXybwOFT1tQPo8-oVQXAfYAlcpnprr" },
      { title: "📂 أسينمنت ماتيريل السنة اللي فاتت 2025/2026 + الحلول", url: "https://drive.google.com/drive/folders/1qmlZ4WhUtwsi6PkgXexuX_5jPVpy0UkP" },
      { title: "⚡ آلة حاسبة تفاعلية: رسم واستنتاج Miller Indices [uvw] & (hkl)", url: "crystal-tool.html", badge: "Interactive Tool 🛠️" },
      { title: "📁 درايف الدفعة لمادة الماتيريال والريبورتات", url: "https://drive.google.com/drive/folders/1dcN5VGCVifVn72FodQQ2d4xLeevAE5JO" }
    ],
    playlists: [
      { title: "🎬 م. هدى — سكاشن وشرح الماتيريال", url: "https://youtube.com/playlist?list=PLI7VNGlXyvOHtx_bD5d_unASYKDluSkZ9&si=gsd9-clXjTjro0vD" },
      { title: "🎬 م. باسل نصر — شرح علم المواد (Materials Science)", url: "https://youtube.com/playlist?list=PLG0Nc6SlnERcoCce2MwxncKIVo0VpiJIe&si=VF1ah5xcD2-a0jZv" }
    ]
  },

  "EPE G113": {
    code: "EPE G113",
    name: "Electrical & Electronics Engineering (EPE I)",
    hours: "3 Credit Hours",
    grading: "• 50 درجة فاينال\n• 20 درجة ميدتيرم\n• 30 درجة أعمال سنة (Classwork — كويزات وأسايمنتات)",
    tips: "خلاصة الكهربية وتنبيهات المنهج المهمة:\n• جزء Norton ملغي من علينا تماماً.\n• مش بيجي Dependent Source في أسئلة Thevenin أو Superposition.\n• في شيت 4: الأسئلة 8 و 9 ملغية من المنهج تماماً، إنما أول سؤالين (1 و 2) مش ملغيين والمعيد نزلهم في سكشن شيت 4.\n• أسايمنت 3 و 4 اتعدلوا واتشالت منهم الأسئلة الملغية اللي مش علينا — حل الأسايمنتات بإيدك من غير نقل ومهم جداً تراجع الكويز بحله وتعرف غلطاتك!\n• في الـ AC: خلصنا لحد الباور والباور كوريكشن (شابتر 9 و 10 و 11 في المرجع، وأسئلة الريفرنس لحد س15) وخلصنا شيت الـ AC كله ولسه فاضل بس الـ 3-Phase.",
    links: [
      { title: "📁 درايف الدفعة لمادة الهندسة الكهربية (EPE I)", url: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link" },
      { title: "📘 سلايدات الباور والباور كوريكشن (Lec 6 & 7)", url: "https://drive.google.com/file/d/1Ja_4jcviR-iSmEnTIxyXXO4ClH19zp0n/view?usp=drivesdk" },
      { title: "🎙️ تسجيل محاضرة الـ Power (ادعوا لزميلنا 🤍)", url: "https://drive.google.com/file/d/15lfmypi8Y3NTSVKzYTPTLLsa0ZEzxHbm/view?usp=sharing" },
      { title: "📝 AC Sheet (Sheet 5 — خلصناه كله ما عدا الـ 3-Phase)", url: "https://drive.google.com/file/d/17L1AhBnf0lL-ge_WUpZ1VbWQR470opsd/view?usp=drivesdk" },
      { title: "✅ Sheet 5 Solution Part 1 (لحد سؤال 17)", url: "https://drive.google.com/file/d/13IRRrXByrZBntA4CA3a1YynkSuwDhRsb/view?usp=drivesdk" },
      { title: "📂 أسايمنت 3 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1DW7vf_mHZHH1FLofi46iyu0LY8d5vnzz" },
      { title: "📂 أسايمنت 4 بحله (معدل بدون الملغي)", url: "https://drive.google.com/drive/folders/1Vtpr8LKxHFmHNz57FKYoZpbQS3njdwbF" },
      { title: "📁 فولدر الأسايمنتات المجمع (1 لـ 4 بحلهم)", url: "https://drive.google.com/drive/folders/1-S_s5eo24Qc4HSlwVQl2VOPWWiDVu6S6" },
      { title: "⚡ الكويز بحله (Quiz 1 + Solution)", url: "https://drive.google.com/file/d/1t3PT5owfz7FMHLtX9bvnSNw1hEmqabBd/view?usp=drivesdk" },
      { title: "📚 أسئلة المرجع المحلولة (من 1 لحد 15)", url: "https://drive.google.com/drive/folders/1Bv95fwz7Uw0DpBGCGslyl5UCjZvpXxq_" }
    ],
    playlists: [
      { title: "🎬 بلاي ليست م. عمار ياسر (شرح + حل أسئلة المرجع)", url: "https://youtube.com/playlist?list=PLsx3PTmWiODC0g-tdKoz5DE4dOZhTvuzj&si=nlm30sMM1-z7Ynam" },
      { title: "🎬 بلاي ليست م. محمد ماهر (شرح الكهربية DC & AC)", url: "https://www.youtube.com/playlist?list=PLm877Wx3hfJ37R7tf8KaLhYXBrKtCLjzy" },
      { title: "🎬 بلاي ليست لحل الشيتات بالكامل", url: "https://youtube.com/playlist?list=PL9K58DWEvoKDDyHOI5lttSoMP_WcHLreU&si=ODA31SyRyfoOOLW5" },
      { title: "🎬 بلاي ليست م. طارق البغدادي", url: "https://youtube.com/playlist?list=PLJHkuo98VFGZPKHD2m1HccJgekI505sSE&si=LeVXaCogfGRd6PnI" },
      { title: "🎬 بلاي ليست م. عبدالرحمن فرغلي", url: "https://youtube.com/playlist?list=PLUSE6w0Kh7fKLEM_b7rEaUUXOS0RzDsyn&si=zJbenabiLirEZpx9" }
    ]
  },

  "EMC G101": {
    code: "EMC G101",
    name: "Dynamics of Rigid Bodies",
    hours: "3 Credit Hours",
    grading: "• 40 درجة فاينال\n• 20 درجة ميدتيرم\n• 30 درجة كويزين (أعلى كويز 20 والتاني 10)\n• 10 درجات Take Home Exam (THE)",
    tips: "دكتور سمير أبو هديمة متعاون جداً وبيحب الحضور وأي سؤال في المحاضرة عليه بونص.\nالـ Take Home Exam بيبقوا 9 امتحانات، بيتسلم كل جمعة واحد، لو اتأخرت بتاخد ماينص ولو سلمت بدري بتاخد بونص.",
    links: [
      { title: "📁 درايف الدفعة لمادة الديناميكا الشامل", url: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT" }
    ],
    playlists: [
      { title: "🎬 سكاشن م. أحمد فوزي", url: "https://youtube.com/playlist?list=PLO2pEkARUG7gJgjD7oF0u6nv_dhE-y36I&si=2Rf_nz5QBlo_5ZgP" },
      { title: "🎬 سكاشن م. إنجي عبد الهادي", url: "https://www.youtube.com/playlist?list=PLSRWGfn5iCH9hwKUQfbIjGAFyruE6IsCA&si=pzp_Hxt5UixgwWMq" }
    ]
  }
});

// Drive folders of a course
Object.assign(DRIVE_DATA, {
  "MTH G102": { folder: "https://drive.google.com/drive/folders/1MVpos5NHkVElYILFX3dTQv4s0fFBmdzD", lectures: "https://drive.google.com/drive/folders/1ddsnJx-apXNVKtCY8JuD-VzqlLGIaZfY", sheets: "https://drive.google.com/file/d/14wOaVsWYTzE8OvTcqbj0PTBwjE3huVmH/view?usp=drivesdk", exams: "https://drive.google.com/drive/folders/1lh2x9is9hqA1ZKzIUQn87ip3DCOc4xvd" },
  "EMC G101": { folder: "https://drive.google.com/drive/folders/1bjTVuMUlmMKDoSShmYnRBju3HtglV6zT", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "MDP G111": { folder: "https://drive.google.com/drive/folders/1fgyiZxQNzmAxajlpDtk0_RvijbvnlJf-", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "MDP G121": { folder: "https://drive.google.com/drive/folders/1dcN5VGCVifVn72FodQQ2d4xLeevAE5JO", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "EPE G113": { folder: "https://drive.google.com/drive/folders/1pk7PS5s3qRAOu6YTNvZoOaBziQoBhtVz?usp=drive_link", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE },
  "GEN G119": { folder: "https://drive.google.com/drive/folders/1BacoA3K8UZ8Jfg_nkGlXrXNn3eQPO4h0", lectures: MAIN_SEMESTER_DRIVE, sheets: MAIN_SEMESTER_DRIVE, exams: MAIN_SEMESTER_DRIVE }
});
