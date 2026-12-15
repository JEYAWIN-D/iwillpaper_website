export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  headline: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  recommendedProducts: string[];
  bodyParagraphs: string[];
  faqs: { question: string; answer: string }[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'watch',
    name: 'Watch & Horology',
    shortName: 'Watch',
    seoTitle: 'Watch Packaging Boxes Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Precision watch packaging boxes, hand-made rigid kappa boxes & punched foam inserts in Hosur. Foil stamping, spot UV & retail carry bags.',
    keywords: ['watch packaging boxes', 'hand-made rigid boxes', 'punched foam watch tray Hosur'],
    image: '/images/industries/watch.svg',
    imageAlt: 'Rigid watch presentation box with custom punched foam cradle and gold foil detail',
    headline: 'Rigid presentation boxes and precision foam cradles built for horology.',
    summary:
      'Hosur is one of India’s premier watchmaking hubs. We engineer hand-made rigid board boxes, custom punched EVA/EPE foam inserts, and boutique paper carry bags that protect delicate dials while elevating retail unboxing.',
    challenges: [
      'Zero-tolerance lid-to-base fitment so presentation boxes feel substantial without sticking or rattling.',
      'Scratch-free cradling for mineral glass crystals, brushed steel bezels, and leather straps.',
      'Consistent metallic foil stamping and matte lamination across high-volume seasonal SKU runs.',
    ],
    solutions: [
      'V-grooved rigid kappa/greyboard cores (1.5–3.0 mm) hand-wrapped in offset-printed or textured papers.',
      'In-house die-punched foam cavities engineered simultaneously with the rigid box dieline.',
      'Matched outer duplex sleeves, hang tags, and reinforced retail paper carry bags.',
    ],
    recommendedProducts: ['hand-made-board-boxes', 'punched-foam-materials', 'paper-carry-bags', 'tags'],
    bodyParagraphs: [
      'Watch packaging is judged in the first three seconds of handling. A loose lid, uneven corner wrap, or off-register foil crest undermines the craftsmanship of the timepiece inside. Operating from Hosur since February 2002, IWill Paper Products understands the tolerances expected by horology brands and their quality-assurance teams.',
      'Our rigid box line pairs dense greyboard cores with precision-wrapped outer sheets printed via multi-colour offset. Subtle finishing—such as hot foil stamping, blind debossing, and soft-touch matte lamination—is executed in-house so colour and registration remain uniform across tens of thousands of units.',
      'Because we also manufacture punched foam materials under the same roof, your watch cushion or dial tray is die-cut to fit the rigid box cavity with zero play during transit from assembly line to retail counter.',
    ],
    faqs: [
      {
        question: 'Can you supply both the rigid watch box and the internal foam cradle?',
        answer:
          'Yes. Both hand-made rigid board boxes and punched foam materials are produced by our team so tolerances match cleanly.',
      },
      {
        question: 'What finishes are popular for watch packaging boxes?',
        answer:
          'Matte BOPP lamination paired with hot gold/silver foil stamping and spot UV on the brand emblem are the most requested finishes.',
      },
    ],
  },
  {
    slug: 'automotive',
    name: 'Automotive & Mobility',
    shortName: 'Automotive',
    seoTitle: 'Corrugated Boxes for Automobile Industry Hosur | IWill Paper',
    seoDescription:
      'Heavy-duty 5-ply & 7-ply corrugated boxes, partitions & printed spare-part duplex cartons in Hosur SIPCOT for automotive OEMs.',
    keywords: [
      'corrugated boxes for automobile industry',
      'automotive packaging Hosur SIPCOT',
      'spare part duplex boxes Tamil Nadu',
    ],
    image: '/images/industries/automotive.svg',
    imageAlt: 'Heavy-duty corrugated master carton with interlocking partitions for automotive components',
    headline: 'Heavy-duty corrugated shippers, partitions, and OEM spare-part cartons.',
    summary:
      'Serving the Hosur–Krishnagiri–Bengaluru automotive corridor, we build high-compression 3-ply, 5-ply, and 7-ply corrugated boxes, interlocking partitions, and printed aftermarket duplex cartons.',
    challenges: [
      'High unit weights from machined shafts, valves, fasteners, and electrical assemblies.',
      'Preventing metal-to-metal abrasion or thread damage during multi-tier pallet transit.',
      'Clear part-number legibility, barcode accuracy, and just-in-time schedule adherence.',
    ],
    solutions: [
      'High-burst kraft corrugated cartons engineered to pallet-stacking compression requirements.',
      'Custom slotted corrugated partitions and punched foam inserts that isolate each component.',
      'Scuff-resistant laminated printed duplex cartons for OEM aftermarket spare parts.',
    ],
    recommendedProducts: [
      'corrugated-boxes',
      'corrugated-partitions',
      'printed-duplex-boxes',
      'punched-foam-materials',
    ],
    bodyParagraphs: [
      'Automotive Tier-1 and OEM plants in Hosur SIPCOT and Bengaluru operate on tight line-side schedules where a delayed or crushed carton can disrupt assembly. Our corrugated packaging is specified around real part weight, pallet height, and transit humidity—not generic off-the-shelf flute grades.',
      'For precision-machined valves, sensors, and electrical sub-assemblies, we pair 5-ply master shippers with interlocking corrugated partitions or die-punched EPE foam trays so parts arrive burr-free and oil-clean.',
      'For aftermarket spare parts, our multi-colour offset printed duplex boxes deliver crisp part-code panels, tamper-evident flaps, and lamination that resists grease and workshop handling.',
    ],
    faqs: [
      {
        question: 'Do you support just-in-time (JIT) or scheduled deliveries in Hosur SIPCOT?',
        answer:
          'Yes. Being based in Hosur allows us to support scheduled recurring dispatches to Hosur, Krishnagiri, and Bengaluru industrial belts.',
      },
      {
        question: 'Can you prevent machined parts from rubbing inside a master carton?',
        answer:
          'Yes, by integrating custom-slotted corrugated partitions or punched foam cavities inside the master corrugated box.',
      },
    ],
  },
  {
    slug: 'textiles-apparel',
    name: 'Textiles & Apparel',
    shortName: 'Textiles & Apparel',
    seoTitle: 'Apparel & Textile Packaging Boxes Hosur | IWill Paper',
    seoDescription:
      'Printed duplex garment boxes, straw board shirt boxes, hang tags & retail paper carry bags in Hosur and Tamil Nadu.',
    keywords: [
      'apparel packaging boxes Tamil Nadu',
      'garment hang tags Hosur',
      'paper carry bags manufacturer',
    ],
    image: '/images/industries/textiles.svg',
    imageAlt: 'Printed apparel carton, straw board garment box, and custom die-cut hang tags',
    headline: 'Crisp cartons, straw board boxes, hang tags, and carry bags for apparel brands.',
    summary:
      'From innerwear and baby-wear duplex cartons to rigid straw board shirt boxes, foil-stamped hang tags, and boutique paper carry bags, we support Tamil Nadu’s textile and garment manufacturers end-to-end.',
    challenges: [
      'Maintaining exact brand colour consistency across cartons, hang tags, and carry bags.',
      'Rigid stacking strength so folded garments do not crease in retail stockrooms.',
      'High-volume SKU variations across sizes, colours, and seasonal collections.',
    ],
    solutions: [
      'Unified offset colour calibration across duplex cartons, tags, header cards, and bags.',
      'Cost-effective straw board and duplex board combinations with matte/gloss lamination.',
      'Die-cut window cartons, euro-slot header cards, and reinforced rope-handle carry bags.',
    ],
    recommendedProducts: ['printed-duplex-boxes', 'straw-board-boxes', 'tags', 'paper-carry-bags', 'header-cards'],
    bodyParagraphs: [
      'Apparel brands rely on coordinated visual presentation across every touchpoint—from the innerwear duplex box on a department store rack to the hang tag pinned to the collar and the carry bag handed at checkout. Producing all of these in-house ensures your brand colours, paper stocks, and finishes match.',
      'For traditional wear, menswear, and kidswear, we manufacture both folding printed duplex boxes and rigid straw board tray-and-lid boxes that stack cleanly without bowing. Foil stamping and spot UV accents highlight brand crests without inflating per-unit cost.',
    ],
    faqs: [
      {
        question: 'Can you produce matching boxes, hang tags, and paper carry bags together?',
        answer:
          'Yes. Running your cartons, tags, and carry bags on the same offset press workflow keeps brand colours and finishes consistent.',
      },
    ],
  },
  {
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals & Healthcare',
    shortName: 'Pharmaceuticals',
    seoTitle: 'Pharma Packaging Boxes Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Printed duplex pharma mono-cartons & corrugated master shippers in Hosur. Sharp micro-text offset printing & clean board grades.',
    keywords: ['pharma packaging boxes', 'pharmaceutical mono cartons Hosur', 'printed duplex boxes pharma'],
    image: '/images/industries/pharma.svg',
    imageAlt: 'Pharmaceutical white-back duplex mono-cartons with crisp dosage typography',
    headline: 'High-legibility mono-cartons and clean corrugated shippers for healthcare.',
    summary:
      'Pharmaceutical cartons demand razor-sharp micro-typography, consistent barcode contrast, and clean white-back duplex or FBB boards that run reliably on blister and bottle cartoning lines.',
    challenges: [
      'Zero tolerance for blurred dosage text, batch-coding smudges, or barcode read failures.',
      'Clean, odour-free white-back boards suitable for primary-adjacent secondary cartons.',
      'Protecting glass syrup bottles and diagnostic vials in secondary transit.',
    ],
    solutions: [
      'Fine-screen multi-colour offset printing for crisp 5pt/6pt composition tables.',
      'Precision die-cutting and pre-creasing for smooth high-speed cartoning.',
      'Corrugated master boxes paired with slotted corrugated partitions for bottle separation.',
    ],
    recommendedProducts: ['printed-duplex-boxes', 'corrugated-boxes', 'corrugated-partitions'],
    bodyParagraphs: [
      'In pharmaceutical packaging, print legibility and structural consistency are compliance-critical. A smudged composition table or a carton flap that fails to tuck cleanly can halt a packing batch. Our offset pre-press and plate workflow is tuned for sharp small-point text and high-contrast EAN/QR barcodes.',
      'We supply white-back duplex and folding box board (FBB) mono-cartons for tablets, syrups, ointments, and nutraceuticals, alongside 3-ply and 5-ply corrugated master cartons and partitions for safe distribution.',
    ],
    faqs: [
      {
        question: 'Which board is recommended for pharmaceutical mono-cartons?',
        answer:
          'White-back duplex board or virgin Folding Box Board (FBB) in 300–350 GSM is standard for clean interior appearance and crisp folding.',
      },
    ],
  },
  {
    slug: 'electrical-engineering',
    name: 'Electrical & Engineering',
    shortName: 'Electrical & Engg.',
    seoTitle: 'Electrical & Engineering Packaging Hosur | IWill Paper',
    seoDescription:
      'Printed duplex cartons, 5-ply corrugated boxes, punched foam & technical catalogs in Hosur for electrical & industrial engineering.',
    keywords: [
      'electrical packaging boxes Hosur',
      'engineering component cartons',
      'corrugated boxes Hosur SIPCOT',
    ],
    image: '/images/industries/electrical.svg',
    imageAlt: 'Printed electrical switchgear duplex carton and protective corrugated master box',
    headline: 'Protective cartons, foam fitments, and technical catalogs for engineering.',
    summary:
      'Switchgear, relays, pneumatic controls, abrasives, and precision instruments need packaging that protects calibrated tolerances while presenting technical specifications clearly.',
    challenges: [
      'Protecting sensitive terminals, coils, and calibrated gauges from transit shock.',
      'Heavy-duty stacking requirements for industrial distribution warehouses.',
      'Packaging systems that integrate printed boxes, foam inserts, and technical manuals.',
    ],
    solutions: [
      'High-GSM duplex cartons and litho-laminated corrugated boxes for retail and distributor shelves.',
      'Custom die-punched EPE/EVA foam trays for fragile sensors and control valves.',
      'In-house technical catalog and instruction-sheet printing bundled with your packaging.',
    ],
    recommendedProducts: [
      'corrugated-boxes',
      'printed-duplex-boxes',
      'punched-foam-materials',
      'catalogs',
      'header-cards',
    ],
    bodyParagraphs: [
      'Industrial and electrical manufacturers across Hosur, Bengaluru, and Chennai ship high-value assemblies that cannot tolerate moisture ingress, corner crush, or internal vibration. We design packaging as an integrated system: outer corrugated master box, inner duplex unit carton, and punched foam or corrugated partition.',
      'Beyond boxes, we also print technical spare-part catalogs, wiring-diagram inserts, and euro-slot header cards—consolidating your print and packaging vendor base.',
    ],
    faqs: [
      {
        question: 'Can you bundle printed instruction catalogs or spec sheets with our cartons?',
        answer:
          'Yes. Because we produce both commercial offset print (catalogs, posters, tags) and structural boxes, you can source both from one facility.',
      },
    ],
  },
  {
    slug: 'food-dairy',
    name: 'Food & Dairy',
    shortName: 'Food & Dairy',
    seoTitle: 'Food & Dairy Packaging Boxes Hosur | IWill Paper Products',
    seoDescription:
      'Printed duplex cartons, moisture-resistant corrugated shippers & retail bags in Hosur for dairy, ice cream, bakery & packaged food.',
    keywords: [
      'food packaging boxes Hosur',
      'dairy packaging cartons Tamil Nadu',
      'printed duplex food cartons',
    ],
    image: '/images/industries/food-dairy.svg',
    imageAlt: 'Vibrant offset printed food and dairy duplex cartons and corrugated master shippers',
    headline: 'Vibrant retail cartons and cold-chain ready corrugated shippers for food & dairy.',
    summary:
      'From ice-cream and dairy multipack cartons to confectionery trays and master corrugated shippers, we deliver crisp food-sector graphics with reliable moisture-conscious board and coating options.',
    challenges: [
      'High-impact shelf graphics that reproduce appetizing photography accurately.',
      'Lamination and coating options that resist condensation in chilled dairy distribution.',
      'Sturdy corrugated master cartons that withstand stacked cold-room handling.',
    ],
    solutions: [
      'Multi-colour offset printing on virgin FBB / white-back duplex boards.',
      'Protective aqueous, UV, or BOPP lamination finishes to guard against surface moisture.',
      'Heavy-duty corrugated master boxes and partitions for multi-pack transit.',
    ],
    recommendedProducts: ['printed-duplex-boxes', 'corrugated-boxes', 'straw-board-boxes', 'paper-carry-bags'],
    bodyParagraphs: [
      'Food and dairy brands compete on shelf visibility and cold-chain durability. A carton that scuffs in transit or softens in chilled storage hurts both brand perception and product integrity. Our multi-colour offset presses deliver vibrant, consistent print reproduction paired with protective lamination and UV coatings.',
      'For bulk distribution, our corrugated boxes and partitions keep tubs, pouches, and bottles upright and undamaged from plant to retail freezer.',
    ],
    faqs: [
      {
        question: 'Which finishes help food and dairy cartons handle chilled or humid environments?',
        answer:
          'BOPP matte or gloss lamination and UV coatings provide a moisture-resistant barrier on the outer printed surface.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((ind) => ind.slug === slug);
}
