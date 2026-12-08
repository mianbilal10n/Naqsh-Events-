export type Language = 'en' | 'ur';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      gallery: 'Gallery',
      process: 'Our Process',
      contact: 'Contact',
      bookWhatsapp: 'Book on WhatsApp',
      langSwitch: 'اردو',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'Naqsh Events by Ahmad',
      headlineStart: 'Creating Moments That',
      headlineItalic: 'Become',
      headlineEnd: 'Memories',
      subtitle:
        'From breathtaking wedding celebrations to unforgettable gatherings, Naqsh Events transforms your vision into extraordinary experiences.',
      urduLine: 'آپ کے خاص لمحات، ہماری خوبصورت تخلیق',
      ctaPlan: 'Plan Your Event',
      ctaWhatsapp: 'Chat on WhatsApp',
      scrollLabel: 'Explore Celebrations',
      whatsappMessage:
        'Assalam-o-Alaikum! I would like to inquire about planning an upcoming celebration with Naqsh Events by Ahmad.',
    },
    marquee: [
      'Weddings',
      'Mehndi',
      'Mayoun',
      'Nikkah',
      'Walima',
      'Engagements',
      'Birthdays',
      'Corporate Events',
    ],
    about: {
      eyebrow: 'About Naqsh Events',
      heading: 'Where Elegance Meets Celebration',
      p1: 'Every celebration carries a story, a family’s warmth, and moments meant to be remembered for generations. At Naqsh Events by Ahmad, we craft atmospheres that honor Pakistani cultural richness while embracing refined architectural beauty.',
      p2: 'From the first floral sketch and lighting study to the final candlelit welcome, our team approaches every wedding, Nikkah, Mehndi, and private gathering with calm precision, thoughtful styling, and heartfelt hospitality.',
      quote: 'Design that feels timeless in memory and effortless in the moment.',
      pillars: [
        { label: 'Bespoke Curation', detail: 'Tailored themes, florals & textures' },
        { label: 'Cultural Grace', detail: 'Rooted in heritage, styled for today' },
        { label: 'Seamless Execution', detail: 'Attentive care from sketch to farewell' },
      ],
      cta: 'Discuss Your Vision',
      whatsappMessage:
        'Assalam-o-Alaikum! I visited the Naqsh Events website and would love to discuss our upcoming event vision with Ahmad.',
    },
    services: {
      eyebrow: 'Our Services',
      heading: 'Celebrations Crafted With Intention',
      subheading:
        'Seven signature disciplines designed to bring harmony, floral artistry, and timeless ambiance to every chapter of your celebration.',
      explore: 'Explore Service',
      inquire: 'Inquire on WhatsApp',
      items: [
        {
          id: 'wedding-planning',
          title: 'Wedding Planning',
          description:
            'Complete creative direction, spatial layouts, vendor orchestration, and seamless day-of management across every wedding ceremony.',
          imageKey: 'heroStage' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I am interested in Wedding Planning services with Naqsh Events by Ahmad.',
        },
        {
          id: 'mehndi-mayoun',
          title: 'Mehndi & Mayoun Décor',
          description:
            'Vibrant marigold installations, brass lanterns, silk canopies, and artisanal jhoola settings rich in heritage warmth.',
          imageKey: 'heroMehndi' as const,
          galleryCategory: 'mehndi' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I would like to inquire about Mehndi & Mayoun Décor with Naqsh Events.',
        },
        {
          id: 'nikkah-engagement',
          title: 'Nikkah & Engagement Setups',
          description:
            'Serene floral arches, sheer ivory draping, filigree dividers, and intimate seating designed for sacred vows.',
          imageKey: 'nikkahArch' as const,
          galleryCategory: 'nikkah' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I would like to inquire about Nikkah & Engagement Setup packages.',
        },
        {
          id: 'walima',
          title: 'Walima Decorations',
          description:
            'Grand candlelit banquet styling with champagne-gold table runners, towering floral vessels, and romantic chandelier glow.',
          imageKey: 'heroWalima' as const,
          galleryCategory: 'walima' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I am looking for Walima Decoration concepts from Naqsh Events.',
        },
        {
          id: 'stage-floral',
          title: 'Stage & Floral Décor',
          description:
            'Architectural focal stages sculpted with lush fresh blooms, custom metalwork, and layered depth for timeless photographs.',
          imageKey: 'heroStage' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I would like to inquire about custom Stage & Floral Décor.',
        },
        {
          id: 'birthdays',
          title: 'Birthday Celebrations',
          description:
            'Elevated milestone dinners, curated dessert tables, and intimate floral lounges crafted for private gatherings.',
          imageKey: 'galaSetup' as const,
          galleryCategory: 'birthdays' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! I would like to plan a Birthday Celebration with Naqsh Events.',
        },
        {
          id: 'corporate',
          title: 'Corporate Events',
          description:
            'Polished executive galas, brand launches, and formal dining environments designed with understated authority.',
          imageKey: 'galaSetup' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'Assalam-o-Alaikum! We are exploring Corporate Event styling and production with Naqsh Events.',
        },
      ],
    },
    styles: {
      eyebrow: 'Signature Event Styles',
      heading: 'Aesthetic Worlds Tailored to You',
      subheading:
        'Explore our four signature design directions—each crafted to harmonize with your venue, wardrobe, and atmosphere.',
      ctaPrefix: 'Request',
      ctaSuffix: 'on WhatsApp',
      items: [
        {
          id: 'royal-gold',
          name: 'Royal Gold',
          tagline: 'Opulent Filigree · Crystal Illumination · Grandeur',
          description:
            'Inspired by regal South Asian architecture—hand-carved gold screens, cascading white blooms, warm chandelier brilliance, and ceremonial scale.',
          imageKey: 'heroStage' as const,
          palette: ['#C9A45C', '#A77B36', '#FFFDF8', '#30251C'],
          whatsappMsg:
            'Assalam-o-Alaikum! We love the Royal Gold signature style and would like to discuss it for our upcoming event.',
        },
        {
          id: 'elegant-ivory',
          name: 'Elegant Ivory',
          tagline: 'Candlelit Silk · Pearl Florals · Timeless Calm',
          description:
            'An understated symphony of pearl cream linens, tall gold tapers, white orchids, and soft architectural arches for serene sophistication.',
          imageKey: 'heroWalima' as const,
          palette: ['#F8F1E5', '#FFFDF8', '#D9BD83', '#E8DCC8'],
          whatsappMsg:
            'Assalam-o-Alaikum! We are drawn to the Elegant Ivory aesthetic and would love to explore options with Naqsh Events.',
        },
        {
          id: 'traditional-pakistani',
          name: 'Traditional Pakistani',
          tagline: 'Marigold Garlands · Brass Lanterns · Heritage Joy',
          description:
            'Vibrant festive artistry featuring draped gold textiles, carved wooden jhoolas, warm fairy canopies, and rich cultural motifs.',
          imageKey: 'heroMehndi' as const,
          palette: ['#A77B36', '#C9A45C', '#E8DCC8', '#30251C'],
          whatsappMsg:
            'Assalam-o-Alaikum! We would like to inquire about the Traditional Pakistani theme for our Mehndi/Mayoun.',
        },
        {
          id: 'modern-minimalist',
          name: 'Modern Minimalist',
          tagline: 'Sculptural Lines · Organic Botanicals · Airy Poise',
          description:
            'Clean geometric brushed-brass framing, asymmetrical garden florals, and sheer silk drapery that let natural daylight shine.',
          imageKey: 'nikkahArch' as const,
          palette: ['#FFFDF8', '#E8DCC8', '#C9A45C', '#30251C'],
          whatsappMsg:
            'Assalam-o-Alaikum! We are interested in the Modern Minimalist aesthetic for our celebration.',
        },
      ],
    },
    planner: {
      eyebrow: 'Interactive Event Concierge',
      heading: 'Plan My Event',
      subheading:
        'Shape your celebration in five thoughtful steps. Review your brief, save the date to your calendar, and send directly to Ahmad on WhatsApp.',
      stepLabel: 'Step',
      ofLabel: 'of',
      back: 'Previous',
      next: 'Continue',
      completeTitle: 'Your Event Brief Is Ready',
      completeSubtitle:
        'Everything is compiled for a seamless consultation. Send your celebration summary directly to WhatsApp or save the date.',
      sendWhatsapp: 'Send Plan on WhatsApp',
      saveDate: 'Save the Date (.ICS)',
      editPlan: 'Modify Selections',
      summaryLabels: {
        eventType: 'Celebration Type',
        date: 'Preferred Date',
        guests: 'Estimated Guests',
        mood: 'Design Mood',
        client: 'Host Contact',
        notes: 'Notes',
      },
      steps: {
        typeTitle: 'What are we celebrating?',
        typeOptions: [
          'Full Wedding Suite',
          'Nikkah Ceremony',
          'Mehndi / Mayoun',
          'Walima Reception',
          'Engagement',
          'Birthday Celebration',
          'Corporate Event',
        ],
        dateTitle: 'Select your preferred event date',
        dateHint: 'Choose a date from the calendar below (tentative dates welcome).',
        guestsTitle: 'Approximate guest count',
        guestOptions: [
          'Intimate (Up to 75 guests)',
          'Classic (75 – 200 guests)',
          'Grand (200 – 450 guests)',
          'Royal Gathering (450+ guests)',
        ],
        moodTitle: 'Choose your design mood',
        detailsTitle: 'Your contact details & special notes',
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your full name',
        phoneLabel: 'Phone / WhatsApp Number',
        phonePlaceholder: 'e.g. 0300 1234567',
        notesLabel: 'Additional Event Requirements (Optional)',
        notesPlaceholder:
          'Share preferred venue type (home, marquee, hotel), color inspirations, or specific ceremonies...',
        validationError: 'Please enter your name and phone number to prepare your brief.',
      },
    },
    gallery: {
      eyebrow: 'Portfolio Gallery',
      heading: 'Captured Atmospheres',
      subheading:
        'A curated look at floral architecture, candlelit receptions, and culturally rich spaces.',
      allFilter: 'All Celebrations',
      inquireCategory: 'Inquire About',
      viewImage: 'View full screen',
      closeLightbox: 'Close gallery viewer',
      prevImage: 'Previous photograph',
      nextImage: 'Next photograph',
      categories: {
        all: 'All',
        weddings: 'Weddings',
        mehndi: 'Mehndi',
        mayoun: 'Mayoun',
        nikkah: 'Nikkah',
        walima: 'Walima',
        birthdays: 'Birthdays',
      },
    },
    beforeAfter: {
      eyebrow: 'Spatial Transformation',
      heading: 'From an Empty Space to an Extraordinary Celebration',
      subheading:
        'Drag the champagne-gold divider to witness how architectural styling, candlelit tablescapes, and floral composition reimagine a blank canvas.',
      beforeLabel: 'Before Setup',
      afterLabel: 'Naqsh Transformation',
      dragInstruction: 'Drag or use arrow keys to compare',
      cta: 'Transform Your Venue',
      whatsappMsg:
        'Assalam-o-Alaikum! I saw the venue transformation on the Naqsh Events website and would love to discuss transforming our event space.',
    },
    whyChoose: {
      eyebrow: 'Why Choose Naqsh Events',
      heading: 'Craftsmanship You Can Feel',
      subheading:
        'Every element is guided by calm organization, bespoke artistry, and respect for the significance of your occasion.',
      features: [
        {
          title: 'Personalized Attention',
          description:
            'Every host receives dedicated guidance from initial concept discussions through to the final celebration hour.',
        },
        {
          title: 'Creative Event Concepts',
          description:
            'Original mood boards, harmonious color palettes, and bespoke spatial layouts tailored to your occasion.',
        },
        {
          title: 'Beautiful Floral Styling',
          description:
            'Thoughtfully composed fresh arrangements, arches, and tablescapes that bring natural warmth and grace.',
        },
        {
          title: 'Professional Event Setup',
          description:
            'Disciplined on-site execution, crisp finishing, and punctual readiness before your first guest arrives.',
        },
      ],
    },
    packages: {
      eyebrow: 'Event Packages',
      heading: 'Curated Experiences for Every Scale',
      subheading:
        'Select a starting tier as a foundation—every arrangement is tailored to your venue, guest list, and aesthetic preferences.',
      featuredTag: 'Signature Selection',
      cta: 'Get Quote on WhatsApp',
    },
    process: {
      eyebrow: 'Our Process',
      heading: 'A Seamless Journey From Sketch to Celebration',
      steps: [
        {
          number: '01',
          title: 'Contact Us',
          description:
            'Reach out via WhatsApp or our interactive planner with your celebration dates, occasion, and vision.',
        },
        {
          number: '02',
          title: 'Concept & Planning',
          description:
            'We collaborate on color palettes, floral direction, seating flow, and custom staging details.',
        },
        {
          number: '03',
          title: 'Design & Setup',
          description:
            'Our production crew brings every arch, textile, chandelier glow, and centerpiece into place with care.',
        },
        {
          number: '04',
          title: 'Celebrate & Enjoy',
          description:
            'Step into an extraordinary space with complete peace of mind while welcoming your loved ones.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Kind Words',
      heading: 'Reflections From Our Hosts',
    },
    faq: {
      eyebrow: 'Questions & Clarity',
      heading: 'Frequently Asked Questions',
      items: [
        {
          q: 'How early should I book my event?',
          a: 'We recommend connecting as soon as your celebration dates or venue preferences are finalized so we have generous time for concept design, floral sourcing, and custom staging. Reach out on WhatsApp anytime to check upcoming availability.',
        },
        {
          q: 'Do you provide customized wedding themes?',
          a: 'Yes. Every celebration is designed around your aesthetic preferences, cultural traditions, and venue architecture—whether you envision Royal Gold, Elegant Ivory, Traditional Pakistani, or Modern Minimalist styling.',
        },
        {
          q: 'Can you decorate home events?',
          a: 'Yes, we regularly style intimate home ceremonies including Mayoun, Dholki, Mehndi, Nikkah, and family dinners, tailoring lighting, floral backdrops, and seating layouts to suit residential lawns and courtyards.',
        },
        {
          q: 'Can I request a specific decoration style?',
          a: 'Certainly. You are welcome to share reference photos, color palettes, floral choices, or heritage motifs during our consultation, and we will build a tailored visual direction around them.',
        },
        {
          q: 'How can I discuss my event requirements?',
          a: 'You can start a direct conversation with us on WhatsApp at 0325 7544447 or complete our five-step Plan My Event builder above to share your date, guest count, and preferred mood.',
        },
      ],
    },
    contact: {
      eyebrow: 'Private Consultation',
      heading: "Let's Create Something Beautiful Together",
      subheading:
        'Whether you are beginning early wedding conversations or refining a milestone celebration, connect directly with our team.',
      chatWhatsapp: 'Chat on WhatsApp',
      callNow: 'Call Now',
      copyNumber: 'Copy Number',
      copiedPhone: 'Phone number copied to clipboard',
      copiedAddress: 'Address copied to clipboard',
      copyAddress: 'Copy Address',
      getDirections: 'Get Directions',
      qrTitle: 'Scan to Chat on WhatsApp',
      qrSubtitle: 'Point your phone camera to start an instant conversation',
      whatsappMsg:
        'Assalam-o-Alaikum Naqsh Events! I would like to schedule a consultation for an upcoming celebration.',
    },
    footer: {
      description:
        'A luxury Pakistani wedding, event planning, and bespoke floral decoration house dedicated to crafting timeless, deeply memorable celebrations.',
      quickLinks: 'Navigation',
      servicesTitle: 'Celebrations',
      connectTitle: 'Direct Contact',
      urduClosing: 'ہر خوشی کو یادگار بنائیں',
      rights: 'All rights reserved.',
    },
    floatingWa: {
      greeting:
        'Assalam-o-Alaikum! Planning a special celebration? Let’s create something beautiful together.',
      cta: 'Message Us',
      dismiss: 'Dismiss greeting',
      whatsappMsg:
        'Assalam-o-Alaikum! Planning a special celebration and would love to speak with Naqsh Events by Ahmad.',
    },
  },

  ur: {
    nav: {
      home: 'صفحہ اول',
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      gallery: 'گیلری',
      process: 'طریقہ کار',
      contact: 'رابطہ',
      bookWhatsapp: 'واٹس ایپ پر بک کریں',
      langSwitch: 'EN',
      menuOpen: 'مینو کھولیں',
      menuClose: 'مینو بند کریں',
    },
    hero: {
      kicker: 'نقش ایونٹس بائے احمد',
      headlineStart: 'ایسے لمحات کی تخلیق جو',
      headlineItalic: 'یادگار',
      headlineEnd: 'بن جائیں',
      subtitle:
        'شاہانہ شادی کی تقریبات سے لے کر پُروقار نجی محفلوں تک، نقش ایونٹس آپ کے خوابوں کو خوبصورت حقیقت میں بدلتا ہے۔',
      urduLine: 'آپ کے خاص لمحات، ہماری خوبصورت تخلیق',
      ctaPlan: 'تقریب کی منصوبہ بندی کریں',
      ctaWhatsapp: 'واٹس ایپ پر بات کریں',
      scrollLabel: 'مزید دیکھیں',
      whatsappMessage:
        'السلام علیکم! میں نقش ایونٹس بائے احمد کے ساتھ اپنی آنے والی تقریب کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔',
    },
    marquee: [
      'شادیاں',
      'مہندی',
      'مایوں',
      'نکاح',
      'ولیمہ',
      'منگنی',
      'سالگرہ',
      'کارپوریٹ تقریبات',
    ],
    about: {
      eyebrow: 'نقش ایونٹس کا تعارف',
      heading: 'جہاں نفاست اور جشن یکجا ہوتے ہیں',
      p1: 'ہر تقریب ایک کہانی، خاندانی محبت اور نسلوں تک یاد رہنے والے لمحات کی امین ہوتی ہے۔ نقش ایونٹس بائے احمد میں ہم ایسا ماحول تخلیق کرتے ہیں جو پاکستانی ثقافت کی دلکشی اور نفیس فنِ تعمیر کا حسین امتزاج ہو۔',
      p2: 'پہلے تخلیقی خاکے اور روشنی کے انتخاب سے لے کر شمعوں سے روشن استقبال تک، ہماری ٹیم ہر شادی، نکاح، مہندی اور نجی محفل کو مکمل توجہ اور خلوص کے ساتھ سجاتی ہے۔',
      quote: 'ایسا ڈیزائن جو یادوں میں ہمیشہ تازہ رہے اور ہر لمحہ بے مثال لگے۔',
      pillars: [
        { label: 'منفرد انتخاب', detail: 'آپ کے ذوق کے مطابق رنگ اور پھول' },
        { label: 'ثقافتی وقار', detail: 'روایات اور جدید جمالیات کا امتزاج' },
        { label: 'بہترین انتظام', detail: 'تصور سے تکمیل تک مکمل ذمہ داری' },
      ],
      cta: 'اپنے تصور پر بات کریں',
      whatsappMessage:
        'السلام علیکم! میں نے نقش ایونٹس کی ویب سائٹ دیکھی اور احمد سے اپنی تقریب کے تصور پر بات کرنا چاہتا ہوں۔',
    },
    services: {
      eyebrow: 'ہماری خدمات',
      heading: 'ہر تقریب کے لیے خاص اہتمام',
      subheading:
        'سات خصوصی شعبے جو آپ کی خوشیوں کے ہر مرحلے میں ہم آہنگی، پھولوں کی دلکشی اور پُروقار ماحول پیدا کرتے ہیں۔',
      explore: 'مزید دیکھیں',
      inquire: 'واٹس ایپ پر رابطہ کریں',
      items: [
        {
          id: 'wedding-planning',
          title: 'مکمل شادی کی منصوبہ بندی',
          description:
            'شادی کی تمام تقریبات کے لیے تخلیقی رہنمائی، جگہ کی ترتیب اور آغاز سے اختتام تک مکمل نگرانی۔',
          imageKey: 'heroStage' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'السلام علیکم! میں نقش ایونٹس سے مکمل شادی کی منصوبہ بندی کے بارے میں بات کرنا چاہتا ہوں۔',
        },
        {
          id: 'mehndi-mayoun',
          title: 'مہندی اور مایوں کی سجاوٹ',
          description:
            'گیندے کے پھولوں، پیتل کے فانوسوں، ریشمی چھتریوں اور روایتی جھولے کے ساتھ دلکش ماحول۔',
          imageKey: 'heroMehndi' as const,
          galleryCategory: 'mehndi' as const,
          whatsappMsg:
            'السلام علیکم! میں مہندی اور مایوں کی سجاوٹ کے بارے میں معلومات حاصل کرنا چاہتا ہوں۔',
        },
        {
          id: 'nikkah-engagement',
          title: 'نکاح اور منگنی کا انتظام',
          description:
            'سفید گلابوں کی محراب، آئیوری ریشمی پردے اور پُرسکون نشستوں کے ساتھ پاکیزہ لمحات کی آرائش۔',
          imageKey: 'nikkahArch' as const,
          galleryCategory: 'nikkah' as const,
          whatsappMsg:
            'السلام علیکم! مجھے نکاح اور منگنی کے سیٹ اپ کے حوالے سے تفصیلات درکار ہیں۔',
        },
        {
          id: 'walima',
          title: 'ولیمہ کی خصوصی آرائش',
          description:
            'شمعوں، شیمپین گولڈ رنرز، بلند گلدانوں اور فانوس کی روشنی کے ساتھ شاہانہ استقبالیہ۔',
          imageKey: 'heroWalima' as const,
          galleryCategory: 'walima' as const,
          whatsappMsg:
            'السلام علیکم! میں ولیمہ کی سجاوٹ کے لیے نقش ایونٹس سے رابطہ کر رہا ہوں۔',
        },
        {
          id: 'stage-floral',
          title: 'اسٹیج اور پھولوں کی آرائش',
          description:
            'تازہ پھولوں اور سنہری جالیوں سے تیار کردہ منفرد مرکزی اسٹیج جو تصویروں کو یادگار بنا دے۔',
          imageKey: 'heroStage' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'السلام علیکم! میں اسٹیج اور پھولوں کی آرائش کے حوالے سے پوچھنا چاہتا ہوں۔',
        },
        {
          id: 'birthdays',
          title: 'سالگرہ کی تقریبات',
          description:
            'نجی عشائیے، خوبصورت میز آرائش اور خاص مواقع کے لیے پُروقار سجاوٹ۔',
          imageKey: 'galaSetup' as const,
          galleryCategory: 'birthdays' as const,
          whatsappMsg:
            'السلام علیکم! میں سالگرہ کی تقریب کی منصوبہ بندی کے لیے رابطہ کر رہا ہوں۔',
        },
        {
          id: 'corporate',
          title: 'کارپوریٹ تقریبات',
          description:
            'کاروباری عشائیوں، برانڈ لانچ اور رسمی تقریبات کے لیے باوقار اور نفیس ماحول۔',
          imageKey: 'galaSetup' as const,
          galleryCategory: 'weddings' as const,
          whatsappMsg:
            'السلام علیکم! ہمیں کارپوریٹ تقریب کے انتظامات کے لیے نقش ایونٹس کی خدمات درکار ہیں۔',
        },
      ],
    },
    styles: {
      eyebrow: 'نمایاں انداز',
      heading: 'آپ کے ذوق کے مطابق جمالیاتی دنیا',
      subheading:
        'ہمارے چار خصوصی انداز دیکھیں—ہر ایک آپ کے مقام، لباس اور ماحول سے ہم آہنگ ہونے کے لیے ترتیب دیا گیا ہے۔',
      ctaPrefix: 'دریافت کریں:',
      ctaSuffix: 'واٹس ایپ پر',
      items: [
        {
          id: 'royal-gold',
          name: 'شاہانہ سنہری',
          tagline: 'نقش و نگار · فانوس کی چمک · شاہانہ وقار',
          description:
            'سنہری جالیوں، سفید پھولوں کی بارش اور پُروقار روشنی کے ساتھ شاہی طرزِ تعمیر سے متاثر ماحول۔',
          imageKey: 'heroStage' as const,
          palette: ['#C9A45C', '#A77B36', '#FFFDF8', '#30251C'],
          whatsappMsg:
            'السلام علیکم! ہمیں شاہانہ سنہری انداز بے حد پسند آیا اور ہم اپنی تقریب کے لیے اس پر بات کرنا چاہتے ہیں۔',
        },
        {
          id: 'elegant-ivory',
          name: 'نفیس آئیوری',
          tagline: 'شمعوں کی روشنی · سفید پھول · پُرسکون نفاست',
          description:
            'موتیوں جیسی کریم چادروں، سنہری شمع دانوں اور سفید پھولوں کے ساتھ ایک سادہ مگر بے حد پُراثر امتزاج۔',
          imageKey: 'heroWalima' as const,
          palette: ['#F8F1E5', '#FFFDF8', '#D9BD83', '#E8DCC8'],
          whatsappMsg:
            'السلام علیکم! ہم نفیس آئیوری انداز کے حوالے سے تفصیلات جاننا چاہتے ہیں۔',
        },
        {
          id: 'traditional-pakistani',
          name: 'روایتی پاکستانی',
          tagline: 'گیندے کے ہار · پیتل کے فانوس · ثقافتی رنگ',
          description:
            'سنہری ریشم، لکڑی کے جھولے اور روایتی چراغاں کے ساتھ خوشیوں بھرا دیسی ماحول۔',
          imageKey: 'heroMehndi' as const,
          palette: ['#A77B36', '#C9A45C', '#E8DCC8', '#30251C'],
          whatsappMsg:
            'السلام علیکم! ہم مہندی/مایوں کے لیے روایتی پاکستانی انداز کے بارے میں پوچھنا چاہتے ہیں۔',
        },
        {
          id: 'modern-minimalist',
          name: 'جدید سادگی',
          tagline: 'جدید خطوط · قدرتی پھول · کھلی فضا',
          description:
            'برشڈ گولڈ فریم، متوازن پھولوں اور ملائم ریشمی پردوں کے ساتھ ہلکا پھلکا اور جدید تاثر۔',
          imageKey: 'nikkahArch' as const,
          palette: ['#FFFDF8', '#E8DCC8', '#C9A45C', '#30251C'],
          whatsappMsg:
            'السلام علیکم! ہمیں اپنی تقریب کے لیے جدید سادگی والا انداز درکار ہے۔',
        },
      ],
    },
    planner: {
      eyebrow: 'انٹرایکٹو ایونٹ پلانر',
      heading: 'اپنی تقریب کی منصوبہ بندی کریں',
      subheading:
        'پانچ آسان مراحل میں اپنی تقریب کی تفصیلات منتخب کریں، تاریخ محفوظ کریں اور براہِ راست واٹس ایپ پر بھیجیں۔',
      stepLabel: 'مرحلہ',
      ofLabel: 'از',
      back: 'پچھلا',
      next: 'آگے بڑھیں',
      completeTitle: 'آپ کی تقریب کا خلاصہ تیار ہے',
      completeSubtitle:
        'فوری مشاورت کے لیے تمام تفصیلات براہِ راست واٹس ایپ پر بھیجیں یا تاریخ اپنے کیلنڈر میں محفوظ کریں۔',
      sendWhatsapp: 'واٹس ایپ پر بھیجیں',
      saveDate: 'تاریخ محفوظ کریں (.ICS)',
      editPlan: 'تبدیلی کریں',
      summaryLabels: {
        eventType: 'تقریب کی نوعیت',
        date: 'تاریخ',
        guests: 'مہمانوں کی تعداد',
        mood: 'پسندیدہ انداز',
        client: 'میزبان',
        notes: 'خصوصی ہدایات',
      },
      steps: {
        typeTitle: 'آپ کون سی تقریب منا رہے ہیں؟',
        typeOptions: [
          'مکمل شادی',
          'نکاح کی تقریب',
          'مہندی / مایوں',
          'ولیمہ استقبالیہ',
          'منگنی',
          'سالگرہ کی تقریب',
          'کارپوریٹ ایونٹ',
        ],
        dateTitle: 'تقریب کی متوقع تاریخ منتخب کریں',
        dateHint: 'نیچے دیے گئے کیلنڈر سے تاریخ چنیں۔',
        guestsTitle: 'مہمانوں کی اندازاً تعداد',
        guestOptions: [
          'مختصر محفل (75 تک مہمان)',
          'متوسط (75 تا 200 مہمان)',
          'بڑی تقریب (200 تا 450 مہمان)',
          'شاہانہ اجتماع (450+ مہمان)',
        ],
        moodTitle: 'اپنا پسندیدہ ڈیزائن منتخب کریں',
        detailsTitle: 'آپ کا نام، فون نمبر اور تفصیلات',
        nameLabel: 'مکمل نام',
        namePlaceholder: 'اپنا مکمل نام درج کریں',
        phoneLabel: 'فون / واٹس ایپ نمبر',
        phonePlaceholder: 'مثلاً 0300 1234567',
        notesLabel: 'اضافی تفصیلات (اختیاری)',
        notesPlaceholder:
          'مقام کی نوعیت (گھر، مارکی، ہوٹل) یا رنگوں کی پسند تحریر کریں...',
        validationError: 'براہ کرم اپنا نام اور فون نمبر درج کریں۔',
      },
    },
    gallery: {
      eyebrow: 'پورٹ فولیو گیلری',
      heading: 'سجائے گئے خوبصورت لمحات',
      subheading:
        'پھولوں کی آرائش، شمعوں سے روشن استقبالیہ اور ثقافتی دلکشی کی ایک جھلک۔',
      allFilter: 'تمام تقریبات',
      inquireCategory: 'دریافت کریں:',
      viewImage: 'بڑی تصویر دیکھیں',
      closeLightbox: 'گیلری بند کریں',
      prevImage: 'پچھلی تصویر',
      nextImage: 'اگلی تصویر',
      categories: {
        all: 'سب',
        weddings: 'شادیاں',
        mehndi: 'مہندی',
        mayoun: 'مایوں',
        nikkah: 'نکاح',
        walima: 'ولیمہ',
        birthdays: 'سالگرہ',
      },
    },
    beforeAfter: {
      eyebrow: 'فضائی تبدیلی',
      heading: 'خالی ہال سے ایک غیر معمولی جشن تک',
      subheading:
        'سنہری سلائیڈر کو دائیں بائیں حرکت دے کر دیکھیں کہ کس طرح آرائش، روشنی اور پھول ایک سادہ جگہ کو بدل دیتے ہیں۔',
      beforeLabel: 'آرائش سے قبل',
      afterLabel: 'نقش کی تخلیق',
      dragInstruction: 'موازنے کے لیے سلائیڈر کھینچیں',
      cta: 'اپنے ہال کو سجائیں',
      whatsappMsg:
        'السلام علیکم! میں نے آپ کی ویب سائٹ پر ہال کی تبدیلی دیکھی اور اپنی تقریب کے مقام کی سجاوٹ پر بات کرنا چاہتا ہوں۔',
    },
    whyChoose: {
      eyebrow: 'نقش ایونٹس کا انتخاب کیوں؟',
      heading: 'ایسی مہارت جو ہر تفصیل میں جھلکے',
      subheading:
        'منظم منصوبہ بندی، تخلیقی نفاست اور آپ کی تقریب کے وقار کا مکمل احترام ہماری پہچان ہے۔',
      features: [
        {
          title: 'ذاتی توجہ',
          description:
            'ابتدائی مشورے سے لے کر تقریب کے اختتام تک ہر میزبان کو مکمل اور براہِ راست رہنمائی فراہم کی جاتی ہے۔',
        },
        {
          title: 'تخلیقی تصورات',
          description:
            'ہر موقع کی مناسبت سے منفرد رنگ، خاکے اور جگہ کی بہترین ترتیب تیار کی جاتی ہے۔',
        },
        {
          title: 'دلکش پھولوں کی آرائش',
          description:
            'تازہ پھولوں کی محرابیں اور میزوں کی سجاوٹ جو فضا میں قدرتی خوبصورتی بکھیر دیتی ہے۔',
        },
        {
          title: 'پیشہ ورانہ انتظام',
          description:
            'مہمانوں کی آمد سے قبل بروقت، مضبوط اور نفاست سے مکمل کی گئی تنصیب۔',
        },
      ],
    },
    packages: {
      eyebrow: 'ایونٹ پیکجز',
      heading: 'ہر پیمانے کی تقریب کے لیے موزوں انتخاب',
      subheading:
        'بنیادی پیکج منتخب کریں—ہر سجاوٹ آپ کے مقام، مہمانوں اور پسند کے مطابق ترتیب دی جاتی ہے۔',
      featuredTag: 'نمایاں انتخاب',
      cta: 'واٹس ایپ پر کوٹیشن حاصل کریں',
    },
    process: {
      eyebrow: 'ہمارا طریقہ کار',
      heading: 'خواب سے حقیقت تک ایک ہموار سفر',
      steps: [
        {
          number: '01',
          title: 'رابطہ کریں',
          description:
            'واٹس ایپ یا ایونٹ پلانر کے ذریعے اپنی تاریخ، تقریب اور خیالات ہمارے ساتھ بانٹیں۔',
        },
        {
          number: '02',
          title: 'تصور اور منصوبہ بندی',
          description:
            'ہم رنگوں، پھولوں، نشستوں اور اسٹیج کے ڈیزائن پر مل کر حتمی شکل تیار کرتے ہیں۔',
        },
        {
          number: '03',
          title: 'ڈیزائن اور تنصیب',
          description:
            'ہماری ٹیم ہر محراب، کپڑے، روشنی اور گلدان کو انتہائی نفاست سے جگہ پر نصب کرتی ہے۔',
        },
        {
          number: '04',
          title: 'خوشیاں منائیں',
          description:
            'مکمل اطمینان کے ساتھ اپنی خوبصورت تقریب میں قدم رکھیں اور اپنے پیاروں کا استقبال کریں۔',
        },
      ],
    },
    testimonials: {
      eyebrow: 'میزبانوں کے تاثرات',
      heading: 'ہمارے معزز مہمانوں کی رائے',
    },
    faq: {
      eyebrow: 'عمومی سوالات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      items: [
        {
          q: 'مجھے اپنی تقریب کی بکنگ کتنی جلدی کرانی چاہیے؟',
          a: 'جیسے ہی آپ کی تقریب کی تاریخیں یا مقام طے ہو جائیں، ہم سے رابطہ کرنا بہتر ہوتا ہے تاکہ ڈیزائن اور پھولوں کی تیاری کے لیے مناسب وقت مل سکے۔ فوری دستیابی کے لیے واٹس ایپ پر پیغام بھیجیں۔',
        },
        {
          q: 'کیا آپ ذاتی پسند کے مطابق شادی کے تھیم فراہم کرتے ہیں؟',
          a: 'جی ہاں، ہر تقریب آپ کے ذوق، روایات اور ہال کے طرز کے مطابق سجائی جاتی ہے—چاہے آپ کو شاہانہ سنہری انداز پسند ہو یا جدید سادگی۔',
        },
        {
          q: 'کیا آپ گھریلو تقریبات کی سجاوٹ بھی کرتے ہیں؟',
          a: 'جی بالکل، ہم گھر میں ہونے والی مایوں، ڈھولکی، مہندی، نکاح اور نجی عشائیوں کی سجاوٹ بھی کرتے ہیں۔',
        },
        {
          q: 'کیا میں کسی خاص ڈیزائن یا انداز کی فرمائش کر سکتا ہوں؟',
          a: 'یقیناً، آپ مشاورت کے دوران اپنی پسند کی تصاویر یا رنگوں کے نمونے دکھا سکتے ہیں، جن کی روشنی میں ہم آپ کی تقریب کا خصوصی ڈیزائن تیار کریں گے۔',
        },
        {
          q: 'میں اپنی تقریب کی تفصیلات پر بات کیسے کر سکتا ہوں؟',
          a: 'آپ 0325 7544447 پر براہِ راست واٹس ایپ کر سکتے ہیں یا اوپر موجود ایونٹ پلانر کے ذریعے اپنی تفصیلات بھیج سکتے ہیں۔',
        },
      ],
    },
    contact: {
      eyebrow: 'نجی مشاورت',
      heading: 'آئیے مل کر کچھ خوبصورت تخلیق کریں',
      subheading:
        'چاہے آپ شادی کی ابتدائی تیاری کر رہے ہوں یا کسی خاص تقریب کو حتمی شکل دے رہے ہوں، ہماری ٹیم سے براہِ راست رابطہ کریں۔',
      chatWhatsapp: 'واٹس ایپ پر بات کریں',
      callNow: 'ابھی کال کریں',
      copyNumber: 'نمبر کاپی کریں',
      copiedPhone: 'فون نمبر کاپی ہو گیا',
      copiedAddress: 'پتہ کاپی ہو گیا',
      copyAddress: 'پتہ کاپی کریں',
      getDirections: 'راستہ دیکھیں',
      qrTitle: 'واٹس ایپ کے لیے اسکین کریں',
      qrSubtitle: 'فوری گفتگو شروع کرنے کے لیے کیمرے سے اسکین کریں',
      whatsappMsg:
        'السلام علیکم نقش ایونٹس! میں اپنی آنے والی تقریب کے لیے مشاورت کرنا چاہتا ہوں۔',
    },
    footer: {
      description:
        'پاکستانی شادیوں، تقریبات کی منصوبہ بندی اور نفیس پھولوں کی سجاوٹ کا ایک معتبر نام جو ہر خوشی کو لازوال بناتا ہے۔',
      quickLinks: 'روابط',
      servicesTitle: 'تقریبات',
      connectTitle: 'براہِ راست رابطہ',
      urduClosing: 'ہر خوشی کو یادگار بنائیں',
      rights: 'جملہ حقوق محفوظ ہیں۔',
    },
    floatingWa: {
      greeting:
        'السلام علیکم! کیا آپ کسی خاص تقریب کی منصوبہ بندی کر رہے ہیں؟ آئیے مل کر کچھ خوبصورت تخلیق کریں۔',
      cta: 'پیغام بھیجیں',
      dismiss: 'بند کریں',
      whatsappMsg:
        'السلام علیکم! میں ایک خاص تقریب کی منصوبہ بندی کر رہا ہوں اور نقش ایونٹس بائے احمد سے بات کرنا چاہتا ہوں۔',
    },
  },
} as const;
