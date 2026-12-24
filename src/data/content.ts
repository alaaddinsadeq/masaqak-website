import type { Lang } from './site';

export type ServiceSlug = 'admissions' | 'consultancy' | 'student-services';

export interface ServiceContent {
  slug: ServiceSlug;
  route: string;
  number: string;
  title: string;
  shortLine: string;
  summary: string;
  imageKey: 'documents' | 'advising' | 'studentLife';
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  introHeading: string;
  introBody: string;
  includesHeading: string;
  includes: string[];
  forWhoHeading: string;
  forWho: string[];
  prepareHeading: string;
  prepareNote: string;
  prepareItems: string[];
  disclaimer: string;
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface LocalizedContent {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  brandName: string;
  brandSubtitle: string;
  tagline: string;
  skipToContent: string;
  languageSwitchLabel: string;
  languageSwitchAria: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  nav: {
    home: string;
    about: string;
    services: string;
    faq: string;
    contact: string;
    cta: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    faqTitle: string;
    faqDescription: string;
    contactTitle: string;
    contactDescription: string;
    privacyTitle: string;
    privacyDescription: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroLogoCaption: string;
    introEyebrow: string;
    introHeading: string;
    introBody: string;
    introLinkLabel: string;
    introImageAlt: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesIntro: string;
    servicesExploreLabel: string;
    servicesAllLabel: string;
    processEyebrow: string;
    processHeading: string;
    processSubtitle: string;
    decisionEyebrow: string;
    decisionHeading: string;
    decisionBody: string;
    decisionPoints: string[];
    decisionCta: string;
    meaningHeading: string;
    meaningBody: string;
    meaningLink: string;
    finalCtaHeading: string;
    finalCtaBody: string;
    finalCtaPrimary: string;
    finalCtaSecondary: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    storyHeading: string;
    storyParagraphs: string[];
    logoMeaningEyebrow: string;
    logoMeaningHeading: string;
    logoMeaningPoints: ValueItem[];
    voiceEyebrow: string;
    voiceHeading: string;
    voiceLead: string;
    weSayTitle: string;
    weSayItems: string[];
    weAvoidTitle: string;
    weAvoidItems: string[];
    imageAlt: string;
    ctaHeading: string;
    ctaBody: string;
    ctaLabel: string;
  };
  servicesOverview: {
    eyebrow: string;
    title: string;
    lead: string;
    scopeNote: string;
    viewDetailsLabel: string;
    ctaHeading: string;
    ctaBody: string;
    ctaLabel: string;
  };
  processSteps: StepItem[];
  services: Record<ServiceSlug, ServiceContent>;
  faq: {
    eyebrow: string;
    title: string;
    lead: string;
    items: FaqItem[];
    ctaHeading: string;
    ctaBody: string;
    ctaLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    startInfoHeading: string;
    startInfoIntro: string;
    startInfoItems: string[];
    channelsHeading: string;
    whatsappLabel: string;
    emailLabel: string;
    phoneLabel: string;
    socialsLabel: string;
    channelsPendingNote: string;
    externalNotice: string;
    formHeading: string;
    formIntro: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      levelLabel: string;
      levelPlaceholder: string;
      levelOptions: string[];
      majorLabel: string;
      majorPlaceholder: string;
      serviceLabel: string;
      serviceOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
    };
    errors: {
      nameRequired: string;
      levelRequired: string;
      majorRequired: string;
    };
    actions: {
      prepareMessage: string;
      openWhatsApp: string;
      openEmail: string;
      copyMessage: string;
      copied: string;
    };
    previewLabel: string;
    privacyHint: string;
    privacyLinkLabel: string;
    messageGreeting: string;
    messageLabels: {
      name: string;
      level: string;
      major: string;
      service: string;
      notes: string;
    };
    emailSubjectPrefix: string;
    noBackendDisclosure: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    lead: string;
    sections: { heading: string; paragraphs: string[] }[];
    backToContact: string;
  };
  footer: {
    aboutLine: string;
    navHeading: string;
    servicesHeading: string;
    connectHeading: string;
    privacyLink: string;
    locationLabel: string;
    contactPendingShort: string;
    copyright: string;
    backToTop: string;
  };
  breadcrumbs: {
    home: string;
    about: string;
    services: string;
    faq: string;
    contact: string;
    privacy: string;
  };
}

