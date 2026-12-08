/**
 * ============================================================================
 * EDITABLE BUSINESS CONFIGURATION — NAQSH EVENTS BY AHMAD
 * Update phone, location, social links, gallery photographs, packages, or
 * verified client testimonials here without touching component code.
 * ============================================================================
 */

export interface GalleryItem {
  id: string;
  category: 'weddings' | 'mehndi' | 'mayoun' | 'nikkah' | 'walima' | 'birthdays';
  imageUrl: string;
  titleEn: string;
  titleUr: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  eventType: string;
  quote: string;
  dateLabel?: string;
}

export interface PackageItem {
  id: 'essential' | 'signature' | 'royal';
  featured?: boolean;
  /** Optional: leave empty string until verified pricing is added by owner */
  price?: string;
  nameEn: string;
  nameUr: string;
  subtitleEn: string;
  subtitleUr: string;
  featuresEn: string[];
  featuresUr: string[];
}

export const BUSINESS_CONFIG = {
  businessName: 'Naqsh Events',
  brandName: 'Naqsh Events by Ahmad',
  whatsappNumber: '923257544447',
  displayPhoneNumber: '0325 7544447',
  whatsappUrl: 'https://wa.me/923257544447',
  callUrl: 'tel:+923257544447',

  /**
   * Editable Location:
   * Leave `address` empty until a verified physical office address is configured.
   * Map, Copy Address, and Directions automatically appear once `address` is non-empty.
   */
  location: {
    address: '',
    googleMapsEmbedUrl: '',
    directionsUrl: '',
  },

  /**
   * Editable Social Links:
   * Leave empty to automatically hide unconfigured social sections/links.
   */
  social: {
    instagramHandle: '',
    instagramUrl: '',
  },

  /**
   * Generated editorial assets stored locally for instant, reliable rendering.
   * Replace any URL with your own photographed event images at any time.
   */
  images: {
    heroStage: '/src/assets/images/hero_royal_nikkah_stage_1796749916279.jpg',
    heroMehndi: '/src/assets/images/hero_mehndi_festive_1796749918720.jpg',
    heroWalima: '/src/assets/images/hero_walima_ivory_banquet_1796749917687.jpg',
    nikkahArch: '/src/assets/images/nikkah_arch_editorial_1796749918348.jpg',
    emptyVenue: '/src/assets/images/empty_venue_before_1796749918749.jpg',
    galaSetup: '/src/assets/images/corporate_birthday_gala_1796749919402.jpg',
  },

  /**
   * Editable Portfolio Gallery Configuration Array
   */
  galleryItems: [
    {
      id: 'gal-1',
      category: 'weddings',
      imageUrl: '/src/assets/images/hero_royal_nikkah_stage_1796749916279.jpg',
      titleEn: 'Grand Filigree & White Rose Reception Stage',
      titleUr: 'شاہانہ سنہری جالی اور سفید گلابوں کا استقبالیہ اسٹیج',
      aspect: 'landscape',
    },
    {
      id: 'gal-2',
      category: 'nikkah',
      imageUrl: '/src/assets/images/nikkah_arch_editorial_1796749918348.jpg',
      titleEn: 'Ivory Silk & Brushed Gold Nikkah Canopy',
      titleUr: 'آئیوری ریشم اور سنہری محراب کے ساتھ نکاح کا انتظام',
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      category: 'mehndi',
      imageUrl: '/src/assets/images/hero_mehndi_festive_1796749918720.jpg',
      titleEn: 'Courtyard Marigold & Brass Lantern Mehndi',
      titleUr: 'گیندے کے پھولوں اور پیتل کے فانوسوں سے سجا مہندی صحن',
      aspect: 'landscape',
    },
    {
      id: 'gal-4',
      category: 'walima',
      imageUrl: '/src/assets/images/hero_walima_ivory_banquet_1796749917687.jpg',
      titleEn: 'Candlelit Champagne & Ivory Walima Banquet',
      titleUr: 'شمعوں اور شیمپین گولڈ آرائش کے ساتھ ولیمہ ہال',
      aspect: 'landscape',
    },
    {
      id: 'gal-5',
      category: 'mayoun',
      imageUrl: '/src/assets/images/hero_mehndi_festive_1796749918720.jpg',
      titleEn: 'Saffron & Gold Silk Jhoola Mayoun Setting',
      titleUr: 'زعفرانی اور سنہری ریشمی جھولے کے ساتھ مایوں کی محفل',
      aspect: 'square',
    },
    {
      id: 'gal-6',
      category: 'birthdays',
      imageUrl: '/src/assets/images/corporate_birthday_gala_1796749919402.jpg',
      titleEn: 'Intimate Amber-Lit Milestone Dinner',
      titleUr: 'سالگرہ اور نجی ضیافت کے لیے پُروقار میز آرائش',
      aspect: 'portrait',
    },
  ] as GalleryItem[],

  /**
   * Editable Event Packages
   * Leave `price` omitted or empty until verified pricing is supplied by owner.
   */
  packages: [
    {
      id: 'essential',
      featured: false,
      price: '',
      nameEn: 'Essential',
      nameUr: 'ایسینشل پیکج',
      subtitleEn: 'Refined styling for intimate home ceremonies & gatherings',
      subtitleUr: 'گھریلو تقریبات اور مختصر محفلوں کے لیے نفیس آرائش',
      featuresEn: [
        'Bespoke floral backdrop & focal stage styling',
        'Coordinated seating & linen color palette',
        'Ambient accent lighting & candle styling',
        'Dedicated on-site setup & coordination',
      ],
      featuresUr: [
        'تقریب کے مطابق خوبصورت پھولوں کا بیک ڈراپ اور اسٹیج',
        'ہم آہنگ نشستیں اور کپڑوں کے رنگوں کا انتخاب',
        'ملائم روشنی اور شمعوں کی آرائش',
        'موقع پر مکمل تنصیب اور نگرانی',
      ],
    },
    {
      id: 'signature',
      featured: true,
      price: '',
      nameEn: 'Signature',
      nameUr: 'سگنیچر پیکج',
      subtitleEn: 'Our curated full-venue transformation for milestone celebrations',
      subtitleUr: 'شادی کی مرکزی تقریبات کے لیے مکمل ہال یا لان کی دلکش آرائش',
      featuresEn: [
        'Custom architectural stage & floral installations',
        'Grand entrance walkway & welcome signage',
        'Full guest table centerpieces & candlelit runners',
        'Mood-mapped architectural uplighting & chandelier accents',
        'End-to-end event timeline & vendor coordination',
      ],
      featuresUr: [
        'منفرد ڈیزائن کا مرکزی اسٹیج اور پھولوں کی تنصیب',
        'شاندار استقبالیہ راستہ اور خوش آمدید بورڈ',
        'مہمانوں کی تمام میزوں کے لیے مرکزِ نگاہ گلدان اور شمعیں',
        'ماحول کے مطابق روشنی اور فانوس کی آرائش',
        'ابتدا سے اختتام تک مکمل تقریب کی منصوبہ بندی',
      ],
    },
    {
      id: 'royal',
      featured: false,
      price: '',
      nameEn: 'Royal',
      nameUr: 'رائل پیکج',
      subtitleEn: 'Multi-day bespoke wedding production & custom art direction',
      subtitleUr: 'شادی کی تمام تقریبات کے لیے شاہانہ اور مکمل ذاتی نوعیت کا انتظام',
      featuresEn: [
        'Complete multi-event aesthetic direction (Mayoun to Walima)',
        'Handcrafted filigree arches, custom drapes & statement florals',
        'Bespoke lounge zones & VIP hospitality styling',
        'Full venue spatial design, sound & theatrical lighting',
        'Dedicated creative director & full production crew on-site',
      ],
      featuresUr: [
        'مایوں سے ولیمہ تک تمام تقریبات کا مربوط اور منفرد تصور',
        'سنہری جالی کی محرابیں، خاص پردے اور غیر معمولی پھولوں کی سجاوٹ',
        'مہمانوں کے لیے خصوصی لاؤنج اور وی آئی پی نشست گاہ',
        'مکمل جگہ کی ترتیب، آواز اور تھیٹریکل روشنی کا انتظام',
        'تقریب کے دوران خصوصی کری ایٹو ڈائریکٹر اور ٹیم کی موجودگی',
      ],
    },
  ] as PackageItem[],

  /**
   * Editable Client Testimonials:
   * IMPORTANT: Keep empty until genuine verified customer feedback is added.
   * Empty testimonial cards are automatically hidden so no fabricated reviews appear.
   */
  testimonials: [] as TestimonialItem[],
} as const;
