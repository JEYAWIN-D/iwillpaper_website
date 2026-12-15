export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductSpec {
  material: string;
  plyOrThickness: string;
  sizes: string;
  printing: string;
  finishes: string;
  moq: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  category: 'Primary & Retail Cartons' | 'Transit & Protective' | 'Rigid & Presentation' | 'Print & Merchandising';
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  image: string;
  galleryImages: string[];
  imageAlt: string;
  overview: string;
  engineeringDetails: string[];
  specs: ProductSpec;
  useCases: string[];
  industries: string[];
  faqs: ProductFAQ[];
  relatedSlugs: string[];
  featuredInBento?: boolean;
  bentoSpan?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'printed-duplex-boxes',
    name: 'Printed Duplex Boxes',
    shortName: 'Duplex Boxes',
    category: 'Primary & Retail Cartons',
    tagline: 'Sharp multi-colour offset cartons engineered for retail shelves and automated packing lines.',
    seoTitle: 'Printed Duplex Box Manufacturer in Hosur | IWill Paper',
    seoDescription:
      'Custom printed duplex boxes in Hosur for pharma, FMCG, electrical, and apparel. Multi-colour offset, UV coating, foiling & lamination.',
    keywords: [
      'duplex box manufacturer Hosur',
      'printed duplex boxes',
      'custom duplex cartons Tamil Nadu',
      'pharma duplex boxes Hosur',
    ],
    image: '/images/products/printed-duplex-boxes.svg',
    galleryImages: [
      '/images/products/printed-duplex-boxes.svg',
      '/images/finishing/foil-uv-macro.svg',
    ],
    imageAlt: 'Printed duplex folding cartons with crisp crease lines and multi-colour offset graphics',
    overview:
      'Printed duplex boxes sit at the intersection of structural protection and brand presentation. Manufactured in Hosur from grey-back or white-back duplex board, our cartons are engineered to hold tight dimensional tolerances so they run cleanly on manual or semi-automated packing lines without jamming, bowing, or glue-flap failure.',
    engineeringDetails: [
      'Board selection spans 250 GSM to 450+ GSM grey-back (LWC/HWC) and white-back duplex boards depending on product weight and stacking load.',
      'Creasing matrices and die-cutting rules are calibrated per board caliper so fold lines crack cleanly without splitting the top clay-coated ink layer.',
      'Multi-colour offset printing delivers consistent Pantone brand colours, micro-typography for pharmaceutical dosage panels, and crisp barcodes.',
      'Optional window patching, inner lock-tabs, crash-lock bottoms, and tamper-evident tuck flaps are integrated directly into the dieline.',
    ],
    specs: {
      material: 'Grey-back / White-back Duplex Board, FBB (Folding Box Board)',
      plyOrThickness: '250 GSM – 450 GSM (custom caliper matched to load)',
      sizes: 'Custom dieline engineered to exact product dimensions',
      printing: 'Multi-colour offset printing (CMYK + spot / Pantone)',
      finishes: 'Matte/gloss lamination, spot UV, aqueous coating, hot foil stamping, pasting',
      moq: '[PLACEHOLDER: Confirm standard MOQ per SKU/size]',
    },
    useCases: [
      'Pharmaceutical blister & syrup mono-cartons',
      'Electrical switches, relays, and automotive spare-part cartons',
      'Apparel inner boxes, innerwear, and textile packs',
      'Food, dairy, and confectionery retail cartons',
    ],
    industries: ['pharmaceuticals', 'electrical-engineering', 'automotive', 'textiles-apparel', 'food-dairy'],
    faqs: [
      {
        question: 'What is the difference between grey-back and white-back duplex board?',
        answer:
          'Grey-back duplex has a coated white printing surface and a recycled grey interior, ideal for cost-effective industrial and retail cartons. White-back duplex (or FBB) provides a clean white interior suitable for pharmaceutical, food, and premium retail packaging.',
      },
      {
        question: 'Can you match existing Pantone or OEM brand colours?',
        answer:
          'Yes. Our multi-colour offset workflow supports calibrated CMYK and spot colour matching, with wet-proof or press-sheet sign-offs available for repeat OEM schedules.',
      },
      {
        question: 'Which finishes protect printed duplex cartons from scuffing in transit?',
        answer:
          'Matte or gloss BOPP lamination and inline UV or aqueous coatings protect the printed ink film against abrasion, moisture, and handling marks during distribution.',
      },
    ],
    relatedSlugs: ['corrugated-boxes', 'catalogs', 'header-cards'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-7',
  },
  {
    slug: 'corrugated-boxes',
    name: 'Corrugated Boxes',
    shortName: 'Corrugated Boxes',
    category: 'Transit & Protective',
    tagline: 'High-strength 3-ply, 5-ply, and 7-ply RSC shippers and die-cut corrugated cartons.',
    seoTitle: 'Corrugated Box Manufacturer in Hosur | IWill Paper',
    seoDescription:
      'Industrial 3-ply, 5-ply & 7-ply corrugated boxes in Hosur SIPCOT for automotive, electrical & export transit. Custom die-cut & printed shippers.',
    keywords: [
      'corrugated box manufacturer in Hosur',
      'packaging company in Hosur SIPCOT',
      'corrugated boxes for automobile industry',
      'heavy duty corrugated boxes Krishnagiri',
    ],
    image: '/images/products/corrugated-boxes.svg',
    galleryImages: [
      '/images/products/corrugated-boxes.svg',
      '/images/products/corrugated-partitions.svg',
    ],
    imageAlt: 'Stacked 3-ply and 5-ply kraft corrugated shipping boxes with clean slot and score lines',
    overview:
      'Built for the demanding industrial corridors of Hosur SIPCOT, Krishnagiri, Bengaluru, and Chennai, our corrugated boxes are engineered around edge-crush strength, burst factor, and pallet-stacking stability. Whether shipping heavy cast-iron automotive assemblies or delicate electrical sub-assemblies, every carton is specified for real transit loads.',
    engineeringDetails: [
      'Available in 3-ply, 5-ply, and 7-ply configurations with A, B, C, or E-flute combinations tuned for cushioning versus stacking compression.',
      'Kraft paper liners sourced in controlled GSM and burst-factor grades to prevent corner collapse under humid warehouse conditions.',
      'Supports both standard Regular Slotted Containers (RSC) and custom die-cut self-locking mailers or litho-laminated printed corrugated boxes.',
      'Pairs seamlessly with our in-house corrugated partitions and punched foam inserts for zero-rattle multi-part packing.',
    ],
    specs: {
      material: 'Virgin & Recycled Kraft Liner, Semi-Chemical Fluting Medium',
      plyOrThickness: '3-Ply, 5-Ply, 7-Ply (E, B, C, and combined flutes)',
      sizes: 'Custom L × W × H (RSC, half-slotted, or die-cut)',
      printing: 'Single/multi-colour flexo or offset-printed top liner (litho-lamination)',
      finishes: 'Kraft natural, white top liner, BOPP lamination, moisture-barrier varnish',
      moq: '[PLACEHOLDER: Confirm standard MOQ per box dimension]',
    },
    useCases: [
      'Automotive OEM component & Tier-1 supplier master cartons',
      'Electrical switchgear, motors, and instrumentation transit boxes',
      'Export and domestic palletized master shippers',
      'Litho-laminated printed corrugated retail-ready cartons',
    ],
    industries: ['automotive', 'electrical-engineering', 'food-dairy', 'pharmaceuticals'],
    faqs: [
      {
        question: 'How do I choose between 3-ply and 5-ply corrugated boxes?',
        answer:
          '3-ply cartons suit lightweight or unitised goods (typically under 10–12 kg) or inner packs. 5-ply double-wall boxes provide superior stacking strength and puncture resistance for heavier automotive, engineering, and export consignments.',
      },
      {
        question: 'Do you supply printed corrugated boxes as well as plain kraft shippers?',
        answer:
          'Yes. We supply plain kraft RSC cartons with shipping marks as well as litho-laminated corrugated boxes where a multi-colour offset-printed duplex sheet is laminated onto E-flute or B-flute board.',
      },
      {
        question: 'Can you deliver regular schedules to Hosur SIPCOT and Bengaluru plants?',
        answer:
          'Yes, our Hosur facility is positioned to serve Hosur SIPCOT, Krishnagiri, Bengaluru, and Chennai industrial belts with scheduled dispatches.',
      },
    ],
    relatedSlugs: ['corrugated-partitions', 'punched-foam-materials', 'printed-duplex-boxes'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-5',
  },
  {
    slug: 'hand-made-board-boxes',
    name: 'Hand-made Board Boxes',
    shortName: 'Rigid Board Boxes',
    category: 'Rigid & Presentation',
    tagline: 'Precision-wrapped rigid kappa board boxes for watches, luxury retail, and corporate kits.',
    seoTitle: 'Hand-made Rigid Board Boxes Manufacturer | IWill Paper',
    seoDescription:
      'Custom hand-made rigid board boxes in Hosur for watches, jewellery, luxury apparel & gift sets. Foil stamping, UV & foam fitments.',
    keywords: [
      'hand-made rigid boxes',
      'watch packaging boxes',
      'rigid kappa board boxes Hosur',
      'luxury presentation boxes Tamil Nadu',
    ],
    image: '/images/products/hand-made-board-boxes.svg',
    galleryImages: [
      '/images/products/hand-made-board-boxes.svg',
      '/images/products/punched-foam-materials.svg',
    ],
    imageAlt: 'Hand-made rigid board presentation box with crisp 90-degree edges and foil detail',
    overview:
      'When a product demands unmistakable weight and permanence in the hand, folding cartons are not enough. Our hand-made board boxes are built over dense rigid greyboard / kappa board cores, V-grooved or scored for razor-sharp 90-degree corners, and hand-wrapped in printed or textured speciality papers.',
    engineeringDetails: [
      'Rigid core thicknesses typically range from 1.5 mm to 3.0 mm greyboard/kappa board for zero flex and crisp lid-to-base tolerances.',
      'Available in shoulder-neck boxes, telescopic top-and-bottom lids, magnetic-flap book boxes, and drawer-style slipcases.',
      'Surface wraps accept multi-colour offset printing, soft-touch matte lamination, hot gold/silver foil stamping, and spot UV highlights.',
      'Engineered to house custom punched EVA or EPE foam cavities, velvet-flocked trays, or paperboard cradles.',
    ],
    specs: {
      material: 'Rigid Greyboard / Kappa Board + Offset-Printed or Speciality Wrap Paper',
      plyOrThickness: '1.5 mm – 3.0 mm rigid board core',
      sizes: 'Bespoke dimensions for watches, instruments, and kits',
      printing: 'Multi-colour offset on wrap sheet, screen or foil branding',
      finishes: 'Hot foil stamping, spot UV, matte/velvet lamination, blind deboss',
      moq: '[PLACEHOLDER: Confirm MOQ for rigid hand-made boxes]',
    },
    useCases: [
      'Wristwatch and horology presentation boxes',
      'Precision measuring instruments and calibration kits',
      'Premium apparel, silk textile, and corporate gifting boxes',
      'Cosmetic and limited-edition retail rigid packs',
    ],
    industries: ['watch', 'textiles-apparel', 'electrical-engineering'],
    faqs: [
      {
        question: 'Why choose hand-made rigid board boxes over folding duplex cartons?',
        answer:
          'Rigid board boxes do not collapse flat; they deliver structural permanence, crisp 90-degree corners, and a luxury unboxing experience suited for watches, high-value instruments, and premium apparel.',
      },
      {
        question: 'Can you supply custom foam inserts inside the rigid box?',
        answer:
          'Yes. We manufacture punched foam materials in-house, allowing the rigid box and its custom-cut protective cavity to be engineered together under one roof.',
      },
    ],
    relatedSlugs: ['punched-foam-materials', 'straw-board-boxes', 'paper-carry-bags'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-5',
  },
  {
    slug: 'straw-board-boxes',
    name: 'Straw Board Boxes',
    shortName: 'Straw Board Boxes',
    category: 'Rigid & Presentation',
    tagline: 'Cost-effective rigid and semi-rigid straw board cartons for industrial and textile goods.',
    seoTitle: 'Straw Board Boxes Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Durable straw board boxes manufactured in Hosur for textiles, hardware, electrical spares, and sweet/confectionery packs.',
    keywords: [
      'straw board boxes Hosur',
      'rigid straw board cartons',
      'textile packaging boxes Tamil Nadu',
    ],
    image: '/images/products/straw-board-boxes.svg',
    galleryImages: ['/images/products/straw-board-boxes.svg'],
    imageAlt: 'Sturdy straw board boxes with stitched or pasted corners and printed outer wrap',
    overview:
      'Straw board boxes offer a practical middle ground between folding duplex cartons and luxury kappa-board rigid boxes. Using dense, stiff straw board with pasted or wire-stitched corners and printed outer paper wraps, they provide high crush resistance for heavier textiles, fasteners, and electrical components.',
    engineeringDetails: [
      'High stiffness-to-cost ratio makes straw board ideal for bulk industrial spares, garments, and retail sweets/bakery boxes.',
      'Corners can be reinforced with kraft tape pasting or wire stitching depending on load and aesthetic requirements.',
      'Outer surface accepts printed label wraps or full-surface offset-printed paper pasting.',
    ],
    specs: {
      material: 'Heavy-gauge Straw Board with Printed Paper Wrap / Kraft Lining',
      plyOrThickness: '600 GSM – 1800 GSM (custom board weight)',
      sizes: 'Custom tray-and-lid or single-piece rigid formats',
      printing: 'Offset-printed outer wrap or label application',
      finishes: 'Pasting, lamination, foil or varnish on outer wrap',
      moq: '[PLACEHOLDER: Confirm MOQ for straw board boxes]',
    },
    useCases: [
      'Apparel, dhotis, sarees, and garment display boxes',
      'Industrial fasteners, bearings, and hardware spare packs',
      'Bakery, sweets, and traditional confectionery rigid trays',
    ],
    industries: ['textiles-apparel', 'automotive', 'electrical-engineering', 'food-dairy'],
    faqs: [
      {
        question: 'Where are straw board boxes preferred over corrugated boxes?',
        answer:
          'Straw board boxes are preferred when a compact, clean-edged rigid tray-and-lid format is needed—such as in apparel, textiles, or small hardware—without the fluted wall thickness of corrugated board.',
      },
    ],
    relatedSlugs: ['hand-made-board-boxes', 'printed-duplex-boxes', 'tags'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-7',
  },
  {
    slug: 'corrugated-partitions',
    name: 'Corrugated Partitions',
    shortName: 'Corrugated Partitions',
    category: 'Transit & Protective',
    tagline: 'Interlocking honeycomb and slotted corrugated dividers that eliminate part-to-part impact.',
    seoTitle: 'Corrugated Partitions & Dividers Hosur | IWill Paper',
    seoDescription:
      'Custom slotted corrugated partitions in Hosur for automotive components, bottles, and electrical parts. Prevent transit abrasion.',
    keywords: [
      'corrugated partitions',
      'corrugated box dividers Hosur',
      'automotive part separators',
    ],
    image: '/images/products/corrugated-partitions.svg',
    galleryImages: ['/images/products/corrugated-partitions.svg'],
    imageAlt: 'Precision-slotted interlocking corrugated partitions forming protective cells inside a carton',
    overview:
      'Machined automotive components, glass vials, painted housings, and electrical relays cannot afford metal-to-metal or glass-to-glass contact during transit. Our precision-slotted corrugated partitions divide a single master carton into rigid, shock-absorbing cells tailored to each part’s footprint.',
    engineeringDetails: [
      'Die-cut or gang-slotted interlocking strips assembled flat or pre-inserted into matching master corrugated cartons.',
      'Available in 3-ply E/B/C flute or 5-ply heavy-duty board depending on part mass and vertical stacking compression.',
      'Optional anti-scuff tissue or kraft lining for polished, chrome-plated, or painted automotive surfaces.',
    ],
    specs: {
      material: 'Kraft Corrugated Board (3-Ply / 5-Ply)',
      plyOrThickness: 'E, B, C, or BC Flute',
      sizes: 'Custom cell count (e.g. 2×3, 4×5, 6×8) and cell height',
      printing: 'Unprinted or part-code stamped',
      finishes: 'Clean die-cut slots, optional anti-abrasion liner',
      moq: '[PLACEHOLDER: Confirm MOQ for corrugated partitions]',
    },
    useCases: [
      'Machined automotive shafts, valves, and castings',
      'Pharmaceutical bottles and diagnostic vials',
      'Electrical coils, relays, and switch assemblies',
    ],
    industries: ['automotive', 'pharmaceuticals', 'electrical-engineering', 'food-dairy'],
    faqs: [
      {
        question: 'Are corrugated partitions supplied flat or pre-assembled?',
        answer:
          'We can supply interlocking strips flat-packed to save warehouse space, or pre-assembled inside your master corrugated cartons for immediate line-side packing.',
      },
    ],
    relatedSlugs: ['corrugated-boxes', 'punched-foam-materials'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-4',
  },
  {
    slug: 'punched-foam-materials',
    name: 'Punched Foam Materials',
    shortName: 'Punched Foam',
    category: 'Transit & Protective',
    tagline: 'Custom die-punched EPE and EVA foam inserts for shock absorption and precision fitments.',
    seoTitle: 'Punched Foam Inserts Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Custom die-punched EPE and EVA foam materials in Hosur for watches, electronics, automotive sensors & precision instruments.',
    keywords: [
      'punched foam inserts',
      'die cut foam packaging Hosur',
      'EVA foam watch tray',
      'EPE foam automotive insert',
    ],
    image: '/images/products/punched-foam-materials.svg',
    galleryImages: ['/images/products/punched-foam-materials.svg'],
    imageAlt: 'Custom die-punched protective foam insert with clean cavity cutouts',
    overview:
      'Precision instruments, watches, and sensitive automotive or hydraulic valves require zero-movement cushioning. Our punched foam materials are die-cut to exact CAD/sample profiles, cradling each component securely inside either a rigid presentation box or an industrial corrugated shipper.',
    engineeringDetails: [
      'High-accuracy steel-rule die punching produces clean vertical cavity walls without ragged tearing.',
      'Available in multi-layer laminated thicknesses for stepped cavities, finger-notch recesses, and lid-lining pads.',
      'Engineered alongside your outer carton so insert tolerances and box internal dimensions lock together without rattle.',
    ],
    specs: {
      material: 'EPE Foam, EVA Foam, XLPE (density matched to part weight)',
      plyOrThickness: '5 mm – 60 mm+ (single or laminated multi-layer)',
      sizes: 'Custom profile cavities cut to sample or CAD drawing',
      printing: 'N/A (optional velvet flock or paper top-sheet)',
      finishes: 'Precision die-punched cavities, finger notches, adhesive backing',
      moq: '[PLACEHOLDER: Confirm MOQ for punched foam inserts]',
    },
    useCases: [
      'Watch & dial cradles inside rigid boxes',
      'Hydraulic, pneumatic, and motion-control valve transit trays',
      'Automotive sensors, electronics, and calibration gauges',
    ],
    industries: ['watch', 'automotive', 'electrical-engineering'],
    faqs: [
      {
        question: 'Can you develop the foam die from a physical product sample?',
        answer:
          'Yes. Share a physical part sample or 2D/3D CAD drawing, and our tooling team will engineer the die profile and test-fit it inside the matching box.',
      },
    ],
    relatedSlugs: ['hand-made-board-boxes', 'corrugated-boxes', 'corrugated-partitions'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-4',
  },
  {
    slug: 'paper-carry-bags',
    name: 'Paper Carry Bags',
    shortName: 'Paper Carry Bags',
    category: 'Print & Merchandising',
    tagline: 'Reinforced offset-printed retail and corporate paper carry bags with foil or UV branding.',
    seoTitle: 'Paper Carry Bags Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Custom printed paper carry bags in Hosur for apparel, watches, retail & corporate events. Kraft & art-card bags with matte lamination & foil.',
    keywords: [
      'paper carry bags manufacturer',
      'printed paper bags Hosur',
      'retail shopping bags Tamil Nadu',
    ],
    image: '/images/products/paper-carry-bags.svg',
    galleryImages: ['/images/products/paper-carry-bags.svg'],
    imageAlt: 'Structured paper carry bag with reinforced top turnover, gusset fold, and rope handles',
    overview:
      'A retail carry bag extends your packaging beyond the store counter. We manufacture structured paper carry bags with reinforced top turnovers, bottom board stiffeners, and crisp side gussets—printed on multi-colour offset presses and finished with lamination, foiling, or spot UV.',
    engineeringDetails: [
      'Constructed from 170–300 GSM art card, SBS board, or high-strength kraft paper depending on carried weight.',
      'Bottom gussets and handle turnover flaps are reinforced with heavy board inserts so handles do not tear under load.',
      'Supports cotton rope, twisted paper, or satin ribbon handles in colour-matched finishes.',
    ],
    specs: {
      material: 'Art Card, SBS Board, Virgin / Bleached Kraft Paper',
      plyOrThickness: '170 GSM – 300 GSM with reinforced base board',
      sizes: 'Portrait, landscape, and boutique square gusseted sizes',
      printing: 'Multi-colour offset printing inside and outside',
      finishes: 'Matte/gloss lamination, hot foil stamping, spot UV, eyelet reinforcement',
      moq: '[PLACEHOLDER: Confirm MOQ for paper carry bags]',
    },
    useCases: [
      'Watch and jewellery boutique retail bags',
      'Apparel, menswear, and baby-wear showroom bags',
      'Corporate conference and product-launch kit bags',
    ],
    industries: ['watch', 'textiles-apparel', 'food-dairy'],
    faqs: [
      {
        question: 'What GSM paper is recommended for apparel and watch retail bags?',
        answer:
          '210 GSM to 250 GSM art card with matte lamination and a 350 GSM base stiffener provides the ideal balance of stiffness, print sharpness, and load-bearing strength.',
      },
    ],
    relatedSlugs: ['hand-made-board-boxes', 'tags', 'catalogs'],
    featuredInBento: true,
    bentoSpan: 'md:col-span-4',
  },
  {
    slug: 'tags',
    name: 'Tags',
    shortName: 'Hang Tags',
    category: 'Print & Merchandising',
    tagline: 'Die-cut garment hang tags, industrial identification tags, and foil-stamped brand labels.',
    seoTitle: 'Printed Hang Tags & Industrial Tags Hosur | IWill Paper',
    seoDescription:
      'Custom die-cut hang tags and industrial identification tags in Hosur. Multi-colour offset, foiling, UV coating & eyelet punching.',
    keywords: ['garment hang tags Hosur', 'printed product tags Tamil Nadu', 'foil stamped tags'],
    image: '/images/products/tags.svg',
    galleryImages: ['/images/products/tags.svg'],
    imageAlt: 'Precision die-cut garment and product hang tags with clean drill holes and foil accents',
    overview:
      'From multi-layered apparel hang tags to durable industrial part-identification tags, our tag production combines crisp offset typography with custom die-cut silhouettes, hole punching, and optional metal eyelets.',
    engineeringDetails: [
      'Printed on 300–400 GSM art card, kraft board, or duplex board; double-board pasting available for extra-thick 700+ GSM tags.',
      'Precision hole punching, rounded corners, stringing-ready slots, and variable barcode/QR zones.',
    ],
    specs: {
      material: 'Art Card, Kraft Card, Duplex Board (single or pasted double-ply)',
      plyOrThickness: '300 GSM – 700+ GSM',
      sizes: 'Custom rectangular or die-cut shapes',
      printing: 'Front & back multi-colour offset',
      finishes: 'Matte lamination, spot UV, hot foil stamping, punching',
      moq: '[PLACEHOLDER: Confirm MOQ for printed tags]',
    },
    useCases: ['Apparel & baby-wear hang tags', 'Watch & accessory price/spec tags', 'Industrial batch tags'],
    industries: ['textiles-apparel', 'watch', 'automotive'],
    faqs: [
      {
        question: 'Can you produce double-thick pasted tags with foil stamping?',
        answer:
          'Yes. We can paste two 350 GSM boards together and apply hot foil stamping and spot UV for a rigid, premium garment tag.',
      },
    ],
    relatedSlugs: ['header-cards', 'paper-carry-bags', 'printed-duplex-boxes'],
  },
  {
    slug: 'posters',
    name: 'Posters',
    shortName: 'Posters',
    category: 'Print & Merchandising',
    tagline: 'High-definition multi-colour offset posters for dealer networks, retail displays, and factories.',
    seoTitle: 'Commercial Offset Posters Printing Hosur | IWill Paper',
    seoDescription:
      'Multi-colour offset posters in Hosur for dealer showrooms, retail promotions, and industrial safety/SOP charts.',
    keywords: ['offset poster printing Hosur', 'dealer display posters Tamil Nadu'],
    image: '/images/products/posters.svg',
    galleryImages: ['/images/products/posters.svg'],
    imageAlt: 'Crisp multi-colour offset printed commercial posters and technical wall charts',
    overview:
      'Our multi-colour offset presses produce sharp, colour-consistent posters for retail point-of-sale, automotive dealer showrooms, and factory-floor visual management boards.',
    engineeringDetails: [
      'Printed on 130–250 GSM art paper or art card with high ink density and crisp half-tone screening.',
      'Optional gloss/matte lamination or aqueous coating for wipe-clean durability in workshops and showrooms.',
    ],
    specs: {
      material: 'Gloss / Matte Art Paper, Art Card',
      plyOrThickness: '130 GSM – 250 GSM',
      sizes: 'A3, A2, B2, and custom sheet sizes',
      printing: 'Multi-colour offset printing',
      finishes: 'Aqueous coating, matte/gloss lamination, UV varnish',
      moq: '[PLACEHOLDER: Confirm MOQ for offset posters]',
    },
    useCases: ['Retail & showroom campaign posters', 'Dealer technical charts', 'Factory SOP & safety posters'],
    industries: ['automotive', 'textiles-apparel', 'electrical-engineering', 'food-dairy'],
    faqs: [
      {
        question: 'Do you laminate posters for industrial shop-floor use?',
        answer:
          'Yes, thermal matte or gloss lamination protects posters against oil, dust, and moisture on factory floors.',
      },
    ],
    relatedSlugs: ['catalogs', 'header-cards'],
  },
  {
    slug: 'catalogs',
    name: 'Catalogs',
    shortName: 'Catalogs',
    category: 'Print & Merchandising',
    tagline: 'Technical product catalogs, specification books, and lookbooks printed with colour accuracy.',
    seoTitle: 'Product Catalog Printing in Hosur | IWill Paper Products',
    seoDescription:
      'Industrial & retail product catalog printing in Hosur. Multi-colour offset, centre-pin or perfect binding, spot UV & lamination.',
    keywords: ['catalog printing Hosur', 'industrial brochure printing Tamil Nadu'],
    image: '/images/products/catalogs.svg',
    galleryImages: ['/images/products/catalogs.svg'],
    imageAlt: 'Offset printed technical product catalog with saddle-stitched spine and matte laminated cover',
    overview:
      'Engineering buyers and retail merchandisers rely on clear, well-bound product catalogs. We print technical spare-part catalogs, apparel lookbooks, and corporate profiles with accurate colour reproduction and clean binding.',
    engineeringDetails: [
      'Covers printed on 250–300 GSM art card with matte lamination and optional spot UV or foil title treatment.',
      'Inner pages on 115–170 GSM art paper, finished with centre-pin (saddle stitch) or perfect binding.',
    ],
    specs: {
      material: 'Art Paper inner pages + Art Card cover',
      plyOrThickness: '115–170 GSM inner / 250–300 GSM cover',
      sizes: 'A4, A5, square, and custom trim sizes',
      printing: 'Multi-colour offset printing',
      finishes: 'Lamination, spot UV, foil stamping, centre-pin or perfect binding',
      moq: '[PLACEHOLDER: Confirm MOQ for catalogs]',
    },
    useCases: ['Automotive & electrical spare-part catalogs', 'Apparel seasonal lookbooks', 'Corporate capabilities brochures'],
    industries: ['automotive', 'electrical-engineering', 'textiles-apparel', 'watch'],
    faqs: [
      {
        question: 'Which binding style is best for technical catalogs?',
        answer:
          'Saddle-stitch (centre-pin) works cleanly up to 48–64 pages; for thicker specification manuals, perfect binding provides a flat, printable spine.',
      },
    ],
    relatedSlugs: ['posters', 'printed-duplex-boxes', 'paper-carry-bags'],
  },
  {
    slug: 'header-cards',
    name: 'Header Cards',
    shortName: 'Header Cards',
    category: 'Print & Merchandising',
    tagline: 'Folded blister and polybag header cards with euro-slot punching for retail pegboards.',
    seoTitle: 'Printed Header Cards Manufacturer Hosur | IWill Paper',
    seoDescription:
      'Custom printed header cards in Hosur for hardware, electricals, apparel & retail pegboard displays. Euro-slot die-cut & offset printed.',
    keywords: ['header cards manufacturer', 'blister header cards Hosur', 'pegboard packaging cards'],
    image: '/images/products/header-cards.svg',
    galleryImages: ['/images/products/header-cards.svg'],
    imageAlt: 'Folded offset-printed header cards with euro-slot pegboard punch',
    overview:
      'Header cards turn simple polybags and blister packs into shelf-ready retail units. Creased at the centre and punched with standard round or euro-slots, they display branding, part numbers, and barcodes clearly on retail hooks.',
    engineeringDetails: [
      'Printed on 300–400 GSM duplex board or art card for rigid hang-hole strength without tearing.',
      'Supplied pre-creased and die-punched with euro-slots or round hang holes, ready for stapling or heat-sealing.',
    ],
    specs: {
      material: 'Duplex Board / Art Card',
      plyOrThickness: '300 GSM – 400 GSM',
      sizes: 'Custom width & folded height',
      printing: 'Multi-colour offset printing',
      finishes: 'Varnish, lamination, euro-slot / round-hole die-punching',
      moq: '[PLACEHOLDER: Confirm MOQ for header cards]',
    },
    useCases: ['Electrical accessories & cable packs', 'Automotive spare-part polybag headers', 'Apparel & hosiery pegboard packs'],
    industries: ['electrical-engineering', 'automotive', 'textiles-apparel'],
    faqs: [
      {
        question: 'Can you punch custom euro-slots or butterfly hang holes?',
        answer:
          'Yes, our die-cutting tooling supports standard euro-slots, round holes, and custom hang cutouts.',
      },
    ],
    relatedSlugs: ['tags', 'printed-duplex-boxes'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