export const CONTENT: Record<Lang, LocalizedContent> = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    brandName: 'مساقك',
    brandSubtitle: 'للخدمات والاستشارات الطلابية',
    tagline: 'مساقك يبدأ هنا',
    skipToContent: 'تجاوز إلى المحتوى الرئيسي',
    languageSwitchLabel: 'English',
    languageSwitchAria: 'Switch language to English',
    openMenuLabel: 'فتح القائمة',
    closeMenuLabel: 'إغلاق القائمة',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      faq: 'أسئلة شائعة',
      contact: 'تواصل معنا',
      cta: 'ابدأ رحلتك',
    },
    seo: {
      defaultTitle: 'مساقك | خدمات واستشارات طلابية في ماليزيا',
      defaultDescription:
        'مساقك مكتب للخدمات والاستشارات الطلابية في ماليزيا. نساعدك في اختيار التخصص والجامعة، وتجهيز ملف القبول والتسجيل، ومعاملاتك خلال الدراسة بوضوح.',
      homeTitle: 'مساقك يبدأ هنا | خدمات واستشارات طلابية في ماليزيا',
      homeDescription:
        'مساقك مكتب للخدمات والاستشارات الطلابية في ماليزيا. نساعدك في اختيار التخصص والجامعة، وفي القبول والتسجيل، وفي معاملاتك الدراسية خطوة بخطوة.',
      aboutTitle: 'من نحن | مساقك للخدمات والاستشارات الطلابية',
      aboutDescription:
        'تعرّف على مساقك في ماليزيا، وقصة الاسم والشعار، وأسلوبنا الواضح والقريب في مرافقة الطلاب عند اختيار التخصص والتقديم للجامعات.',
      servicesTitle: 'خدماتنا | القبول والتسجيل والاستشارات والخدمات الطلابية في ماليزيا',
      servicesDescription:
        'ثلاث خدمات متكاملة للطلاب في ماليزيا: القبول والتسجيل الجامعي، الاستشارات الطلابية لاختيار التخصص والجامعة، والخدمات الطلابية خلال الدراسة.',
      faqTitle: 'أسئلة شائعة | مساقك للخدمات الطلابية في ماليزيا',
      faqDescription:
        'إجابات واضحة ومباشرة عن طريقة عمل مساقك، وخطوات البدء في الاستشارة أو التقديم للجامعات في ماليزيا، وما الذي تحتاج مشاركته في البداية.',
      contactTitle: 'تواصل معنا | ابدأ استفسارك مع مساقك',
      contactDescription:
        'جهّز رسالتك الأولى لمساقك بسهولة: أرسل لنا اسمك ومرحلتك الدراسية والتخصص الذي تفكر فيه لنبدأ معك من هناك.',
      privacyTitle: 'الخصوصية | مساقك',
      privacyDescription:
        'كيف يتعامل هذا الموقع مع البيانات عند تجهيز رسالة الاستفسار، دون حفظ بياناتك في قاعدة بيانات أو تتبّع غير ضروري.',
    },
    home: {
      heroEyebrow: 'مكتب الخدمات والاستشارات الطلابية في ماليزيا',
      heroTitle: 'مساقك يبدأ هنا',
      heroSubtitle:
        'لا تحتاج أن تمشي كل مرحلة من رحلتك الدراسية وحدك. نساعدك في اختيار التخصص والجامعة، وفي القبول والتسجيل، وفي معاملاتك كطالب — بوضوح ومن غير تعقيد.',
      heroPrimaryCta: 'اسألنا قبل أن تقرر',
      heroSecondaryCta: 'تعرّف على خدماتنا',
      heroLogoCaption: 'المستشار والطالب جنبًا إلى جنب',
      introEyebrow: 'لماذا مساقك؟',
      introHeading: 'نشرح لك خياراتك بوضوح، حتى تبدأ دراستك وأنت مطمئن',
      introBody:
        'مساقك مكتب للخدمات والاستشارات الطلابية في ماليزيا. كل رحلة دراسية تبدأ بسؤال: أي تخصص؟ وأي جامعة؟ دورنا أن نكون إلى جانبك مثل أخ أكبر سبقك إلى الجامعة — نساعدك على فهم الخيارات المتاحة، ونجهّز ملفك بدقة، ونبقى معك بعد التسجيل.',
      introLinkLabel: 'اقرأ المزيد عن مساقك',
      introImageAlt: 'حرم جامعي حديث في ماليزيا تحت ضوء الشمس الهادئ',
      servicesEyebrow: 'قطاعاتنا وخدماتنا',
      servicesHeading: 'ثلاث خدمات تختصر عليك الطريق',
      servicesIntro: 'اختر المرحلة التي تقف عندها اليوم، وابدأ بخطوة واضحة ومرتّبة.',
      servicesExploreLabel: 'تفاصيل الخدمة',
      servicesAllLabel: 'عرض جميع الخدمات',
      processEyebrow: 'كيف نعمل',
      processHeading: 'أربع خطوات واضحة من أول سؤال حتى بعد التسجيل',
      processSubtitle: 'بدون استعجال وبدون مصطلحات معقّدة — تعرف دائمًا أين تقف وما الخطوة القادمة.',
      decisionEyebrow: 'محتار بين تخصصين؟',
      decisionHeading: 'اسألنا قبل أن تقرر.',
      decisionBody:
        'اختيار التخصص قرار يبقى معك سنوات، فلا تستعجل فيه. احكِ لنا عن ميولك وخططك ومرحلتك الدراسية، ونناقش معك الخيارات بوضوح حتى تتخذ قرارك عن قناعة.',
      decisionPoints: [
        'نستمع أولًا لوضعك وميولك قبل اقتراح أي خيار.',
        'نوضّح لك المتطلبات والخطوات بلغة بسيطة ومباشرة.',
        'نلتزم بالصراحة: لا وعود غير واقعية ولا ضغط لاتخاذ قرار سريع.',
      ],
      decisionCta: 'ابدأ محادثة معنا',
      meaningHeading: 'لماذا اسم «مساقك»؟',
      meaningBody:
        'المساق هو المقرر الدراسي، وهو أيضًا الطريق الذي تمشي فيه. وفي شعارنا يقف شخصان جنبًا إلى جنب ليشكّلا حرف M: المستشار والطالب، وتبقى قبعة التخرج على رأس الطالب لأن التخرج هدفه هو، والمستشار بجانبه لا أمامه.',
      meaningLink: 'تعرّف على فلسفة مساقك',
      finalCtaHeading: 'أرسل لنا تخصصك، ونقول لك الخيارات',
      finalCtaBody:
        'لتبدأ الخطوة الأولى معنا، يكفي أن تشاركنا اسمك، ومرحلتك الدراسية، والتخصص الذي تفكر فيه.',
      finalCtaPrimary: 'جهّز رسالتك الآن',
      finalCtaSecondary: 'تصفّح الأسئلة الشائعة',
    },
    about: {
      eyebrow: 'من نحن',
      title: 'مساقك مكتب للخدمات والاستشارات الطلابية في ماليزيا',
      lead: 'نساعد الطالب في اختيار التخصص والجامعة، وفي القبول والتسجيل، وفي معاملاته خلال الدراسة. نشرح لك خياراتك بوضوح، حتى تبدأ دراستك وأنت مطمئن.',
      storyHeading: 'معك في كل خطوة من الرحلة الدراسية',
      storyParagraphs: [
        'الدراسة في ماليزيا قرار مهم يبدأ بكثير من الأسئلة حول التخصص الأنسب، والجامعة، والأوراق المطلوبة، وكيفية إكمال التسجيل وما بعده. هنا يأتي دور مساقك: نرتّب معك الصورة قبل أن تبدأ، ونرافقك في التفاصيل حتى لا تشعر أنك تواجه الإجراءات وحدك.',
        'نؤمن أن دور المستشار ليس الضغط عليك أو اتخاذ القرار نيابةً عنك، بل مساعدتك على رؤية خياراتك كما هي بوضوح وصدق، وتنبيهك إلى أي مستند ناقص أو خطوة مطلوبة.',
      ],
      logoMeaningEyebrow: 'الاسم والشعار',
      logoMeaningHeading: 'شخصان جنبًا إلى جنب: المستشار والطالب',
      logoMeaningPoints: [
        {
          title: 'المساق يعني الطريق والمقرر',
          description: 'يحمل الاسم معنيين يكملان بعضهما: المقرر الدراسي الذي تتعلمه، والمسار الذي تمشي فيه نحو هدفك.',
        },
        {
          title: 'المستشار بجانبك لا أمامك',
          description: 'تلتقي ذراعا الشخصين في الشعار لتشكّلا حرف M، بينما تبقى قبعة التخرج على رأس الطالب لأن النجاح هدفه هو.',
        },
        {
          title: 'خطوات واضحة بعد التسجيل أيضًا',
          description: 'لا تتوقف مهمتنا عند إرسال الملف؛ نواصل مساندتك في المعاملات الطلابية التي تحتاجها خلال دراستك.',
        },
      ],
      voiceEyebrow: 'أسلوبنا معك',
      voiceHeading: 'نتكلم مثل أخ أكبر سبقك إلى الجامعة: واضح، قريب، وصادق',
      voiceLead: 'هذه المبادئ تحكم طريقة تعاملنا مع كل طالب يتواصل معنا:',
      weSayTitle: 'ما نقوله لك',
      weSayItems: [
        '«أرسل لنا تخصصك، ونقول لك الخيارات.»',
        '«ينقص ملفك مستند واحد: كشف الدرجات.»',
        '«اسألنا قبل أن تقرر.»',
      ],
      weAvoidTitle: 'ما نتجنبه دائمًا',
      weAvoidItems: [
        'الوعود المضمونة غير الواقعية، مثل «قبول 100%».',
        'الكلام الرسمي الطويل الذي لا يفهمه الطالب.',
        'الضغط على الطالب ليقرر بسرعة.',
      ],
      imageAlt: 'جلسة استشارة طلابية هادئة بين مستشار وطالب في مكتبة جامعية مشرقة بماليزيا',
      ctaHeading: 'جاهز لمناقشة خطوتك القادمة؟',
      ctaBody: 'أرسل لنا وضعك الدراسي وسؤالك الأول، ونعود إليك بخطوات واضحة.',
      ctaLabel: 'تواصل معنا',
    },
    servicesOverview: {
      eyebrow: 'خدماتنا',
      title: 'ثلاث خدمات تغطي رحلتك الدراسية في ماليزيا',
      lead: 'سواء كنت في مرحلة التفكير في التخصص، أو تستعد لتجهيز ملف القبول، أو تحتاج مساعدة في معاملاتك خلال الدراسة — نبدأ معك من النقطة التي تحتاجها فعلًا.',
      scopeNote:
        'ملاحظة مهمة: قرار القبول النهائي يعود دائمًا للجامعة نفسها وفق شروطها ومعاييرها. دورنا هو مساعدتك في فهم الخيارات، وتجهيز ملفك بشكل منظم، ومتابعة الإجراءات معك.',
      viewDetailsLabel: 'اقرأ تفاصيل الخدمة',
      ctaHeading: 'لا تعرف أي خدمة تبدأ بها؟',
      ctaBody: 'اشرح لنا وضعك باختصار، وسنرشدك إلى الخطوة الأولى المناسبة لك.',
      ctaLabel: 'اسألنا قبل أن تقرر',
    },
    processSteps: [
      {
        number: '01',
        title: 'تتواصل معنا وتشرح وضعك',
        description: 'ترسل لنا اسمك، ومرحلتك الدراسية، والتخصص الذي تفكر فيه أو سؤالك الأساسي.',
      },
      {
        number: '02',
        title: 'نقترح لك الخيارات المناسبة',
        description: 'نراجع احتياجك ونوضح لك الخيارات المتاحة والمتطلبات العامة بوضوح قبل أن تقرر.',
      },
      {
        number: '03',
        title: 'نجهّز ملفك ونتابعه معك',
        description: 'نساعدك في ترتيب مستندات التقديم، ونخبرك بوضوح إن كان هناك أي مستند ناقص، ثم نتابع التسجيل معك.',
      },
      {
        number: '04',
        title: 'نبقى معك بعد التسجيل',
        description: 'لا نتركك بعد القبول؛ نساعدك في المعاملات الطلابية التي تحتاجها خلال دراستك في ماليزيا.',
      },
    ],
    services: {
      admissions: {
        slug: 'admissions',
        route: '/services/admissions/',
        number: '01',
        title: 'القبول والتسجيل',
        shortLine: 'نجهّز ملفك ونتابع تسجيلك',
        summary: 'المساعدة في التقديم على الجامعات في ماليزيا، وتجهيز ملف القبول، وإكمال خطوات التسجيل بترتيب ووضوح.',
        imageKey: 'documents',
        imageAlt: 'ملف ومفكرة مرتبة على مكتب مشرق ترمز لتجهيز مستندات القبول الجامعي بهدوء',
        seoTitle: 'القبول والتسجيل الجامعي في ماليزيا | مساقك',
        seoDescription:
          'مساعدة واضحة في التقديم على الجامعات في ماليزيا، وتجهيز ملف القبول والمستندات، ومتابعة خطوات التسجيل معك.',
        introHeading: 'تقديم مرتّب يقلّل الأخطاء والتأخير',
        introBody:
          'تقديم ملف القبول قد يبدو معقدًا عند التعامل معه لأول مرة، خاصة مع اختلاف المستندات والمتطلبات بين برنامج وآخر. نساعدك في مراجعة ما لديك، وترتيب الملف، ومتابعة مراحل التقديم والتسجيل خطوة بخطوة.',
        includesHeading: 'كيف نساعدك في هذه المرحلة',
        includes: [
          'إرشادك في خطوات التقديم على الجامعات في ماليزيا.',
          'المساعدة في مراجعة وتجهيز ملف القبول والمستندات المطلوبة.',
          'تنبيهك بوضوح إلى أي مستند ناقص أو يحتاج استكمالًا.',
          'مساندتك في إكمال إجراءات التسجيل بعد صدور قرار الجامعة.',
        ],
        forWhoHeading: 'لمن تناسب هذه الخدمة؟',
        forWho: [
          'الطالب الذي اختار تخصصه ويريد البدء في التقديم بطريقة منظمة.',
          'الطالب الذي لديه مستندات ويريد التأكد من جاهزية ملفه قبل رفعه.',
          'الطالب الذي يبحث عن متابعة واضحة وهادئة لإجراءات التسجيل.',
        ],
        prepareHeading: 'ماذا يُفضّل أن يكون معك عند البدء؟',
        prepareNote:
          'المستندات المطلوبة تختلف من جامعة لأخرى ومن مرحلة دراسية لأخرى، لكن تجهيز هذه المعلومات الأساسية يساعدنا على إرشادك من البداية:',
        prepareItems: [
          'المرحلة الدراسية التي ترغب بالتقديم إليها والتخصص المقترح.',
          'كشف الدرجات أو الشهادة الدراسية الأخيرة إن كانت متوفرة لديك.',
          'أي أسئلة لديك حول شروط البرنامج أو مواعيد التقديم.',
        ],
        disclaimer:
          'ملاحظة شفافة: لا يتحكم مساقك في قرارات القبول الجامعي ولا يقدم وعودًا بالقبول المضمون. تصدر قرارات القبول عن الجامعات وحدها وفق شروطها الرسمية.',
        ctaHeading: 'تريد تجهيز ملف القبول؟',
        ctaBody: 'أرسل لنا مرحلتك الدراسية والتخصص الذي تفكر فيه، وسنخبرك كيف تبدأ.',
        ctaLabel: 'ابدأ طلب القبول',
      },
      consultancy: {
        slug: 'consultancy',
        route: '/services/consultancy/',
        number: '02',
        title: 'الاستشارات الطلابية',
        shortLine: 'نساعدك تختار التخصص والجامعة',
        summary: 'المساعدة في اختيار التخصص والجامعة، والإجابة عن أسئلة الدراسة والحياة الجامعية في ماليزيا.',
        imageKey: 'advising',
        imageAlt: 'حوار استشاري ودي بين مستشار وطالب حول اختيار التخصص والجامعة في ماليزيا',
        seoTitle: 'الاستشارات الطلابية واختيار التخصص في ماليزيا | مساقك',
        seoDescription:
          'استشارات طلابية واضحة تساعدك في اختيار التخصص والجامعة المناسبة والإجابة عن أسئلتك حول الدراسة والحياة الجامعية في ماليزيا.',
        introHeading: 'اسألنا قبل أن تقرر',
        introBody:
          'اختيار التخصص والجامعة قرار يبقى أثره معك لسنوات، لذلك لا داعي للاستعجال أو الاعتماد على كلام متفرّق. نجلس معك لنسمع وضعك وميولك، ونناقش معك الخيارات المتاحة بوضوح حتى تتخذ قرارك بثقة وهدوء.',
        includesHeading: 'ما الذي نغطيه في الاستشارة',
        includes: [
          'مساعدتك في مقارنة الخيارات عند اختيار التخصص المناسب لميولك وخططك.',
          'إرشادك في التفكير بالجامعات والبرامج المتاحة في ماليزيا.',
          'الإجابة عن أسئلتك حول الدراسة والحياة الجامعية في ماليزيا.',
          'تقديم توجيه فردي يساعدك على فهم خياراتك المتاحة قبل البدء بالتقديم.',
        ],
        forWhoHeading: 'لمن تناسب هذه الخدمة؟',
        forWho: [
          'الطالب المحتار بين تخصصين أو أكثر ويريد نقاشًا واضحًا قبل القرار.',
          'الطالب الذي يدرس فكرة الدراسة في ماليزيا لأول مرة ولديه أسئلة كثيرة.',
          'أولياء الأمور والطلاب الراغبين في صورة واقعية ومنظمة قبل خطوة التقديم.',
        ],
        prepareHeading: 'ماذا تشاركنا لتكون الاستشارة مفيدة؟',
        prepareNote: 'لا تحتاج أن تكون إجاباتك كاملة — يكفي أن تبدأ بما لديك:',
        prepareItems: [
          'اسمك ومرحلتك الدراسية الحالية أو القادمة.',
          'التخصص أو المجالات التي تميل إليها أو تحتار بينها.',
          'أهم الأسئلة التي تشغلك حول الدراسة أو الحياة الجامعية في ماليزيا.',
        ],
        disclaimer:
          'ملاحظة شفافة: نعرض لك الخيارات والمعلومات بصدق لتقرّر بنفسك، دون ضغط للاستعجال ودون تقديم وعود غير واقعية.',
        ctaHeading: 'محتار بين تخصصين؟',
        ctaBody: 'احكِ لنا عن ميولك وخططك، ونناقش معك الخيارات بوضوح قبل أن تقرر.',
        ctaLabel: 'احجز استفسارك الأول',
      },
      'student-services': {
        slug: 'student-services',
        route: '/services/student-services/',
        number: '03',
        title: 'الخدمات الطلابية',
        shortLine: 'نساعدك في معاملاتك كطالب',
        summary: 'المساعدة في المعاملات الإدارية والأمور التي يحتاجها الطالب خلال فترة دراسته في ماليزيا.',
        imageKey: 'studentLife',
        imageAlt: 'قاعة دراسة وممر طلابي هادئ في جامعة بماليزيا',
        seoTitle: 'الخدمات الطلابية في ماليزيا | مساقك',
        seoDescription:
          'دعم واضح في المعاملات والأمور الإدارية التي يحتاجها الطالب خلال فترة دراسته في ماليزيا.',
        introHeading: 'نبقى معك بعد التسجيل',
        introBody:
          'بداية الدراسة ليست نهاية الطريق. خلال سنواتك الجامعية قد تواجه معاملات وإجراءات إدارية تحتاج إلى متابعة وفهم واضح. نساعدك في التعامل مع هذه الأمور حتى تبقى مركزًا على دراستك ووقتك.',
        includesHeading: 'أين يمكن أن نساعدك؟',
        includes: [
          'المساعدة في المعاملات التي يحتاجها الطالب خلال دراسته.',
          'توضيح الخطوات المطلوبة وترتيب الأوراق قبل مباشرة المعاملة.',
          'الإجابة عن استفساراتك اليومية المتعلقة بالمسار الجامعي كطالب في ماليزيا.',
          'الاستمرار معك بعد التسجيل متى ما احتجت إلى توجيه أو مساندة.',
        ],
        forWhoHeading: 'لمن تناسب هذه الخدمة؟',
        forWho: [
          'الطلاب الذين أكملوا التسجيل ويبدأون حياتهم الدراسية في ماليزيا.',
          'الطلاب الذين لديهم معاملة إدارية ولا يعرفون من أين يبدؤونها.',
          'كل طالب يبحث عن جهة واضحة وقريبة يرجع إليها عند الحاجة.',
        ],
        prepareHeading: 'كيف نبدأ بمساعدتك؟',
        prepareNote: 'لنفهم طلبك بسرعة ونرشدك للخطوة الصحيحة:',
        prepareItems: [
          'اسمك والمرحلة الدراسية والتخصص الذي تدرسه.',
          'وصف مختصر للمعاملة أو السؤال الذي تحتاج المساعدة فيه.',
          'أي مستندات أو مراسلات سبق أن استلمتها وتتعلق بالطلب.',
        ],
        disclaimer:
          'ملاحظة شفافة: تخضع المعاملات الرسمية دائمًا للوائح الجامعات والجهات المختصة. نساعدك في فهم الإجراءات وترتيب ملفك، وتواصل معنا لتأكيد ما إذا كانت معاملتك المحددة ضمن نطاق خدماتنا الحالية.',
        ctaHeading: 'لديك معاملة خلال دراستك؟',
        ctaBody: 'اكتب لنا تفاصيل ما تحتاجه باختصار، وسنوضح لك كيف يمكننا مساعدتك.',
        ctaLabel: 'أرسل استفسارك',
      },
    },
    faq: {
      eyebrow: 'أسئلة شائعة',
      title: 'إجابات واضحة قبل أن تبدأ',
      lead: 'جمعنا هنا أكثر الأسئلة التي قد تخطر ببالك عند التفكير في التواصل مع مساقك.',
      items: [
        {
          question: 'ما الذي يقدمه مكتب مساقك بالضبط؟',
          answer:
            'مساقك مكتب للخدمات والاستشارات الطلابية في ماليزيا. نعمل في ثلاث مساحات رئيسية: القبول والتسجيل الجامعي، الاستشارات الطلابية لاختيار التخصص والجامعة، والخدمات الطلابية للمعاملات التي يحتاجها الطالب خلال دراسته.',
        },
        {
          question: 'هل يضمن مساقك القبول الجامعي؟',
          answer:
            'لا. نحن نتجنب الوعود المضمونة مثل «قبول 100%» لأن قرار القبول يعود دائمًا للجامعة نفسها وفق شروطها الرسمية. دورنا هو مساعدتك على اختيار خيارات مناسبة، وتجهيز ملفك بدقة، ومتابعة الإجراءات معك.',
        },
        {
          question: 'ما هي المعلومات التي أحتاج إرسالها عند أول تواصل؟',
          answer:
            'يكفي أن تبدأ بثلاث معلومات بسيطة: اسمك، ومرحلتك الدراسية، والتخصص الذي تفكر فيه. ويمكنك إضافة أي سؤال يشغلك حول الدراسة أو المعاملات في ماليزيا.',
        },
        {
          question: 'أنا محتار بين أكثر من تخصص — هل يمكنني التواصل معكم قبل اتخاذ القرار؟',
          answer:
            'نعم بالتأكيد. هذا بالضبط ما نقدمه في خدمة الاستشارات الطلابية. اسألنا قبل أن تقرر، وسنناقش معك الخيارات المتاحة بوضوح ومن غير ضغط أو استعجال.',
        },
        {
          question: 'هل يستمر التواصل معكم بعد التسجيل في الجامعة؟',
          answer:
            'نعم. من مبادئ عملنا أن نبقى معك بعد التسجيل لمساعدتك في المعاملات التي قد تحتاجها خلال دراستك في ماليزيا.',
        },
        {
          question: 'كيف يتم التواصل وإرسال الاستفسار عبر هذا الموقع؟',
          answer:
            'هذا الموقع لا يستخدم قاعدة بيانات ولا يرسل بياناتك تلقائيًا لأي جهة. يمكنك استخدام نموذج «جهّز رسالتك» في صفحة التواصل لترتيب تفاصيل استفسارك ونسخها أو إرسالها مباشرة عبر القناة الرسمية المتاحة.',
        },
      ],
      ctaHeading: 'لديك سؤال لم تجد إجابته هنا؟',
      ctaBody: 'لا تتردد في طرحه علينا — كل مساق يبدأ بسؤال واضح.',
      ctaLabel: 'انتقل إلى صفحة التواصل',
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'أهلًا بك في مساقك. لنبدأ أول خطوة.',
      lead: 'أرسل لنا اسمك ومرحلتك الدراسية والتخصص الذي تفكر فيه، ونبدأ معك من هناك بوضوح وهدوء.',
      startInfoHeading: 'ماذا تشاركنا لتبدأ بسرعة؟',
      startInfoIntro: 'حتى نفهم وضعك ونقترح عليك الخطوة الأنسب، يكفي أن تكتب:',
      startInfoItems: [
        'اسمك الكامل أو الاسم الأول.',
        'مرحلتك الدراسية الحالية أو القادمة.',
        'التخصص أو المجال الذي تفكر فيه (أو الخيارات التي تحتار بينها).',
      ],
      channelsHeading: 'قنوات التواصل الرسمية',
      whatsappLabel: 'واتساب',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      socialsLabel: 'حسابات مساقك',
      channelsPendingNote:
        'يمكنك الآن ترتيب رسالتك الكاملة ونسخها مباشرة باستخدام أداة تجهيز الرسالة المقابلة. ستظهر روابط التواصل المباشرة عبر واتساب والبريد الإلكتروني هنا فور تفعيل القنوات الرسمية للمكتب.',
      externalNotice:
        'عند الضغط على زر واتساب أو البريد الإلكتروني، ستنتقل إلى التطبيق الخارجي لإرسال رسالتك مباشرة.',
      formHeading: 'جهّز رسالة استفسارك',
      formIntro:
        'تساعدك هذه الأداة على ترتيب رسالتك الأولى وفق البيانات الأساسية المطلوبة. لا تُحفظ بياناتك على هذا الموقع.',
      fields: {
        nameLabel: 'الاسم',
        namePlaceholder: 'مثال: أحمد علي',
        levelLabel: 'المرحلة الدراسية',
        levelPlaceholder: 'اختر المرحلة الدراسية',
        levelOptions: [
          'السنة التحضيرية / Foundation أو اللغة',
          'البكالوريوس',
          'الماجستير',
          'الدكتوراه',
          'طالب حالي في ماليزيا',
          'غير متأكد بعد',
        ],
        majorLabel: 'التخصص الذي تفكر فيه',
        majorPlaceholder: 'مثال: هندسة البرمجيات، أو محتار بين تخصصين',
        serviceLabel: 'الخدمة التي تحتاجها',
        serviceOptions: [
          { value: 'consultancy', label: 'الاستشارات الطلابية (اختيار التخصص والجامعة)' },
          { value: 'admissions', label: 'القبول والتسجيل الجامعي' },
          { value: 'student-services', label: 'الخدمات الطلابية خلال الدراسة' },
          { value: 'general', label: 'سؤال عام' },
        ],
        messageLabel: 'سؤالك أو تفاصيل إضافية (اختياري)',
        messagePlaceholder: 'اكتب أي سؤال حول التخصص، أو المستندات، أو المعاملة التي تحتاج المساعدة فيها...',
      },
      errors: {
        nameRequired: 'يُرجى كتابة اسمك.',
        levelRequired: 'يُرجى اختيار المرحلة الدراسية.',
        majorRequired: 'يُرجى كتابة التخصص أو المجال الذي تفكر فيه.',
      },
      actions: {
        prepareMessage: 'جهّز نص الرسالة',
        openWhatsApp: 'إرسال عبر واتساب',
        openEmail: 'إرسال عبر البريد الإلكتروني',
        copyMessage: 'نسخ نص الرسالة',
        copied: 'تم نسخ الرسالة بنجاح',
      },
      previewLabel: 'معاينة رسالتك الجاهزة',
      privacyHint: 'بياناتك تُستخدم لخدمة طلبك فقط، ولا تُحفظ في هذا الموقع.',
      privacyLinkLabel: 'اقرأ ملاحظة الخصوصية',
      messageGreeting: 'أهلًا بك فريق مساقك، أرغب في الاستفسار عن رحلتي الدراسية في ماليزيا:',
      messageLabels: {
        name: 'الاسم',
        level: 'المرحلة الدراسية',
        major: 'التخصص المقترح',
        service: 'الخدمة المطلوبة',
        notes: 'ملاحظات إضافية',
      },
      emailSubjectPrefix: 'استفسار طلابي — مساقك',
      noBackendDisclosure:
        'ملاحظة تقنية شفافة: يعمل هذا الموقع دون قاعدة بيانات أو خادم استقبال نماذج. تُجهَّز رسالتك داخل المتصفح فقط لتنسخها أو ترسلها بنفسك عبر واتساب أو تطبيق البريد الإلكتروني.',
    },
    privacy: {
      eyebrow: 'الخصوصية',
      title: 'ملاحظة الخصوصية والشفافية',
      lead: 'نحرص في مساقك على أن تعرف بوضوح ما يحدث لأي معلومة تدخلها عند استخدام هذا الموقع.',
      sections: [
        {
          heading: 'لا يوجد تخزين للبيانات على هذا الموقع',
          paragraphs: [
            'موقع مساقك موقع تعريفي ثابت لا يعتمد على قاعدة بيانات ولا على حسابات مستخدمين ولا على نماذج ترسل بياناتك تلقائيًا إلى خادم خارجي.',
            'المعلومات التي تكتبها في أداة تجهيز الرسالة تبقى داخل متصفحك فقط لتكوّن نصًا جاهزًا يمكنك نسخه أو فتحه بنفسك في تطبيق واتساب أو البريد الإلكتروني.',
          ],
        },
        {
          heading: 'الخدمات الخارجية',
          paragraphs: [
            'عند اختيارك فتح رابط واتساب أو البريد الإلكتروني أو أي حساب رسمي لمساقك على شبكات التواصل، فأنت تنتقل إلى تلك الخدمة الخارجية وتنطبق عليها سياسات الخصوصية الخاصة بها.',
            'لا يضم هذا الموقع نصوص تتبّع إعلانية ولا يجمع بيانات شخصية دون علمك. وعند تواصلك المباشر مع فريق مساقك، تُستخدم بياناتك لخدمة طلبك فقط.',
          ],
        },
        {
          heading: 'الخطوط والأصول المحلية',
          paragraphs: [
            'تُقدَّم الخطوط المستخدمة في هذا الموقع والشعارات والصور محليًا من نفس نطاق الموقع بهدف تحسين السرعة وتقليل الاعتماد على أطراف خارجية.',
          ],
        },
      ],
      backToContact: 'العودة إلى صفحة التواصل',
    },
    footer: {
      aboutLine: 'مكتب للخدمات والاستشارات الطلابية في ماليزيا. مساقك يبدأ هنا.',
      navHeading: 'روابط سريعة',
      servicesHeading: 'خدماتنا',
      connectHeading: 'تواصل معنا',
      privacyLink: 'الخصوصية',
      locationLabel: 'ماليزيا',
      contactPendingShort: 'القنوات المباشرة تُضاف عند الإطلاق الرسمي',
      copyright: 'مساقك للخدمات والاستشارات الطلابية.',
      backToTop: 'العودة إلى الأعلى',
    },
    breadcrumbs: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      faq: 'أسئلة شائعة',
      contact: 'تواصل معنا',
      privacy: 'الخصوصية',
    },
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    brandName: 'MASAQAK',
    brandSubtitle: 'Student Services & Consulting',
    tagline: 'Your path starts here',
    skipToContent: 'Skip to main content',
    languageSwitchLabel: 'العربية',
    languageSwitchAria: 'التبديل إلى اللغة العربية',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Start your journey',
    },
    seo: {
      defaultTitle: 'MASAQAK | Student Services & Consulting in Malaysia',
      defaultDescription:
        'MASAQAK is a student services and consulting office in Malaysia. We help students choose a programme and university, apply, register, and handle student paperwork.',
      homeTitle: 'MASAQAK | Your Path Starts Here — Student Services in Malaysia',
      homeDescription:
        'Student services and consulting in Malaysia. Clear, supportive guidance for choosing a major and university, preparing admissions, and student paperwork.',
      aboutTitle: 'About MASAQAK | Student Services & Consulting in Malaysia',
      aboutDescription:
        'Learn what MASAQAK means, the story behind our two-figure logo, and our honest, approachable way of guiding students in Malaysia.',
      servicesTitle: 'Our Services | Admissions, Consulting & Student Services in Malaysia',
      servicesDescription:
        'Three focused services for students in Malaysia: university admission and registration, student consulting, and student services during your studies.',
      faqTitle: 'Frequently Asked Questions | MASAQAK Malaysia',
      faqDescription:
        'Straightforward answers about how MASAQAK works, what to share first, and our honest approach to university admissions in Malaysia.',
      contactTitle: 'Contact MASAQAK | Prepare Your Student Inquiry',
      contactDescription:
        'Prepare your first inquiry to MASAQAK in seconds: share your name, study level, and intended major so we can guide you from there.',
      privacyTitle: 'Privacy Notice | MASAQAK',
      privacyDescription:
        'How this static MASAQAK website handles the details you enter when preparing an inquiry message—with no database or hidden tracking.',
    },
    home: {
      heroEyebrow: 'Student Services & Consulting Office in Malaysia',
      heroTitle: 'Your path starts here',
      heroSubtitle:
        'You do not have to navigate every stage of your study journey alone. We help you choose a programme and university, apply, register, and handle student paperwork — clearly and calmly.',
      heroPrimaryCta: 'Ask us before you decide',
      heroSecondaryCta: 'Explore our services',
      heroLogoCaption: 'Consultant and student, side by side',
      introEyebrow: 'Why MASAQAK',
      introHeading: 'Clear guidance so you start your studies with peace of mind',
      introBody:
        'MASAQAK is a student services and consulting office in Malaysia. Every study journey begins with a question: which major, and which university? Think of us as a knowledgeable older sibling who went to university before you — explaining options honestly, organizing your file carefully, and staying beside you after registration.',
      introLinkLabel: 'Read more about MASAQAK',
      introImageAlt: 'A calm modern university campus courtyard in Malaysia bathed in soft golden light',
      servicesEyebrow: 'Our Services',
      servicesHeading: 'Three services that make the path clearer',
      servicesIntro: 'Start at the stage where you need support today, with clear next steps.',
      servicesExploreLabel: 'Service details',
      servicesAllLabel: 'View all services',
      processEyebrow: 'How we work',
      processHeading: 'Four clear steps from your first question to life after registration',
      processSubtitle: 'No rushing and no confusing jargon — you always know where you stand and what comes next.',
      decisionEyebrow: 'Torn between two majors?',
      decisionHeading: 'Ask us before you decide.',
      decisionBody:
        'Choosing a major is a decision that stays with you for years, so there is no need to rush it. Tell us about your interests, plans, and study level, and we will talk through the options clearly.',
      decisionPoints: [
        'We listen to your situation and goals before suggesting options.',
        'We explain requirements and steps in plain, direct language.',
        'We stay honest: no unrealistic promises and no pressure to decide quickly.',
      ],
      decisionCta: 'Start a conversation',
      meaningHeading: 'Why the name “MASAQAK”?',
      meaningBody:
        'In Arabic, “masaq” means both a course of study and the path you walk along. Our logo shows two people standing side by side to form the letter M: the consultant and the student. The graduation cap sits on the student’s head because graduation is their goal — and the consultant stands beside them, not in front of them.',
      meaningLink: 'Discover our approach',
      finalCtaHeading: 'Tell us your major, and we will walk you through the options',
      finalCtaBody:
        'To take the first step, simply share your name, your study level, and the programme you are considering.',
      finalCtaPrimary: 'Prepare your inquiry',
      finalCtaSecondary: 'Browse FAQ',
    },
    about: {
      eyebrow: 'About Us',
      title: 'A student services and consulting office in Malaysia',
      lead: 'MASAQAK helps students choose a programme and university, apply, register, and handle student paperwork during their studies. We explain your options clearly so you can begin with confidence.',
      storyHeading: 'With you across every stage of the study journey',
      storyParagraphs: [
        'Studying in Malaysia begins with many practical questions: which major fits, how to prepare your admission file, what happens at registration, and what administrative tasks come later. MASAQAK brings structure and clarity to those questions so you never have to figure them out alone.',
        'We believe good advising is not about pushing you toward a quick decision or deciding for you. It is about laying out your options honestly, pointing out any missing document, and guiding you step by step.',
      ],
      logoMeaningEyebrow: 'Name & Symbol',
      logoMeaningHeading: 'Two figures side by side: consultant and student',
      logoMeaningPoints: [
        {
          title: 'Course and path in one word',
          description: '“Masaq” refers both to an academic subject and to the road you walk toward your academic goal.',
        },
        {
          title: 'Beside you, never in front',
          description: 'The two meeting arms form the letter M while the graduation cap rests on the student — keeping your goal at the center.',
        },
        {
          title: 'Support beyond registration',
          description: 'Our role does not stop when the file is submitted. We stay available to help with student paperwork during your studies.',
        },
      ],
      voiceEyebrow: 'How we speak',
      voiceHeading: 'Like an older sibling who went to university first: clear, warm, and honest',
      voiceLead: 'These simple habits shape every conversation we have with students:',
      weSayTitle: 'What we say',
      weSayItems: [
        '“Tell us the major you have in mind, and we will share the options.”',
        '“Your file is missing one document: your academic transcript.”',
        '“Ask us before you decide.”',
      ],
      weAvoidTitle: 'What we always avoid',
      weAvoidItems: [
        'Guaranteed promises, such as “100% admission.”',
        'Long bureaucratic language that leaves students confused.',
        'Pressuring students into making fast decisions.',
      ],
      imageAlt: 'A calm one-on-one advising conversation between a mentor and a university student in a sunlit Malaysian library lounge',
      ctaHeading: 'Ready to talk through your next step?',
      ctaBody: 'Share your study stage and your first question, and we will help you map the path clearly.',
      ctaLabel: 'Contact us',
    },
    servicesOverview: {
      eyebrow: 'Services',
      title: 'Three services supporting your study journey in Malaysia',
      lead: 'Whether you are still weighing majors, organizing your admission documents, or handling student paperwork during your studies, start right where you need support.',
      scopeNote:
        'Transparency note: final admission decisions are always made by each university according to its own criteria. We help you understand your options, organize your file, and follow the process with you.',
      viewDetailsLabel: 'View service details',
      ctaHeading: 'Not sure which service to start with?',
      ctaBody: 'Tell us briefly where you are right now, and we will point you to the right first step.',
      ctaLabel: 'Ask us before you decide',
    },
    processSteps: [
      {
        number: '01',
        title: 'You reach out and share your situation',
        description: 'Send us your name, your study level, and the major or question on your mind.',
      },
      {
        number: '02',
        title: 'We suggest suitable options',
        description: 'We look at what you need and explain the available pathways and general requirements clearly.',
      },
      {
        number: '03',
        title: 'We prepare your file and follow up',
        description: 'We help organize your documents, tell you clearly if anything is missing, and follow registration with you.',
      },
      {
        number: '04',
        title: 'We stay with you after registration',
        description: 'We remain beside you to assist with student paperwork and administrative matters during your studies.',
      },
    ],
    services: {
      admissions: {
        slug: 'admissions',
        route: '/services/admissions/',
        number: '01',
        title: 'Admission & Registration',
        shortLine: 'We prepare your file and follow your registration',
        summary: 'Guidance with applying to universities in Malaysia, preparing your admission file, and completing registration.',
        imageKey: 'documents',
        imageAlt: 'A calm minimalist desk still life with a neatly arranged petrol-teal notebook and ivory blank document folder',
        seoTitle: 'University Admission & Registration in Malaysia | MASAQAK',
        seoDescription:
          'Structured support for applying to universities in Malaysia, organizing admission documents, and completing registration clearly.',
        introHeading: 'An organized application that reduces delays and guesswork',
        introBody:
          'Preparing a university application for the first time can feel overwhelming when requirements vary between programmes. We help you review what you have, organize your admission file, and follow the registration stages step by step.',
        includesHeading: 'How we assist you',
        includes: [
          'Step-by-step guidance through university application stages in Malaysia.',
          'Assistance organizing and reviewing your admission file and supporting documents.',
          'Clear, direct checklists when a required document is missing.',
          'Follow-through support to complete registration once the university issues its decision.',
        ],
        forWhoHeading: 'Who this service helps',
        forWho: [
          'Students who know their intended major and want an organized application process.',
          'Applicants who want someone to check their file before submission.',
          'Students looking for calm, consistent follow-up through registration.',
        ],
        prepareHeading: 'Helpful details to start with',
        prepareNote:
          'Exact document requirements depend on the university and study level. Sharing these basics helps us guide you clearly from day one:',
        prepareItems: [
          'The study level you are applying for and your intended major.',
          'Your latest academic transcript or certificate, if already available.',
          'Any specific questions about programme requirements or application steps.',
        ],
        disclaimer:
          'Transparency note: MASAQAK does not control university admission decisions and never guarantees acceptance. Universities make all final admission decisions under their official criteria.',
        ctaHeading: 'Preparing your admission file?',
        ctaBody: 'Share your study level and intended major, and we will walk you through how to begin.',
        ctaLabel: 'Start admission inquiry',
      },
      consultancy: {
        slug: 'consultancy',
        route: '/services/consultancy/',
        number: '02',
        title: 'Student Consulting',
        shortLine: 'We help you choose your major and university',
        summary: 'Individual guidance on choosing a major and university, plus clear answers about studying and university life in Malaysia.',
        imageKey: 'advising',
        imageAlt: 'A relaxed mentor and student seated across a wooden table discussing university options in Malaysia',
        seoTitle: 'Student Consulting in Malaysia | Choosing a Major & University | MASAQAK',
        seoDescription:
          'Honest, one-on-one student consulting in Malaysia to help you choose a suitable major and university and answer study-life questions.',
        introHeading: 'Ask us before you decide',
        introBody:
          'Choosing a major and university stays with you for years. Rather than rushing or relying on scattered advice, sit down with us to discuss your interests, plans, and questions so you can compare your options clearly.',
        includesHeading: 'What we cover together',
        includes: [
          'Guidance when comparing and choosing a major suited to your goals.',
          'Help weighing available university and programme options in Malaysia.',
          'Clear answers about studying and everyday university life in Malaysia.',
          'Individual guidance so you understand your options before submitting applications.',
        ],
        forWhoHeading: 'Who this service helps',
        forWho: [
          'Students deciding between two or more majors who want a clear sounding board.',
          'First-time applicants exploring studying in Malaysia.',
          'Students and families seeking an honest overview before taking action.',
        ],
        prepareHeading: 'What helps make the conversation useful',
        prepareNote: 'You do not need every answer ready — start with whatever you have:',
        prepareItems: [
          'Your name and your current or upcoming study level.',
          'The major or fields you are curious about or comparing.',
          'The main questions you want answered about studying in Malaysia.',
        ],
        disclaimer:
          'Transparency note: we share honest guidance so you can decide for yourself — without pressure to rush and without unrealistic promises.',
        ctaHeading: 'Torn between two majors?',
        ctaBody: 'Tell us about your interests and plans, and we will talk through the options clearly.',
        ctaLabel: 'Start a consulting inquiry',
      },
      'student-services': {
        slug: 'student-services',
        route: '/services/student-services/',
        number: '03',
        title: 'Student Services',
        shortLine: 'We assist with your paperwork as a student',
        summary: 'Assistance with administrative tasks and student paperwork needed during your studies in Malaysia.',
        imageKey: 'studentLife',
        imageAlt: 'A sunlit wooden and limestone student commons hallway inside a university in Kuala Lumpur, Malaysia',
        seoTitle: 'Student Services in Malaysia | Paperwork & Ongoing Support | MASAQAK',
        seoDescription:
          'Clear assistance with administrative tasks and student paperwork that students need to handle during their studies in Malaysia.',
        introHeading: 'Support that continues after registration',
        introBody:
          'Getting registered is only the beginning of your journey. Throughout your studies, administrative tasks and paperwork come up along the way. We help you handle those steps smoothly so you can stay focused on learning.',
        includesHeading: 'How we can help',
        includes: [
          'Assistance with administrative matters and paperwork needed during your studies.',
          'Clarifying steps and organizing documents before submitting a request.',
          'Answering practical day-to-day questions about student procedures in Malaysia.',
          'Staying accessible after registration whenever you need guidance.',
        ],
        forWhoHeading: 'Who this service helps',
        forWho: [
          'Newly registered students settling into academic life in Malaysia.',
          'Current students facing paperwork and unsure where to start.',
          'Students who want a clear, approachable point of contact during their studies.',
        ],
        prepareHeading: 'How to get started',
        prepareNote: 'To understand your request quickly and point you in the right direction:',
        prepareItems: [
          'Your name, study level, and current programme.',
          'A short description of the paperwork or question you need help with.',
          'Any relevant letters or documents you have already received.',
        ],
        disclaimer:
          'Transparency note: official procedures always follow university and authority regulations. Reach out to confirm how we can support your specific request.',
        ctaHeading: 'Need help with student paperwork?',
        ctaBody: 'Send us a short note explaining what you need, and we will guide you on the next step.',
        ctaLabel: 'Send an inquiry',
      },
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Clear answers before you begin',
      lead: 'Here are the most common questions students have before reaching out to MASAQAK.',
      items: [
        {
          question: 'What does MASAQAK actually help with?',
          answer:
            'MASAQAK is a student services and consulting office in Malaysia. We focus on three areas: university admission and registration, student consulting for choosing a major and university, and student services for administrative paperwork during your studies.',
        },
        {
          question: 'Does MASAQAK guarantee university admission?',
          answer:
            'No. We do not make guaranteed claims such as “100% admission” because universities alone decide who is admitted under their official rules. Our role is to explain suitable options clearly, help prepare your file, and follow the process with you.',
        },
        {
          question: 'What should I include in my first message?',
          answer:
            'Three simple details are enough to begin: your name, your study level, and the major you are considering. You can also include any question on your mind.',
        },
        {
          question: 'I am torn between two majors. Can I reach out before deciding?',
          answer:
            'Yes — that is exactly what our student consulting service is for. Ask us before you decide, and we will walk through the options with you honestly and without rushing.',
        },
        {
          question: 'Do you still help after university registration?',
          answer:
            'Yes. Staying with you after registration is part of how we work — we assist with student paperwork and administrative matters during your studies.',
        },
        {
          question: 'How does the inquiry form on this website work?',
          answer:
            'This website has no database and never submits your details silently to a server. The inquiry builder on the Contact page formats your message right in your browser so you can copy it or open it directly in WhatsApp or your email app.',
        },
      ],
      ctaHeading: 'Have a question not listed here?',
      ctaBody: 'Ask us directly — every path starts with a clear question.',
      ctaLabel: 'Go to Contact page',
    },
    contact: {
      eyebrow: 'Contact Us',
      title: 'Welcome to MASAQAK. Let’s take the first step.',
      lead: 'Share your name, your study level, and the major you are considering — and we will start from there.',
      startInfoHeading: 'What to share to get started',
      startInfoIntro: 'To understand your situation and suggest the right next step, simply share:',
      startInfoItems: [
        'Your name.',
        'Your current or upcoming study level.',
        'The major or field you are considering (or comparing).',
      ],
      channelsHeading: 'Official contact channels',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      socialsLabel: 'Official profiles',
      channelsPendingNote:
        'You can prepare and copy your complete inquiry message right now using the message builder alongside. Direct WhatsApp and email links will appear here once the office confirms its official channels.',
      externalNotice:
        'Selecting WhatsApp or Email opens that external app directly so you stay in control of sending your message.',
      formHeading: 'Prepare your inquiry message',
      formIntro:
        'Use this helper to format your first inquiry using the exact details our team asks for. Nothing you type is stored on this site.',
      fields: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Omar Hassan',
        levelLabel: 'Study level',
        levelPlaceholder: 'Select your study level',
        levelOptions: [
          'Foundation / Language pathway',
          'Bachelor’s degree',
          'Master’s degree',
          'PhD / Doctorate',
          'Current student in Malaysia',
          'Not sure yet',
        ],
        majorLabel: 'Intended major or field',
        majorPlaceholder: 'e.g. Software Engineering, or comparing two majors',
        serviceLabel: 'How can we help?',
        serviceOptions: [
          { value: 'consultancy', label: 'Student Consulting (choosing a major & university)' },
          { value: 'admissions', label: 'Admission & Registration' },
          { value: 'student-services', label: 'Student Services (during studies)' },
          { value: 'general', label: 'General question' },
        ],
        messageLabel: 'Your question or extra notes (optional)',
        messagePlaceholder: 'Share anything helpful about your options, documents, or paperwork...',
      },
      errors: {
        nameRequired: 'Please enter your name.',
        levelRequired: 'Please select your study level.',
        majorRequired: 'Please enter the major or field you are considering.',
      },
      actions: {
        prepareMessage: 'Prepare inquiry message',
        openWhatsApp: 'Send via WhatsApp',
        openEmail: 'Send via Email',
        copyMessage: 'Copy message',
        copied: 'Message copied to clipboard',
      },
      previewLabel: 'Your formatted message',
      privacyHint: 'Your details are used only to respond to your inquiry and are never saved on this site.',
      privacyLinkLabel: 'Read privacy notice',
      messageGreeting: 'Hello MASAQAK team, I would like to ask about my study path in Malaysia:',
      messageLabels: {
        name: 'Name',
        level: 'Study level',
        major: 'Intended major',
        service: 'Service',
        notes: 'Notes',
      },
      emailSubjectPrefix: 'Student Inquiry — MASAQAK',
      noBackendDisclosure:
        'Transparent note: this site uses no database or server-side form backend. Your message is assembled privately inside your browser so you can copy it or send it through WhatsApp or your email app.',
    },
    privacy: {
      eyebrow: 'Privacy',
      title: 'Privacy & Transparency Notice',
      lead: 'We want you to know exactly what happens with any detail you enter on this website.',
      sections: [
        {
          heading: 'No data is stored on this website',
          paragraphs: [
            'This MASAQAK website is a static informational site with no database, no user accounts, and no backend form submission endpoint.',
            'Anything you enter in the inquiry message builder stays inside your browser to format a message you can copy or open yourself in WhatsApp or your email application.',
          ],
        },
        {
          heading: 'External messaging services',
          paragraphs: [
            'If you choose to open WhatsApp, your email app, or an official social profile, you leave this site and those external services apply their own privacy policies.',
            'This website does not load advertising trackers or silently send personal details to third parties. When you contact MASAQAK directly, your details are used only to handle your inquiry.',
          ],
        },
        {
          heading: 'Local fonts and assets',
          paragraphs: [
            'Web fonts, logos, and imagery are served directly alongside this website to keep page loads fast and minimize unnecessary external requests.',
          ],
        },
      ],
      backToContact: 'Back to Contact page',
    },
    footer: {
      aboutLine: 'Student services and consulting office in Malaysia. Your path starts here.',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      connectHeading: 'Connect',
      privacyLink: 'Privacy',
      locationLabel: 'Malaysia',
      contactPendingShort: 'Direct channels added upon official launch',
      copyright: 'MASAQAK Student Services & Consulting.',
      backToTop: 'Back to top',
    },
    breadcrumbs: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      faq: 'FAQ',
      contact: 'Contact',
      privacy: 'Privacy',
    },
  },
};
