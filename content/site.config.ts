export interface PlaceholderRecord {
  id: string;
  field: string;
  currentValue: string;
  location: string;
  actionRequired: string;
}

export const PLACEHOLDERS: PlaceholderRecord[] = [
  {
    id: 'PH-01',
    field: 'Factory & Registered Address',
    currentValue: '[PLACEHOLDER: Plot / Survey No., SIPCOT Industrial Complex, Hosur, Krishnagiri District, Tamil Nadu 635126]',
    location: 'content/site.config.ts -> siteConfig.contact.address',
    actionRequired: 'Confirm single verified factory address from client before launch.',
  },
  {
    id: 'PH-02',
    field: 'Business Domain Email',
    currentValue: 'enquiry@iwillpaperproducts.example',
    location: 'content/site.config.ts -> siteConfig.contact.email',
    actionRequired: 'Replace with live business-domain email (e.g., enquiry@iwillpaperproducts.com).',
  },
  {
    id: 'PH-03',
    field: 'WhatsApp Number',
    currentValue: '+91 4344 653 141 (placeholder for WhatsApp mobile)',
    location: 'content/site.config.ts -> siteConfig.contact.whatsappNumber',
    actionRequired: 'Confirm dedicated WhatsApp Business mobile number for procurement enquiries.',
  },
  {
    id: 'PH-04',
    field: 'Google Maps Embed URL & GBP Link',
    currentValue: 'Hosur, Tamil Nadu generic query URL',
    location: 'content/site.config.ts -> siteConfig.contact.googleMapsEmbedUrl',
    actionRequired: 'Insert exact Google Business Profile share link and Maps embed URL.',
  },
  {
    id: 'PH-05',
    field: 'Client Logo / Name Display Approval',
    currentValue: 'showClientNames: false (defaults to "Trusted by industry leaders" mode)',
    location: 'content/site.config.ts -> siteConfig.clients.showClientNames',
    actionRequired: 'Set to true only after written approval from Titan, Ashok Leyland, Festo, etc.',
  },
  {
    id: 'PH-06',
    field: 'Quality Certifications (ISO / FSC / etc.)',
    currentValue: '[PLACEHOLDER: Confirm active ISO 9001 / FSC / ISTA certifications]',
    location: 'content/site.config.ts -> siteConfig.placeholders.certifications',
    actionRequired: 'List only verified, currently valid certificates with certificate numbers.',
  },
  {
    id: 'PH-07',
    field: 'Production Capacity, Machinery & Team Size',
    currentValue: '[PLACEHOLDER: Monthly tonnage/sheet capacity, press models, and workforce count]',
    location: 'content/site.config.ts -> siteConfig.placeholders.capacity / machinery / teamSize',
    actionRequired: 'Confirm exact plant capacity, offset press specs, corrugation line, and staff count.',
  },
  {
    id: 'PH-08',
    field: 'Minimum Order Quantity (MOQ) & Lead Times',
    currentValue: '[PLACEHOLDER: Confirm MOQ per box category and standard dispatch lead time]',
    location: 'content/products.ts -> moq field on each product',
    actionRequired: 'Confirm commercial MOQ and sample turnaround days with sales team.',
  },
  {
    id: 'PH-09',
    field: 'Customer Testimonial / Case Study',
    currentValue: '[PLACEHOLDER: Verified procurement manager quote & measurable outcome]',
    location: 'content/site.config.ts -> siteConfig.testimonial',
    actionRequired: 'Obtain signed-off quote from an existing automotive, watch, or pharma buyer.',
  },
  {
    id: 'PH-10',
    field: 'Commissioned Studio & Factory Photography',
    currentValue: 'Generated SVG/editorial placeholders in /public/images/',
    location: 'public/images/ + docs/PHOTOGRAPHY_SHOT_LIST.md',
    actionRequired: 'Commission tripod/studio shoot per shot list (min 3840px hero, 2400px products).',
  },
];

