export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedProductSlugs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'duplex-vs-corrugated-boxes-which-suits-your-product',
    title: 'Duplex vs Corrugated Boxes: Which Suits Your Product?',
    seoTitle: 'Duplex vs Corrugated Boxes Guide | IWill Paper Hosur',
    seoDescription:
      'Compare printed duplex cartons and 3-ply/5-ply corrugated boxes on strength, print quality, cost, and retail vs transit use cases.',
    category: 'Structural Engineering',
    readTime: '4 min read',
    publishedAt: '2026-09-15',
    excerpt:
      'A practical breakdown for procurement teams choosing between folding duplex cartons, litho-laminated E-flute, and multi-ply corrugated shippers.',
    image: '/images/products/printed-duplex-boxes.svg',
    imageAlt: 'Comparison of printed duplex folding carton and kraft corrugated box',
    sections: [
      {
        heading: '1. Understanding the structural difference',
        paragraphs: [
          'Printed duplex boxes are single-sheet folding cartons made from solid paperboard (typically 250 to 450 GSM). They fold flat, assemble quickly on packing lines, and offer a smooth clay-coated surface ideal for crisp multi-colour offset graphics.',
          'Corrugated boxes, by contrast, sandwich a fluted medium between two or more kraft liner sheets (3-ply, 5-ply, or 7-ply). That air-gap arch structure gives corrugated board its superior edge-crush strength, cushioning, and vertical stacking resistance.',
        ],
      },
      {
        heading: '2. When to specify a Printed Duplex Box',
        paragraphs: [
          'Choose duplex board when your product is lightweight (typically under 1–2 kg), sits on a retail shelf, or needs high-definition typography—such as pharmaceutical mono-cartons, electrical switches, garments, or dairy multipacks.',
        ],
        bullets: [
          'Sharp 5pt–6pt text, barcodes, and Pantone brand colours',
          'Compact warehouse storage when shipped flat',
          'Supports window patching, spot UV, lamination, and hot foil stamping',
        ],
      },
      {
        heading: '3. When to specify a Corrugated Box',
        paragraphs: [
          'Specify 3-ply or 5-ply corrugated boxes whenever goods face pallet stacking, courier handling, or heavy unit weights. For products that need both retail graphics and corrugated strength, litho-lamination bonds a printed duplex top sheet onto E-flute or B-flute corrugated board.',
        ],
        bullets: [
          'Automotive components, castings, and industrial spares',
          'Master cartons holding multiple duplex unit boxes',
          'Compatible with interlocking corrugated partitions and punched foam inserts',
        ],
      },
    ],
    relatedProductSlugs: ['printed-duplex-boxes', 'corrugated-boxes'],
  },
  {
    slug: 'how-to-choose-the-right-ply-for-heavy-automotive-parts',
    title: 'How to Choose the Right Ply for Heavy Automotive Parts',
    seoTitle: 'Choosing Corrugated Ply for Automotive Parts | IWill Paper',
    seoDescription:
      'Learn how 3-ply, 5-ply, and 7-ply corrugated board, flute profiles, and partitions protect heavy automotive components in transit.',
    category: 'Automotive Packaging',
    readTime: '5 min read',
    publishedAt: '2026-09-28',
    excerpt:
      'Selecting corrugated board purely by ply count can lead to crushed corners. Here is how GSM, burst factor, flute profile, and partitions work together.',
    image: '/images/industries/automotive.svg',
    imageAlt: 'Heavy-duty 5-ply corrugated box with partitions for automotive parts',
    sections: [
      {
        heading: 'Why ply count alone is not enough',
        paragraphs: [
          'Two 5-ply cartons can perform very differently on a pallet. Beyond the number of layers, edge-crush resistance and burst strength depend on the GSM of each kraft liner, the stiffness of the fluting medium, and whether virgin or recycled kraft is used.',
        ],
      },
      {
        heading: 'Matching flute profile to part weight',
        paragraphs: [
          'In the Hosur and Bengaluru automotive belt, Tier-1 suppliers typically match ply and flute combinations to component mass and pallet height:',
        ],
        bullets: [
          '3-Ply (B or C Flute): Light plastic trims, filters, gaskets, and inner unit cartons under 10 kg.',
          '5-Ply (BC or EB Flute): Machined shafts, starter motors, electrical assemblies, and 12–30 kg master shippers.',
          '7-Ply Heavy Duty: Export consignments, dense metal castings, and multi-tier sea/road freight loads.',
        ],
      },
      {
        heading: 'Eliminating internal movement with partitions and foam',
        paragraphs: [
          'Even a strong outer box fails if heavy metal parts slam against each other or punch through the side wall. Adding slotted corrugated partitions or die-punched EPE foam inserts distributes load evenly and protects machined threads.',
        ],
      },
    ],
    relatedProductSlugs: ['corrugated-boxes', 'corrugated-partitions', 'punched-foam-materials'],
  },
  {
    slug: 'foil-stamping-vs-uv-coating',
    title: 'Foil Stamping vs UV Coating: Choosing the Right Finish',
    seoTitle: 'Foil Stamping vs UV Coating for Packaging | IWill Paper',
    seoDescription:
      'Understand the visual, tactile, and cost differences between hot foil stamping, spot UV coating, and matte lamination on packaging.',
    category: 'Print & Finishing',
    readTime: '4 min read',
    publishedAt: '2026-10-08',
    excerpt:
      'Both foil stamping and spot UV create contrast on dark or matte cartons—but they behave differently under light, on curved folds, and at scale.',
    image: '/images/finishing/foil-uv-macro.svg',
    imageAlt: 'Macro comparison of metallic hot foil stamping and gloss spot UV coating on matte board',
    sections: [
      {
        heading: 'Hot Foil Stamping: Metallic permanence',
        paragraphs: [
          'Hot foil stamping transfers a thin metallic or pigmented foil film onto paperboard using a heated brass or magnesium die under pressure. It produces a crisp, opaque metallic reflection—most commonly gold, silver, copper, or matte black—that ink alone cannot replicate.',
          'Because the die presses into the board slightly, foil stamping adds subtle tactile depth, making it ideal for watch boxes, luxury apparel tags, and rigid gift cartons.',
        ],
      },
      {
        heading: 'Spot UV Coating: Tactile gloss contrast',
        paragraphs: [
          'Spot UV applies a clear liquid polymer onto selected areas of a printed sheet and cures it instantly under ultraviolet light. Over a matte-laminated navy or kraft surface, spot UV creates a dramatic contrast between velvety matte paper and raised, glass-like gloss.',
        ],
      },
      {
        heading: 'Which should your project use?',
        paragraphs: [
          'Use hot foil stamping for brand crests, borders, and celebratory editions where true metallic sheen is required. Use spot UV when you want to highlight product photography, architectural patterns, or large tonal areas without metallic colour.',
        ],
        bullets: [
          'Combine matte BOPP lamination + spot UV for modern industrial and electronics packaging',
          'Combine matte lamination + gold foil for watches, horology, and festive apparel boxes',
          'Keep both finishes at least 2–3 mm away from sharp fold creases to prevent cracking',
        ],
      },
    ],
    relatedProductSlugs: ['hand-made-board-boxes', 'printed-duplex-boxes', 'paper-carry-bags'],
  },
  {
    slug: 'packaging-for-watch-and-luxury-products',
    title: 'Packaging for Watch and Luxury Products: Tolerances & Fitment',
    seoTitle: 'Watch & Luxury Rigid Box Packaging Guide | IWill Paper',
    seoDescription:
      'How rigid kappa board, V-grooving, punched foam cradles, and foil finishes come together in watch packaging boxes.',
    category: 'Luxury & Rigid Boxes',
    readTime: '4 min read',
    publishedAt: '2026-10-20',
    excerpt:
      'What separates a precision-built rigid watch box from an ordinary gift carton: board thickness, corner wrapping, and cavity tolerances.',
    image: '/images/industries/watch.svg',
    imageAlt: 'Hand-made rigid watch box with precision foam insert',
    sections: [
      {
        heading: 'The 90-degree corner and lid fitment',
        paragraphs: [
          'A luxury watch box is built around a rigid greyboard or kappa board core (typically 1.8 mm to 2.5 mm thick). V-grooving the board before folding allows the outer wrap to sit tightly around sharp 90-degree edges without bulging.',
          'Equally critical is the friction fit between lid and base—engineered so the lid glides down smoothly under its own weight without binding or falling loose.',
        ],
      },
      {
        heading: 'Integrating punched foam and retail carry bags',
        paragraphs: [
          'Inside the box, a die-punched EVA or high-density EPE foam insert holds the watch head and strap securely. Designing the foam cavity alongside the outer box—and pairing it with a matching matte-laminated paper carry bag and hang tag—creates a cohesive retail presentation.',
        ],
      },
    ],
    relatedProductSlugs: ['hand-made-board-boxes', 'punched-foam-materials', 'paper-carry-bags'],
  },
  {
    slug: 'how-to-prepare-artwork-for-box-printing',
    title: 'How to Prepare Artwork for Box Printing: A Pre-Press Checklist',
    seoTitle: 'Artwork Preparation Guide for Box Printing | IWill Paper',
    seoDescription:
      'Pre-press checklist for offset box printing: dielines, 3mm bleed, CMYK/Pantone colour setup, overprint, and crease-safe zones.',
    category: 'Pre-Press & Design',
    readTime: '5 min read',
    publishedAt: '2026-11-02',
    excerpt:
      'Avoid costly press delays by setting up your dieline layer, bleed, rich black, and spot-UV masks cleanly before sending files to production.',
    image: '/images/products/catalogs.svg',
    imageAlt: 'Offset print proof and structural box dieline layout',
    sections: [
      {
        heading: '1. Work on the approved structural dieline',
        paragraphs: [
          'Always request or confirm the exact CAD dieline (cut lines, crease/fold lines, glue flaps, and window cutouts) before laying out graphics. Keep the dieline on a separate locked, non-printing spot-colour layer.',
        ],
      },
      {
        heading: '2. Bleed, safety margins, and glue flaps',
        paragraphs: [
          'Every background colour or photograph extending to a cut edge must include at least 3 mm of bleed past the cut line. Keep all text, barcodes, and logos at least 3–4 mm inside fold and cut lines, and leave glue flaps ink-free and varnish-free so adhesive bonds cleanly.',
        ],
        bullets: [
          'Convert all colours to CMYK or named Pantone spot swatches (no RGB)',
          'Use 300 DPI minimum resolution for raster images at 100% print size',
          'Outline all fonts or package them with the native Adobe Illustrator / PDF/X-1a file',
          'Supply separate 100% K vector masks for Spot UV and Hot Foil Stamping plates',
        ],
      },
    ],
    relatedProductSlugs: ['printed-duplex-boxes', 'catalogs', 'posters'],
  },
  {
    slug: 'packaging-requirements-for-pharma',
    title: 'Packaging Requirements for Pharma Mono-Cartons & Shippers',
    seoTitle: 'Pharma Packaging Requirements Guide | IWill Paper Hosur',
    seoDescription:
      'Key board, print legibility, barcode contrast, and corrugated transit requirements for pharmaceutical mono-cartons.',
    category: 'Pharmaceuticals',
    readTime: '4 min read',
    publishedAt: '2026-11-18',
    excerpt:
      'Why white-back duplex / FBB board, micro-text sharpness, and batch-coding varnish windows matter in pharmaceutical carton manufacturing.',
    image: '/images/industries/pharma.svg',
    imageAlt: 'Pharmaceutical duplex mono-carton with clean dosage panel and barcode zone',
    sections: [
      {
        heading: 'Board cleanliness and cartoning line performance',
        paragraphs: [
          'Pharmaceutical mono-cartons typically use 300–350 GSM white-back duplex board or virgin Folding Box Board (FBB). Consistent caliper and clean pre-creasing ensure cartons open squarely on high-speed blister and bottle packing lines.',
        ],
      },
      {
        heading: 'Micro-typography and batch-coding zones',
        paragraphs: [
          'Dosage tables, statutory warnings, and composition lists often sit at 5pt to 7pt type. Multi-colour offset printing with sharp plate screening keeps fine serifs and numerals legible. Where inkjet or thermal batch-coding is applied on the packing line, leave the coding window free of heavy UV varnish.',
        ],
        bullets: [
          'High-contrast dark-on-light barcode zones for reliable scanner reads',
          'Tamper-evident tuck or glued flap geometries',
          '3-ply and 5-ply corrugated master shippers with partitions for glass syrup bottles',
        ],
      },
    ],
    relatedProductSlugs: ['printed-duplex-boxes', 'corrugated-boxes', 'corrugated-partitions'],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