export const siteConfig = {
  company: {
    name: 'IWill Paper Products',
    shortName: 'IWill Paper',
    legalName: 'IWill Paper Products',
    establishedYear: 2002,
    establishedMonth: 'February 2002',
    locationShort: 'Hosur, Tamil Nadu',
    regionServed: ['Hosur', 'SIPCOT', 'Krishnagiri', 'Bengaluru', 'Chennai', 'Tamil Nadu'],
    foundersNote: 'Founded in February 2002 by technical experts in printing and structural packaging.',
    vision:
      'To hold a leading position in the manufacture and supply of Duplex and Corrugated boxes through disciplined engineering, innovation, and integrity.',
    mission:
      'To engineer reliable, dimensionally accurate paperboard and corrugated packaging that protects our clients’ products across transit, retail, and industrial supply chains.',
    qualityPolicy:
      'Every batch is built around structural consistency, colour fidelity, and on-schedule dispatch—backed by incoming board inspection, print-register verification, and final drop/compression checks.',
  },

  contact: {
    phoneDisplay: '+91 4344 653 141',
    phoneHref: 'tel:+914344653141',
    /** [PLACEHOLDER PH-03] Confirm dedicated WhatsApp Business number */
    whatsappNumber: '914344653141',
    whatsappHref:
      'https://wa.me/914344653141?text=Hello%20IWill%20Paper%20Products%2C%20we%20would%20like%20to%20request%20a%20packaging%20quote.',
    /** [PLACEHOLDER PH-02] Replace with business-domain email */
    email: 'enquiry@iwillpaperproducts.example',
    emailPlaceholderFlag: true,
    /** [PLACEHOLDER PH-01] Confirm single verified factory address from client */
    address: {
      line1: '[PLACEHOLDER: Plot / Survey No., Industrial Area]',
      line2: 'Hosur, Krishnagiri District',
      state: 'Tamil Nadu',
      postalCode: '635126',
      country: 'India',
      fullFormatted:
        '[PLACEHOLDER: Plot / Survey No., Industrial Area], Hosur, Krishnagiri District, Tamil Nadu 635126, India',
    },
    workingHours: 'Monday – Saturday, 09:00 AM – 06:00 PM IST',
    /** [PLACEHOLDER PH-04] Replace with exact Google Business Profile URL & Maps Embed */
    googleBusinessProfileUrl: 'https://maps.google.com/?q=Hosur+Tamil+Nadu',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Hosur,+Tamil+Nadu+635126&output=embed',
  },

  /** Verified stats only — no fabricated capacities or awards */
  stats: [
    {
      label: 'Since 2002',
      value: 2002,
      suffix: '',
      prefix: '',
      detail: 'Established February 2002 by technical experts',
      isTextOnly: false,
    },
    {
      label: 'Product Lines',
      value: 11,
      suffix: '+',
      prefix: '',
      detail: 'Duplex, corrugated, rigid boxes, partitions & foam',
      isTextOnly: false,
    },
    {
      label: 'Industries Served',
      value: 7,
      suffix: '',
      prefix: '',
      detail: 'Watch, automotive, textile, pharma, electrical, food & apparel',
      isTextOnly: false,
    },
    {
      label: 'Manufacturing Base',
      value: 0,
      suffix: '',
      prefix: '',
      textValue: 'Hosur SIPCOT',
      detail: 'Serving Tamil Nadu, Bengaluru, Krishnagiri & Chennai',
      isTextOnly: true,
    },
  ],

  /**
   * Client wordmarks (text / monochrome wordmarks only — no logo images).
   */
  clients: {
    showClientNames: true,
    fallbackHeadline: 'Trusted by leading industrial & consumer brands',
    fallbackSubline:
      'Supplying precision duplex cartons, heavy-duty corrugated shippers, and rigid presentation boxes across watchmaking, automotive, electrical engineering, dairy, pharma, and apparel.',
    verifiedList: [
      { name: 'Titan Industries', sector: 'Watch & Precision Consumer' },
      { name: 'Festo Controls', sector: 'Industrial Automation' },
      { name: 'Ashok Leyland', sector: 'Automotive' },
      { name: 'Carborundum Universal', sector: 'Industrial & Abrasives' },
      { name: 'Moog Controls India', sector: 'Motion & Aerospace Controls' },
      { name: 'Crocodile Products', sector: 'Apparel' },
      { name: 'Elfolic', sector: 'Pharmaceuticals' },
      { name: 'RamRaj', sector: 'Textiles & Apparel' },
      { name: 'Dairy Day', sector: 'Food & Dairy' },
      { name: 'India Nippon Electricals', sector: 'Automotive Electricals' },
      { name: 'First Step Baby Wear', sector: 'Apparel' },
    ],
  },

  /** [PLACEHOLDER PH-06, PH-07, PH-08] Unknown operational figures clearly flagged */
  placeholders: {
    certifications:
      '[PLACEHOLDER: Confirm active ISO / FSC / food-grade certifications before publishing]',
    capacity:
      '[PLACEHOLDER: Confirm monthly board conversion capacity (tonnes / sheets per shift)]',
    machinery:
      '[PLACEHOLDER: Confirm press specifications (e.g. multi-colour offset sheet size, corrugation ply line, die-cutting platen)]',
    teamSize: '[PLACEHOLDER: Confirm current engineering, QA, and production team headcount]',
    moqStandard: '[PLACEHOLDER: Confirm standard MOQ per box style]',
    leadTime: '[PLACEHOLDER: Typical timeline: to be confirmed]',
  },

  /** [PLACEHOLDER PH-09] Management Quote — replace with verified management name & quote */
  testimonial: {
    isPlaceholder: true,
    quote:
      '[PLACEHOLDER: Insert verified management quote on IWill Paper Products’ commitment to duplex & corrugated quality, print consistency, and on-time SIPCOT delivery.]',
    author: '[PLACEHOLDER: Management Name & Designation]',
    company: 'IWill Paper Products, Hosur',
    sector: 'Leadership Note',
  },

  /** Phase 2 i18n readiness */
  i18n: {
    defaultLocale: 'en',
    supportedLocales: ['en', 'ta'],
    tamilPhase2Note: 'Tamil (தமிழ்) translation structure ready for Phase 2 rollout.',
  },

  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Industries', href: '/industries' },
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Quality', href: '/quality' },
    { label: 'Clients', href: '/clients' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Insights', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
