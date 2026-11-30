import type { PublicProduct } from '@/lib/storefront';

export const FALLBACK_CATEGORIES = [
  {
    id: 'cat-audio-video',
    name: 'Audio & Video Cables',
    slug: 'audio-video-cables',
    description: '3.5mm AUX, RCA, Optical Toslink, XLR, TRS, and speaker audio cables.',
    sortOrder: 1,
    isActive: true
  },
  {
    id: 'cat-electronic-acc',
    name: 'Electronic Accessories',
    slug: 'electronic-accessories',
    description: 'GaN chargers, surge protectors, memory cards, flash drives, and cable organizers.',
    sortOrder: 2,
    isActive: true
  },
  {
    id: 'cat-adapters',
    name: 'Adapters & Connectors',
    slug: 'adapters-connectors',
    description: 'USB-C audio adapters, Gigabit Ethernet dongles, splitters, and couplers.',
    sortOrder: 3,
    isActive: true
  },
  {
    id: 'cat-computer',
    name: 'Computer Accessories',
    slug: 'computer-accessories',
    description: 'USB-C hubs, keyboards, mice, webcams, laptop stands, and SSD enclosures.',
    sortOrder: 4,
    isActive: true
  },
  {
    id: 'cat-mobile',
    name: 'Mobile Accessories',
    slug: 'mobile-accessories',
    description: 'PD cables, power banks, Qi2 wireless chargers, mounts, and earbuds.',
    sortOrder: 5,
    isActive: true
  },
  {
    id: 'cat-home-electronics',
    name: 'Home Electronics',
    slug: 'home-electronics',
    description: 'Headphones, Bluetooth speakers, smart plugs, switches, and home AV gear.',
    sortOrder: 6,
    isActive: true
  }
];

const EBAY_STORE = 'https://www.ebay.com/usr/sword-enterprise-llc';
const BASE_TIME = new Date('2026-01-20T00:00:00Z').getTime();

type RawProductSpec = [
  slug: string,
  name: string,
  priceCents: number,
  images: string[],
  shortDescription: string,
  features: string[],
  specs: Record<string, string>,
  isFeatured?: boolean
];

function buildCategoryProducts(
  catIndex: number,
  category: { id: string; name: string; slug: string },
  items: RawProductSpec[]
): PublicProduct[] {
  return items.map((item, idx) => {
    const [slug, name, priceCents, images, shortDescription, features, specs, isFeatured = false] =
      item;
    const sku = `SWD-${catIndex + 1}${String(idx + 1).padStart(2, '0')}`;
    return {
      id: `prod-${slug}`,
      slug,
      name,
      sku,
      shortDescription,
      description: `${shortDescription} Designed for reliable everyday operation and backed by clear product specifications from SWORD ENTERPRISE LLC.`,
      priceCents,
      currency: 'USD',
      status: 'PUBLISHED',
      availability: 'MARKETPLACE_ONLY',
      stockQuantity: null,
      isFeatured,
      images,
      features,
      specifications: {
        ...specs,
        Category: category.name,
        Fulfillment: 'Available via Official eBay Store'
      },
      ebayUrl: EBAY_STORE,
      shippingNotes: 'Shipping options and handling times are listed on our official eBay store.',
      returnNotes: 'Returns and refunds follow our Return Policy and applicable eBay terms.',
      seoTitle: `${name} | SWORD ENTERPRISE LLC`,
      seoDescription: shortDescription,
      category,
      createdAt: new Date(BASE_TIME - (catIndex * 20 + idx) * 3600_000)
    };
  });
}

const AUDIO_VIDEO_ITEMS: RawProductSpec[] = [
  [
    '3-5mm-aux-to-2-rca-audio-video-cable',
    '3.5mm AUX to 2 RCA Audio Video Cable',
    1299,
    ['/images/aux-to-rca.jpg', '/images/audio-cable.jpg'],
    'A practical audio connectivity cable designed to connect compatible devices equipped with a 3.5mm audio port to RCA audio inputs.',
    ['3.5mm AUX stereo connector', 'Dual RCA connectors', 'Suitable for compatible audio equipment', 'Convenient everyday connectivity'],
    { 'Connector A': '3.5mm Male Stereo AUX', 'Connector B': 'Dual RCA Male' },
    true
  ],
  [
    '3-5mm-male-to-male-stereo-aux-cable-3ft',
    '3.5mm Male to Male Stereo AUX Audio Cable (3 ft)',
    799,
    ['/images/audio-cable.jpg'],
    'Compact 3-foot stereo auxiliary audio cord for connecting phones, laptops, and car stereos or portable speakers.',
    ['Standard 3.5mm TRS stereo plugs', 'Flexible tangle-resistant jacket', 'Clear analog stereo audio', 'Slim connector housing fits phone cases'],
    { Connectors: '3.5mm Male to 3.5mm Male', Length: '3 ft (0.9 m)' }
  ],
  [
    '3-5mm-braided-stereo-aux-audio-cable-6ft',
    '3.5mm Braided Stereo AUX Audio Cable (6 ft)',
    999,
    ['/images/studio-audio-1.jpg'],
    'Nylon-braided 6-foot 3.5mm male-to-male auxiliary audio cable with gold-plated connectors for home stereos, headphones, and car audio.',
    ['Double-braided nylon exterior', 'Gold-plated 3.5mm TRS plugs', 'Oxygen-free copper core', '6-foot extended desk & car reach'],
    { Connectors: '3.5mm TRS Male to Male', Length: '6 ft (1.8 m)' },
    true
  ],
  [
    '3-5mm-coiled-car-aux-audio-cable-6ft',
    '3.5mm Male to Male Coiled Car AUX Audio Cable (6 ft)',
    949,
    ['/images/aux-to-rca.jpg'],
    'Retractable coiled 3.5mm stereo auxiliary cable ideal for keeping vehicle dashboards and desk setups tidy.',
    ['Space-saving coiled cord design', 'Extends comfortably up to 6 ft', 'Gold-plated 3.5mm TRS tips', 'Universal car & home AUX compatibility'],
    { Connectors: '3.5mm TRS Male to Male', Length: 'Coiled up to 6 ft' }
  ],
  [
    '3-5mm-right-angle-aux-audio-cable-4ft',
    '3.5mm Right-Angle Stereo AUX Audio Cable (4 ft)',
    899,
    ['/images/aux-adapter.jpg'],
    'Low-profile 90-degree L-shaped 3.5mm audio cable designed to reduce port strain on smartphones, audio interfaces, and car dash jacks.',
    ['90-degree right-angle 3.5mm plug', 'Slim step-down barrel fits cases', 'Shielded stereo audio transmission', '4-foot everyday cord length'],
    { Connectors: '3.5mm Right-Angle to Straight', Length: '4 ft (1.2 m)' }
  ],
  [
    '3-5mm-aux-extension-cable-6ft',
    '3.5mm AUX Extension Audio Cable Male to Female (6 ft)',
    899,
    ['/images/audio-cable.jpg'],
    'Extend the reach of wired headphones, desktop speakers, or microphone cables by 6 feet without audio degradation.',
    ['3.5mm stereo male to female socket', 'Step-down bevel fits recessed jacks', 'Preserves crisp analog signal', 'Works with headphones & AUX cords'],
    { Connectors: '3.5mm Male to Female', Length: '6 ft (1.8 m)' }
  ],
  [
    '3-5mm-trrs-mic-stereo-audio-cable-6ft',
    '3.5mm 4-Pole TRRS Mic & Stereo Audio Cable (6 ft)',
    1049,
    ['/images/headphones-cable.jpg'],
    '4-conductor TRRS auxiliary audio cable carrying both stereo playback and microphone signal for headsets and sound cards.',
    ['4-pole TRRS supports audio + mic', 'Gold-plated corrosion-resistant tips', 'Braided tangle-free cord', 'Compatible with CTIA headsets'],
    { Connectors: '3.5mm TRRS 4-Pole Male to Male', Length: '6 ft (1.8 m)' }
  ],
  [
    'dual-rca-to-dual-rca-stereo-audio-cable-6ft',
    'Dual RCA to Dual RCA Stereo Audio Cable (6 ft)',
    1099,
    ['/images/aux-to-rca.jpg'],
    'Color-coded red/white dual RCA interconnect cable for amplifiers, AV receivers, turntables, and powered bookshelf speakers.',
    ['Color-coded Left/Right RCA plugs', 'Shielded copper conductors', 'Molded strain-relief collars', '6-foot home theater reach'],
    { Connectors: '2 RCA Male to 2 RCA Male', Length: '6 ft (1.8 m)' }
  ],
  [
    'dual-rca-shielded-stereo-audio-cable-12ft',
    'Dual RCA to Dual RCA Shielded Audio Cable (12 ft)',
    1399,
    ['/images/studio-audio-2.jpg'],
    'Long-run 12-foot dual RCA stereo audio cable with foil + braided shielding for across-the-room receiver and speaker placement.',
    ['12-foot long room reach', 'Dual-layer foil & braid shielding', 'Red/white molded grip collars', 'Low-capacitance analog signal'],
    { Connectors: '2 RCA Male to 2 RCA Male', Length: '12 ft (3.6 m)' }
  ],
  [
    '3-5mm-trs-to-dual-1-4-ts-breakout-cable',
    '3.5mm TRS to Dual 1/4" TS Breakout Audio Cable (6 ft)',
    1449,
    ['/images/studio-audio-3.jpg'],
    'Splits a 3.5mm stereo output from a laptop or phone into Left and Right 1/4-inch mono TS inputs on mixing consoles.',
    ['3.5mm stereo to dual 1/4" mono TS', 'Color-marked Left/Right leads', 'Heavy-duty Y-split housing', 'Ideal for mixers and studio monitors'],
    { Connectors: '3.5mm TRS to 2x 6.35mm TS', Length: '6 ft (1.8 m)' }
  ],
  [
    '3-5mm-trs-to-dual-xlr-male-audio-cable-6ft',
    '3.5mm TRS to Dual XLR Male Audio Cable (6 ft)',
    1499,
    ['/images/studio-audio-4.jpg'],
    'Connect a smartphone, tablet, or laptop 3.5mm output directly into Left/Right XLR console inputs for DJs and PA systems.',
    ['3.5mm stereo plug to dual 3-pin XLR', 'Shielded oxygen-free copper', 'Color-coded channel bands', 'Rugged molded Y-junction'],
    { Connectors: '3.5mm TRS to 2x XLR Male', Length: '6 ft (1.8 m)' }
  ],
  [
    'dual-rca-to-dual-1-4-ts-audio-cable-6ft',
    'Dual RCA to Dual 1/4" TS Audio Cable (6 ft)',
    1349,
    ['/images/studio-audio-1.jpg'],
    'Bridge DJ controllers, turntables, or consumer RCA audio gear to 1/4-inch mono TS mixer and studio monitor inputs.',
    ['Dual RCA male to dual 6.35mm TS male', 'Channel-labeled Left/Right ends', 'Flexible PVC jacket', 'Low-noise shielded conductors'],
    { Connectors: '2 RCA Male to 2x 6.35mm TS', Length: '6 ft (1.8 m)' }
  ],
  [
    'digital-optical-toslink-audio-cable-6ft',
    'Digital Optical Toslink Audio Cable (6 ft)',
    1249,
    ['/images/audio-cable.jpg'],
    'Fiber-optic S/PDIF Toslink cable delivering clean multi-channel digital audio between TVs, soundbars, and AV receivers.',
    ['Immune to electrical EMI/RFI noise', 'Supports uncompressed PCM & 5.1/7.1', 'Removable protective tip caps', 'Precision-polished optical core'],
    { Interface: 'S/PDIF Toslink Optical', Length: '6 ft (1.8 m)' }
  ],
  [
    'digital-optical-toslink-audio-cable-10ft',
    'Digital Optical Toslink Braided Audio Cable (10 ft)',
    1499,
    ['/images/studio-audio-2.jpg'],
    'Extended 10-foot braided optical Toslink digital audio cord for wall-mounted TVs, DACs, and surround soundbars.',
    ['10-foot extended braided cord', 'Zero ground-loop hum', 'Gold-plated metal ferrules', 'Supports Dolby Digital & DTS'],
    { Interface: 'S/PDIF Toslink Optical', Length: '10 ft (3.0 m)' }
  ],
  [
    'subwoofer-coaxial-rca-mono-cable-10ft',
    'Subwoofer Coaxial RCA Mono Audio Cable (10 ft)',
    1399,
    ['/images/aux-to-rca.jpg'],
    'Shielded 75-ohm coaxial RCA cable built for deep, hum-free low-frequency connections between AV receivers and subwoofers.',
    ['75-ohm shielded coaxial construction', 'Split-tip RCA center pin grip', 'Minimizes 60Hz ground hum', '10-foot room placement reach'],
    { Connectors: '1 RCA Male to 1 RCA Male', Length: '10 ft (3.0 m)' }
  ],
  [
    '6-35mm-trs-balanced-stereo-audio-cable-6ft',
    '6.35mm (1/4") TRS Balanced Audio Cable (6 ft)',
    1349,
    ['/images/studio-audio-3.jpg'],
    '1/4-inch TRS balanced audio interconnect cable for studio monitors, audio interfaces, mixers, and synthesizers.',
    ['Balanced 1/4" TRS connectors', 'Low-capacitance oxygen-free copper', 'Spiral shielding rejects noise', 'Durable flexible PVC jacket'],
    { Connectors: '6.35mm TRS Male to Male', Length: '6 ft (1.8 m)' }
  ],
  [
    '6-35mm-ts-instrument-audio-cable-10ft',
    '6.35mm (1/4") TS Instrument Audio Cable (10 ft)',
    1499,
    ['/images/studio-audio-4.jpg'],
    'Low-noise 1/4-inch TS mono instrument audio cable for electric guitars, keyboards, amplifiers, and pedalboards.',
    ['Straight-to-straight 1/4" TS plugs', 'Tweed/braided noise-shielded jacket', 'Heavy-duty spring strain relief', '10-foot stage & studio reach'],
    { Connectors: '6.35mm TS Mono Male to Male', Length: '10 ft (3.0 m)' }
  ],
  [
    'xlr-male-to-female-microphone-cable-10ft',
    'XLR Male to Female Studio Mic Audio Cable (10 ft)',
    1599,
    ['/images/audio-cable.jpg'],
    'Balanced 3-pin XLR microphone and line audio cable with locking metal latches for podcasting, vocal mics, and PA gear.',
    ['Locking 3-pin XLR metal connectors', 'Balanced noise-canceling twisted pair', '10-foot studio & stage reach', 'Flexible wear-resistant outer jacket'],
    { Connectors: '3-Pin XLR Male to Female', Length: '10 ft (3.0 m)' }
  ],
  [
    'usbc-to-3-5mm-braided-audio-cable-4ft',
    'USB-C to 3.5mm Braided Digital Audio Cable (4 ft)',
    1199,
    ['/images/usbc-cable.jpg'],
    'Direct USB-C male to 3.5mm male AUX audio cable with built-in DAC chip for connecting USB-C phones directly to car stereos or speakers.',
    ['Built-in digital-to-analog DAC chip', 'No separate dongle needed', 'Braided 4-foot cord', 'Plug-and-play car & speaker audio'],
    { Connectors: 'USB-C Male to 3.5mm AUX Male', Length: '4 ft (1.2 m)' }
  ],
  [
    '16awg-ofc-speaker-audio-cable-banana-plugs-6ft',
    '16AWG Speaker Audio Cable with Banana Plugs (6 ft)',
    1799,
    ['/images/studio-audio-1.jpg'],
    'Pre-terminated 16-gauge oxygen-free copper speaker cable fitted with color-coded gold-plated banana plugs for stereo receivers.',
    ['Pre-installed 4mm banana plugs', '16AWG oxygen-free copper wire', 'Clear red/black polarity boots', 'Connects amp to passive speakers'],
    { Gauge: '16AWG OFC Copper', Termination: 'Dual Banana Plugs (6 ft)' }
  ]
];

const ELECTRONIC_ACCESSORY_ITEMS: RawProductSpec[] = [
  [
    'dual-port-usb-fast-wall-charger-kit',
    'Dual-Port USB Fast Wall Charger & Cable Kit',
    2399,
    ['/images/usb-charger.jpg'],
    'Compact dual-port USB wall power adapter engineered for safe everyday charging of smartphones, tablets, and accessories.',
    ['Dual USB charging outputs', 'Over-current & thermal protection', '100–240V travel-ready AC input', 'Universal device compatibility'],
    { Input: 'AC 100–240V ~ 50/60Hz', Outputs: 'Dual USB Ports' },
    true
  ],
  [
    '6-outlet-surge-protector-power-strip-usb',
    '6-Outlet Surge Protector Power Strip with 3 USB Ports',
    2499,
    ['/images/power-cable.jpg'],
    'Desktop power strip combining 6 grounded AC outlets and 3 USB-A charging ports with built-in surge suppression.',
    ['6 grounded AC outlets + 3 USB ports', 'Integrated circuit breaker switch', '5 ft heavy-duty braided cord', 'Fire-retardant ABS housing'],
    { Outlets: '6 AC + 3 USB-A', 'Cord Length': '5 ft' }
  ],
  [
    '3-outlet-desktop-power-strip-usbc-pd',
    '3-Outlet Desktop Power Strip with USB-C PD Port',
    2199,
    ['/images/power-cable.jpg'],
    'Compact desktop AC + USB-C power hub designed for workstations, nightstands, and travel setups.',
    ['3 wide-spaced AC outlets', '20W USB-C PD + 2x USB-A ports', 'Non-slip rubberized base pads', 'Compact footprint'],
    { Outlets: '3 AC + 1 USB-C + 2 USB-A', 'USB-C Output': 'Up to 20W PD' }
  ],
  [
    '65w-3-port-gan-usbc-fast-wall-charger',
    '65W 3-Port GaN USB-C Fast Wall Charger',
    3499,
    ['/images/usb-charger.jpg'],
    'Gallium Nitride (GaN) 65W charger featuring 2 USB-C ports and 1 USB-A port to power a laptop and phone simultaneously.',
    ['65W max Power Delivery output', 'Dual USB-C + 1 USB-A ports', 'Foldable US AC prongs', 'Cooler, smaller GaN architecture'],
    { 'Max Power': '65W PD 3.0', Ports: '2x USB-C, 1x USB-A' }
  ],
  [
    '100w-4-port-gan-desktop-charging-station',
    '100W 4-Port GaN Desktop Charging Station',
    4999,
    ['/images/usb-charger.jpg'],
    'High-output 100W 4-port desktop GaN power station capable of fast-charging two laptops plus mobile devices.',
    ['100W total power distribution', '3x USB-C PD + 1x USB-A QC', 'Detachable 5 ft AC power cord', 'Intelligent load balancing'],
    { 'Max Power': '100W GaN', Ports: '3x USB-C, 1x USB-A' }
  ],
  [
    'sandisk-128gb-ultra-sdxc-uhs-i-card',
    'SanDisk 128GB Ultra SDXC UHS-I Memory Card',
    1699,
    ['/images/usbc-hub.jpg'],
    '128GB Class 10 UHS-I SD card built for DSLR cameras, point-and-shoots, and Full HD video recording.',
    ['128GB storage capacity', 'UHS-I Class 10 speed rating', 'Waterproof, shockproof & X-ray proof', 'Write-protect side switch'],
    { Capacity: '128 GB', Format: 'SDXC UHS-I' }
  ],
  [
    'sandisk-256gb-extreme-microsdxc-adapter',
    'SanDisk 256GB Extreme microSDXC Card with Adapter',
    2699,
    ['/images/usbc-cable.jpg'],
    'High-speed 256GB microSDXC U3 V30 memory card with included full-size SD adapter for 4K cameras, drones, and handhelds.',
    ['256GB capacity + SD adapter', 'U3 / V30 / A2 rated for 4K video', 'High sequential read/write speeds', 'Built for harsh conditions'],
    { Capacity: '256 GB', Rating: 'UHS-I U3 V30 A2' }
  ],
  [
    'sandisk-64gb-ultra-dual-drive-usbc-usba',
    'SanDisk 64GB Dual Drive USB-C / USB-A Flash Drive',
    1499,
    ['/images/aux-adapter.jpg'],
    'Swivel dual-connector flash drive with both USB-C and USB-A plugs for transferring files between phones and PCs.',
    ['Reversible USB-C & standard USB-A', 'USB 3.2 Gen 1 high-speed transfers', 'Keyring loop swivel design', '64GB portable storage'],
    { Capacity: '64 GB', Interfaces: 'USB-C & USB-A 3.2' }
  ],
  [
    'sandisk-128gb-ultra-flair-usb-3-flash-drive',
    'SanDisk 128GB Ultra Flair USB 3.0 Flash Drive',
    1599,
    ['/images/aux-adapter.jpg'],
    'Durable metal-casing 128GB USB 3.0 thumb drive for quick document backups, media transfers, and boot utilities.',
    ['Sleek brushed metal housing', 'USB 3.0 fast file transfer', 'Backward compatible with USB 2.0', 'Compact keyring attachment'],
    { Capacity: '128 GB', Interface: 'USB 3.0 Type-A' }
  ],
  [
    'universal-travel-power-plug-adapter',
    'Universal Travel Power Plug Adapter (US/EU/UK/AU)',
    1999,
    ['/images/usb-charger.jpg'],
    'All-in-one international travel outlet adapter with slide-out US, EU, UK, and AU plugs plus built-in USB charging ports.',
    ['Covers 150+ countries (Type A/C/G/I)', 'Dual built-in USB charging ports', 'Safety shutters & spare fuse', 'Compact travel lock slider'],
    { Compatibility: 'US / EU / UK / AU Plugs', Safety: '8A Fuse + Child Shutters' }
  ],
  [
    'magnetic-cable-management-desk-clips-6pk',
    'Magnetic Cable Management Desk Clips (6-Pack)',
    999,
    ['/images/power-cable.jpg'],
    'Adhesive magnetic cord holders that keep USB-C, Lightning, and AUX cables anchored cleanly on desk edges.',
    ['Fits cables up to 7.5mm diameter', 'Strong residue-free acrylic adhesive', 'Snap-in magnetic latch', 'Set of 6 minimalist clips'],
    { Quantity: '6 Clips', Mounting: 'Adhesive Peel-and-Stick' }
  ],
  [
    'reusable-hook-loop-cable-ties-50pk',
    'Reusable Hook-and-Loop Cable Ties (50-Pack)',
    799,
    ['/images/power-cable.jpg'],
    '50 reusable self-gripping microfiber cable straps for organizing PC, TV, and audio wiring bundles.',
    ['50 straps (6-inch length)', 'Adjusts and reuses cleanly', 'Zero sharp edges on insulation', 'Ideal for A/V and desk setups'],
    { Quantity: '50 Straps', Length: '6 inches each' }
  ],
  [
    'braided-cable-sleeve-wire-organizer-10ft',
    'Braided Split Cable Sleeve Wire Organizer (10 ft)',
    1199,
    ['/images/power-cable.jpg'],
    'Self-wrapping 10-foot split braided loom sleeve that bundles messy TV and computer cords into one clean run.',
    ['Self-closing wrap-around design', 'Cuttable to custom lengths', 'Fits 4–8 standard cables', 'Heat-resistant PET weave'],
    { Length: '10 ft (3 m)', Diameter: '1/2 inch expandable' }
  ],
  [
    'digital-lcd-battery-tester',
    'Digital LCD AA/AAA/C/D/9V/Button Battery Tester',
    1099,
    ['/images/usb-charger.jpg'],
    'Pocket-sized digital battery checker that measures remaining voltage across AA, AAA, C, D, 9V, and 1.5V coin cells.',
    ['Clear LCD bar & voltage readout', 'Tests AA, AAA, C, D, 9V & button cells', 'Requires no internal battery to test 1.5V+', 'Compact drawer-ready size'],
    { Supported: 'AA, AAA, C, D, 9V, 1.5V Button', Display: 'Digital LCD' }
  ],
  [
    'cr2032-3v-lithium-coin-batteries-10pk',
    'CR2032 3V Lithium Coin Cell Batteries (10-Pack)',
    899,
    ['/images/usb-charger.jpg'],
    'Fresh 3V CR2032 lithium button batteries for key fobs, PC motherboards, scales, remotes, and trackers.',
    ['10 individually sealed cells', 'Consistent 3V lithium output', 'Leak-resistant stainless casing', 'Long shelf stability'],
    { Chemistry: '3V Lithium (CR2032)', Pack: '10 Batteries' }
  ],
  [
    'aa-alkaline-high-capacity-batteries-16pk',
    'AA Alkaline High-Capacity Batteries (16-Pack)',
    1349,
    ['/images/usb-charger.jpg'],
    '1.5V AA alkaline batteries engineered for wireless mice, keyboards, controllers, flashlights, and remotes.',
    ['16-count value pack', '1.5V steady everyday output', 'Anti-leak seal construction', 'Mercury & cadmium free'],
    { Size: 'AA (LR6 1.5V)', Pack: '16 Batteries' }
  ],
  [
    'aaa-alkaline-high-capacity-batteries-16pk',
    'AAA Alkaline High-Capacity Batteries (16-Pack)',
    1299,
    ['/images/usb-charger.jpg'],
    '1.5V AAA alkaline batteries suited for TV remotes, compact wireless peripherals, meters, and small electronics.',
    ['16-count value pack', '1.5V reliable output', 'Leak-protected shell', 'For everyday household electronics'],
    { Size: 'AAA (LR03 1.5V)', Pack: '16 Batteries' }
  ],
  [
    'electronics-screen-lens-cleaning-kit',
    'Electronics Microfiber Screen & Lens Cleaning Kit',
    1149,
    ['/images/keyboard.jpg'],
    'Alcohol- and ammonia-free spray cleaner with two ultra-fine microfiber cloths safe for monitors, laptops, and phones.',
    ['Streak-free, alcohol-free formula', 'Safe for anti-glare coatings', '2 washable microfiber cloths', 'Compact bottle for desk or travel'],
    { Contents: 'Spray Cleaner + 2 Microfiber Cloths', SafeFor: 'LCD, OLED, Glass' }
  ],
  [
    'electronics-air-blower-brush-cleaning-kit',
    'Precision Keyboard & Port Brush Cleaning Kit',
    1449,
    ['/images/keyboard.jpg'],
    'Multi-tool electronics maintenance kit featuring a manual air blower, keycap puller, soft brush, and port cleaning picks.',
    ['Zero-propellant manual air blower', 'Soft anti-static bristle brush', 'Keycap puller & fine crevice tip', 'Keeps keyboards and ports dust-free'],
    { Tools: 'Air Blower, Brush, Key Puller, Picks', Purpose: 'Keyboards, Ports & Lenses' }
  ],
  [
    'zippered-electronics-travel-organizer-pouch',
    'Zippered Electronics Cable & Accessory Pouch',
    1649,
    ['/images/power-cable.jpg'],
    'Water-repellent padded organizer pouch with elastic loops and mesh pockets for cables, adapters, chargers, and flash drives.',
    ['Double-layer padded compartments', 'Elastic cable loops & SD slots', 'Water-resistant exterior fabric', 'Fits easily in backpacks'],
    { Dimensions: '9.5 x 6.7 x 2.2 in', Material: 'Water-Repellent Oxford Nylon' }
  ]
];

const ADAPTER_CONNECTOR_ITEMS: RawProductSpec[] = [
  [
    'tp-link-ue300-usb-gigabit-ethernet-adapter',
    'TP-Link UE300 USB 3.0 to Gigabit Ethernet Adapter',
    1499,
    ['/images/ethernet-router.jpg'],
    'Compact plug-and-play USB 3.0 to RJ45 Gigabit Ethernet adapter delivering up to 1000 Mbps wired network stability.',
    ['Up to 1000 Mbps Gigabit speed', 'Foldable compact USB 3.0 plug', 'Windows, macOS, Linux & Chrome OS', 'Backward compatible with USB 2.0'],
    { Interface: 'USB 3.0 Type-A to RJ45', Speed: '10 / 100 / 1000 Mbps' },
    true
  ],
  [
    'usb-c-to-3-5mm-audio-jack-adapter',
    'USB-C to 3.5mm Audio Jack Adapter',
    999,
    ['/images/aux-adapter.jpg'],
    'Compact digital-to-analog (DAC) USB-C to 3.5mm female audio adapter for wired headphones, headsets, and AUX cables.',
    ['Converts USB-C to 3.5mm audio', 'Built-in DAC chip for clear sound', 'Supports inline mic & volume buttons', 'Pocket-sized braided dongle'],
    { Input: 'USB Type-C Male', Output: '3.5mm Female Audio' }
  ],
  [
    'lightning-to-3-5mm-headphone-adapter',
    'Lightning to 3.5mm Headphone Jack Adapter',
    1199,
    ['/images/aux-adapter.jpg'],
    'Compact Lightning to 3.5mm auxiliary adapter allowing standard wired headphones and AUX cables to connect to Lightning devices.',
    ['Connects 3.5mm headphones & AUX cords', 'Clear digital audio conversion', 'Compact 3.5-inch flexible cable', 'Plug-and-play operation'],
    { Input: 'Lightning Male', Output: '3.5mm Female Audio' }
  ],
  [
    'usbc-male-to-usba-female-otg-adapter-2pk',
    'USB-C Male to USB-A 3.0 OTG Adapter (2-Pack)',
    899,
    ['/images/usbc-cable.jpg'],
    'Compact aluminum USB-C to USB-A 3.0 adapters enabling flash drives, mice, and keyboards to plug into USB-C laptops and phones.',
    ['5Gbps USB 3.0 SuperSpeed data', 'Supports OTG on phones & tablets', 'Slim side-by-side port clearance', 'Pack of 2 aluminum adapters'],
    { Connectors: 'USB-C Male to USB-A 3.0 Female', Quantity: '2-Pack' }
  ],
  [
    'usba-male-to-usbc-female-adapter-2pk',
    'USB-A Male to USB-C Female Adapter (2-Pack)',
    949,
    ['/images/aux-adapter.jpg'],
    'Plug USB-C cables and accessories into older USB-A laptop ports, desktop hubs, and car chargers.',
    ['Converts legacy USB-A ports to USB-C', 'Supports data sync & charging', 'Durable anodized aluminum shell', '2-pack value set'],
    { Connectors: 'USB-A Male to USB-C Female', Quantity: '2-Pack' }
  ],
  [
    'usbc-to-hdmi-4k-60hz-compact-adapter',
    'USB-C to HDMI 4K 60Hz Compact Video Adapter',
    1699,
    ['/images/usbc-hub.jpg'],
    'Portable USB-C (DisplayPort Alt Mode) to HDMI female dongle supporting 4K @ 60Hz UHD output on monitors and TVs.',
    ['4K @ 60Hz crisp video & audio', 'Aluminum heat-dissipating shell', 'No drivers required', 'Compatible with Mac, Windows & iPad'],
    { Input: 'USB-C Male', Output: 'HDMI 2.0 Female (4K 60Hz)' }
  ],
  [
    'usbc-to-displayport-4k-adapter',
    'USB-C to DisplayPort 4K/8K Display Adapter',
    1899,
    ['/images/usbc-hub.jpg'],
    'Connect any DP Alt Mode USB-C computer to a DisplayPort monitor for ultra-high refresh rates and sharp text.',
    ['Supports 4K @ 120Hz & 8K @ 60Hz', 'Compact travel dongle', 'Braided reinforced tail', 'Plug-and-play setup'],
    { Input: 'USB-C Male', Output: 'DisplayPort Female' }
  ],
  [
    'usbc-to-vga-1080p-projector-adapter',
    'USB-C to VGA 1080p Projector Adapter',
    1549,
    ['/images/aux-adapter.jpg'],
    'Connect modern USB-C laptops to conference room VGA projectors and legacy office monitors up to 1920x1200.',
    ['Supports 1080p Full HD video', 'Screw-lock compatible VGA socket', 'Lightweight travel build', 'Works with classroom & office projectors'],
    { Input: 'USB-C Male', Output: '15-Pin VGA Female' }
  ],
  [
    'hdmi-female-to-female-inline-coupler-2pk',
    'HDMI Female to Female Inline Coupler (2-Pack)',
    849,
    ['/images/hdmi-cable.jpg'],
    'Join two standard HDMI cables together cleanly to extend length without losing 4K UHD signal integrity.',
    ['Supports 4K @ 60Hz pass-through', 'Gold-plated HDMI female ports', 'Compact inline barrel coupler', 'Pack of 2 couplers'],
    { Connectors: 'HDMI Female to HDMI Female', Quantity: '2-Pack' }
  ],
  [
    '90-degree-right-angle-hdmi-adapter-2pk',
    '90-Degree Right-Angle HDMI Adapter (2-Pack)',
    899,
    ['/images/hdmi-cable.jpg'],
    'Includes both 90-degree and 270-degree HDMI elbow adapters to route cables cleanly behind wall-mounted TVs.',
    ['Prevents cable kinking behind TVs', 'Supports 4K HDR & ARC', 'Includes upward & downward elbows', 'Gold-plated contacts'],
    { Type: 'HDMI Male to Female (90°/270°)', Quantity: '2-Pack' }
  ],
  [
    '3-5mm-male-to-6-35mm-female-stereo-adapter',
    '3.5mm Male to 6.35mm (1/4") Female Audio Adapter',
    749,
    ['/images/aux-to-rca.jpg'],
    'Adapt studio 1/4-inch TRS headphones for use with laptops, smartphones, and portable audio players.',
    ['Gold-plated brass construction', 'Knurled 360° grip treads', 'Zero signal conversion loss', 'Fits standard 3.5mm AUX jacks'],
    { Plug: '3.5mm TRS Male', Jack: '6.35mm (1/4") TRS Female' }
  ],
  [
    '6-35mm-male-to-3-5mm-female-adapter-2pk',
    '6.35mm (1/4") Male to 3.5mm Female Adapter (2-Pack)',
    799,
    ['/images/aux-to-rca.jpg'],
    'Connect standard 3.5mm headphones into AV receivers, amplifiers, digital pianos, and audio interfaces.',
    ['Solid copper-alloy housing', 'Supports stereo TRS audio', 'Non-slip knurled collar', '2-pack studio spare'],
    { Plug: '6.35mm TRS Male', Jack: '3.5mm TRS Female (2-Pack)' }
  ],
  [
    '3-5mm-audio-y-splitter-1-male-2-female',
    '3.5mm Audio Y-Splitter (1 Male to 2 Female)',
    799,
    ['/images/audio-cable.jpg'],
    'Share audio from one 3.5mm laptop, tablet, or MP3 output between two pairs of wired headphones or speakers.',
    ['1x 3.5mm TRS male to 2x 3.5mm female', 'Gold-plated stereo connectors', 'Compact flexible Y-cord', 'Ideal for travel & shared listening'],
    { Connectors: '3.5mm Male to Dual 3.5mm Female', Length: '8 inches' }
  ],
  [
    '3-5mm-headset-mic-audio-splitter-cable',
    '3.5mm Headset Mic & Audio Splitter Cable',
    899,
    ['/images/audio-cable.jpg'],
    'Connect a 4-pole TRRS gaming/phone headset to a desktop PC with separate pink microphone and green headphone jacks.',
    ['Color-coded Audio + Mic plugs', '1x 3.5mm TRRS female to 2x TRS male', 'Gold-plated contacts', 'Braided flexible jacket'],
    { Connectors: '3.5mm TRRS Female to 2x TRS Male', Compatibility: 'CTIA Headsets & PCs' }
  ],
  [
    'rca-female-to-female-coupler-set-4pk',
    'RCA Female to Female Audio Coupler Set (4-Pack)',
    749,
    ['/images/aux-to-rca.jpg'],
    'Inline RCA barrel couplers for joining two male RCA audio or video cables together seamlessly.',
    ['Gold-plated contact pins', '4 couplers in pack', 'Works with stereo audio & subwoofer RCA', 'Compact tight-grip fit'],
    { Connectors: 'RCA Female to Female', Quantity: '4-Pack' }
  ],
  [
    'rj45-cat6-gigabit-ethernet-coupler-2pk',
    'RJ45 Cat6 Gigabit Ethernet Inline Coupler (2-Pack)',
    899,
    ['/images/ethernet-router.jpg'],
    'Shielded female-to-female RJ45 keystone coupler for joining two Cat5e/Cat6 Ethernet patch cords up to Gigabit speeds.',
    ['Supports Cat6 / Cat5e up to 1Gbps', 'Nickel-plated phosphor bronze contacts', 'Compact snap-in enclosure', 'Pack of 2'],
    { Standard: 'TIA/EIA Cat6 RJ45', Quantity: '2-Pack' }
  ],
  [
    'usbc-to-gigabit-rj45-ethernet-adapter',
    'USB-C to Gigabit RJ45 Ethernet Adapter',
    1599,
    ['/images/ethernet-router.jpg'],
    'Driver-free USB-C to 1000 Mbps Gigabit Ethernet dongle for modern ultrabooks, tablets, and USB-C workstations.',
    ['10/100/1000 Mbps wired stability', 'LED link & activity indicators', 'Aluminum slim housing', 'Plug-and-play on macOS & Windows'],
    { Interface: 'USB-C Male to RJ45 LAN', Speed: 'Up to 1000 Mbps' }
  ],
  [
    'displayport-to-hdmi-4k-uni-directional-adapter',
    'DisplayPort to HDMI 4K Uni-Directional Adapter',
    1399,
    ['/images/hdmi-cable.jpg'],
    'Connect a desktop GPU or laptop DisplayPort output to an HDMI monitor, TV, or conference projector.',
    ['Supports 4K UHD & 1080p audio/video', 'Gold-plated DisplayPort latch plug', 'Compact 6-inch pigtail', 'Note: DP source to HDMI display only'],
    { Input: 'DisplayPort Male', Output: 'HDMI Female' }
  ],
  [
    'micro-hdmi-to-hdmi-4k-adapter-cable',
    'Micro-HDMI to HDMI 4K Camera Adapter Cable',
    1099,
    ['/images/hdmi-cable.jpg'],
    'Adapt Micro-HDMI (Type D) cameras, action cams, or single-board computers to a standard HDMI display cable.',
    ['Supports 4K @ 60Hz video output', 'Short flexible strain-relief lead', 'Gold-plated Type-D connector', 'Ideal for cameras & SBCs'],
    { Input: 'Micro-HDMI Male', Output: 'Standard HDMI Female' }
  ],
  [
    'usbc-right-angle-100w-elbow-adapter-2pk',
    'USB-C Right-Angle 100W PD Elbow Adapter (2-Pack)',
    1049,
    ['/images/aux-adapter.jpg'],
    '90-degree USB-C male-to-female elbow adapters supporting 100W charging and 10Gbps data for handhelds and laptops.',
    ['100W USB-C PD pass-through', '10Gbps USB 3.2 data & 4K video', 'Reduces cord bend stress', '2-pack aluminum elbows'],
    { Rating: '100W PD / 10Gbps', Quantity: '2-Pack' }
  ]
];

const COMPUTER_ACCESSORY_ITEMS: RawProductSpec[] = [
  [
    'anker-555-8-in-1-usbc-hub',
    'Anker 555 USB-C Hub (8-in-1, 4K HDMI / 100W PD)',
    4999,
    ['/images/usbc-hub.jpg'],
    '8-in-1 USB-C multiport hub featuring 4K @ 60Hz HDMI, 10Gbps USB-A/USB-C ports, Gigabit Ethernet, SD/microSD slots, and PD pass-through.',
    ['4K @ 60Hz HDMI video output', '85W pass-through laptop charging', '2x USB-A + 1x USB-C (10Gbps)', '1Gbps RJ45 + SD/microSD reader'],
    { Ports: '8-in-1 Multiport', Host: 'USB-C' },
    true
  ],
  [
    'logitech-compact-wireless-optical-mouse',
    'Logitech Compact Wireless Optical Mouse',
    1999,
    ['/images/wireless-mouse.jpg'],
    'Reliable compact wireless optical mouse with 1000 DPI smooth cursor tracking and plug-and-forget nano USB receiver.',
    ['2.4GHz reliable wireless connection', '1000 DPI smooth optical tracking', 'Compact travel-friendly grip', 'Plug-and-play nano receiver'],
    { Connectivity: '2.4GHz Wireless USB', Sensor: 'Optical (1000 DPI)' }
  ],
  [
    'anker-4-port-ultra-slim-usb-3-data-hub',
    'Anker 4-Port Ultra-Slim USB 3.0 Data Hub',
    1599,
    ['/images/usbc-hub.jpg'],
    'Expand one USB-A port into four 5Gbps SuperSpeed USB 3.0 ports in a featherlight half-inch slim enclosure.',
    ['4x USB 3.0 SuperSpeed (5Gbps)', 'Ultra-slim travel profile', 'Reinforced built-in 2 ft cable', 'Plug-and-play without drivers'],
    { Ports: '4x USB 3.0 Type-A', Bandwidth: 'Up to 5 Gbps' }
  ],
  [
    '7-port-powered-usb-3-hub-switches',
    '7-Port Powered USB 3.0 Hub with Switches',
    2999,
    ['/images/usbc-hub.jpg'],
    'Externally powered 7-port USB 3.0 desktop hub with individual per-port power buttons and LED status indicators.',
    ['7x USB 3.0 5Gbps ports', 'Individual on/off port switches', 'Included 12V AC power adapter', 'Ideal for external drives & hubs'],
    { Ports: '7x USB 3.0 + AC Adapter', Control: 'Individual Port Switches' }
  ],
  [
    'usbc-usba-dual-sd-microsd-card-reader',
    'USB-C & USB-A Dual SD / microSD 3.0 Card Reader',
    1399,
    ['/images/usbc-hub.jpg'],
    'Simultaneous SD and microSD card reader equipped with both USB-C and USB-A plugs for laptops, tablets, and desktops.',
    ['Reads SD & microSD simultaneously', 'Dual USB-C + USB-A connectors', 'UHS-I speeds up to 104 MB/s', 'Aluminum protective end caps'],
    { Slots: 'SD + microSD', Host: 'USB-C & USB-A' }
  ],
  [
    'compact-mechanical-keyboard-75-percent',
    'Compact 75% Mechanical Keyboard (Wired / Wireless)',
    5999,
    ['/images/keyboard.jpg'],
    'Tactile 75% compact mechanical keyboard with hot-swappable switches, PBT keycaps, and USB-C + Bluetooth connectivity.',
    ['Compact 84-key 75% desk layout', 'Hot-swappable mechanical switches', 'Detachable USB-C + Bluetooth', 'Windows & macOS keycap layout'],
    { Layout: '75% (84 Keys)', Connectivity: 'USB-C Wired + Bluetooth' }
  ],
  [
    'low-profile-wireless-keyboard-mouse-combo',
    'Low-Profile Wireless Keyboard & Mouse Combo',
    3499,
    ['/images/keyboard.jpg', '/images/wireless-mouse.jpg'],
    'Full-size whisper-quiet scissor-switch wireless keyboard paired with a contoured wireless mouse on one shared USB receiver.',
    ['Single 2.4GHz USB receiver for both', 'Quiet low-profile scissor keys', 'Full numeric keypad + media keys', 'Spill-resistant desktop design'],
    { Included: 'Keyboard + Mouse + Receiver', Range: 'Up to 33 ft' }
  ],
  [
    'wired-usb-optical-wheel-mouse',
    'Wired USB Optical Wheel Mouse',
    1299,
    ['/images/wireless-mouse.jpg'],
    'Dependable plug-and-play wired USB-A optical mouse requiring zero batteries — ready for office, classroom, or IT kits.',
    ['Zero batteries needed (USB wired)', 'Ambidextrous comfortable shape', 'Smooth optical tracking (1000 DPI)', '5 ft flexible USB cord'],
    { Interface: 'USB-A Wired', Sensor: 'Optical (1000 DPI)' }
  ],
  [
    '1080p-full-hd-usb-webcam-privacy-shutter',
    '1080p Full HD USB Webcam with Privacy Shutter',
    3299,
    ['/images/webcam.jpg'],
    'Full HD 1080p 30fps USB webcam with dual built-in noise-reducing mics, universal monitor clip, and physical lens cover.',
    ['1080p Full HD glass lens', 'Slide-over physical privacy shutter', 'Dual integrated stereo mics', 'Plug-and-play UVC (Zoom/Teams/Meet)'],
    { Resolution: '1920x1080 @ 30fps', Mount: 'Monitor Clip + Tripod Thread' }
  ],
  [
    'ergonomic-aluminum-ventilated-laptop-stand',
    'Ergonomic Aluminum Ventilated Laptop Stand',
    2799,
    ['/images/laptop-stand.jpg'],
    'Rigid anodized aluminum laptop riser that elevates screens by 6 inches to improve posture and airflow.',
    ['Fits laptops 10" to 17"', 'Open frame boosts bottom airflow', 'Silicone non-slip protective pads', 'Cable routing cutout in rear'],
    { Material: 'Anodized Aluminum Alloy', Compatibility: '10"–17" Laptops' }
  ],
  [
    'foldable-portable-alloy-laptop-riser',
    'Foldable Portable Alloy Laptop Riser (6-Level)',
    2199,
    ['/images/laptop-stand.jpg'],
    'Pocket-folding 6-angle adjustable laptop stand with velvet carry sleeve for remote work and travel.',
    ['6 ergonomic tilt height levels', 'Folds flat to 0.7" thickness', 'Anti-slip silicone contact strips', 'Includes soft travel pouch'],
    { Angles: '6 Adjustable Heights', Weight: '0.55 lbs' }
  ],
  [
    'extended-stitched-edge-desk-mat-mouse-pad',
    'Extended Stitched-Edge Desk Mat & Mouse Pad',
    1699,
    ['/images/wireless-mouse.jpg'],
    '31.5" x 15.7" smooth micro-weave desk pad accommodating both keyboard and mouse with anti-fray stitched borders.',
    ['Large 31.5" x 15.7" surface', 'Smooth tracking micro-weave cloth', 'Anti-fray stitched perimeter', 'Non-slip natural rubber base'],
    { Dimensions: '31.5 x 15.7 inches', Thickness: '3 mm' }
  ],
  [
    'memory-foam-keyboard-wrist-rest-set',
    'Memory Foam Keyboard & Mouse Wrist Rest Set',
    1899,
    ['/images/keyboard.jpg'],
    'Contoured slow-rebound memory foam wrist supports designed to reduce wrist strain during long typing sessions.',
    ['Keyboard rest + matching mouse rest', 'Breathable Lycra cloth surface', 'Non-skid rubberized underside', 'Fits standard & compact keyboards'],
    { Core: 'Memory Foam', Included: 'Keyboard Rest + Mouse Pad' }
  ],
  [
    '2-5-inch-sata-to-usb-3-ssd-enclosure',
    '2.5" SATA to USB 3.0 Tool-Free Drive Enclosure',
    1499,
    ['/images/aux-adapter.jpg'],
    'Convert any 2.5-inch SATA SSD or HDD into a portable 5Gbps UASP external drive in seconds without screws.',
    ['Tool-free slide-open chassis', 'USB 3.0 with UASP acceleration', 'Supports 7mm & 9.5mm 2.5" drives', 'Includes USB 3.0 cable'],
    { DriveSupport: '2.5" SATA I/II/III', Interface: 'USB 3.0 (UASP)' }
  ],
  [
    'nvme-m2-ssd-to-usbc-10gbps-enclosure',
    'NVMe M.2 SSD to USB-C 10Gbps Aluminum Enclosure',
    2499,
    ['/images/aux-adapter.jpg'],
    'CNC aluminum M.2 NVMe enclosure supporting USB 3.2 Gen 2 (10Gbps) transfers and thermal pad heat dissipation.',
    ['10Gbps USB 3.2 Gen 2 speed', 'Fits 2230 / 2242 / 2260 / 2280 SSDs', 'Includes thermal pad & USB-C cable', 'Finned aluminum heat sink shell'],
    { Protocol: 'NVMe PCIe M-Key', Speed: 'Up to 10 Gbps' }
  ],
  [
    'usbc-5-in-1-slim-travel-hub',
    'USB-C 5-in-1 Slim Travel Hub (HDMI + 3x USB + PD)',
    2999,
    ['/images/usbc-hub.jpg'],
    'Pocket-sized USB-C adapter hub with 4K HDMI, three USB 3.0 ports, and 100W PD pass-through charging.',
    ['4K @ 30Hz/60Hz HDMI output', '3x USB 3.0 5Gbps ports', '100W PD charging pass-through', 'Slim brushed metal body'],
    { Ports: '5-in-1 (HDMI, 3x USB-A, PD)', Host: 'USB-C' }
  ],
  [
    'usb-desktop-condenser-microphone-mute',
    'USB Desktop Condenser Microphone with Mute',
    3699,
    ['/images/headphones-cable.jpg'],
    'Cardioid plug-and-play USB desk microphone with tap-to-mute LED button, gain dial, and adjustable tripod stand.',
    ['Cardioid pattern focuses on voice', 'Top tap-to-mute with LED indicator', 'Hardware gain knob & 3.5mm monitor', 'Works on Windows & macOS'],
    { Pickup: 'Cardioid Condenser', Connection: 'USB-C to USB-A/C' }
  ],
  [
    'padded-water-resistant-laptop-sleeve-15-6',
    'Padded Water-Resistant Laptop Sleeve (14"–15.6")',
    1999,
    ['/images/laptop-stand.jpg'],
    'Shock-absorbing plush-lined laptop sleeve with front accessory zipper pocket for chargers, mice, and cables.',
    ['Fits most 14" to 15.6" notebooks', '360-degree protective corner padding', 'Front pocket for cables & mouse', 'Water-resistant outer shell'],
    { Compatibility: '14"–15.6" Laptops', Closure: 'Dual Smooth Zippers' }
  ],
  [
    'dual-display-usbc-docking-station-100w',
    'Dual-Display USB-C Docking Station (100W PD)',
    7999,
    ['/images/usbc-hub.jpg'],
    'Full desk docking station supporting dual external monitors, Gigabit Ethernet, audio combo jack, and 100W host charging.',
    ['Dual 4K HDMI + DisplayPort outputs', 'Gigabit LAN + 5x USB ports', '100W Power Delivery host pass-through', 'Vertical or horizontal desk placement'],
    { Displays: 'Dual External Monitor Support', Power: '100W PD Pass-Through' }
  ],
  [
    'under-desk-steel-cable-tray-organizer',
    'Clamp-On Under-Desk Cable Management Tray',
    2299,
    ['/images/power-cable.jpg'],
    'Powder-coated steel under-desk basket that mounts without drilling to conceal power strips and laptop bricks.',
    ['No-drill padded desk clamp', 'Holds power strips & bulky adapters', 'Open mesh vents heat safely', 'Supports up to 15 lbs'],
    { Material: 'Powder-Coated Steel', Mount: 'Clamp-On (No Drilling)' }
  ]
];

const MOBILE_ACCESSORY_ITEMS: RawProductSpec[] = [
  [
    'anker-powerline-iii-usbc-to-usbc-cable',
    'Anker PowerLine III USB-C to USB-C Cable (6 ft)',
    1599,
    ['/images/usbc-cable.jpg', '/images/power-cable.jpg'],
    'Durable 100W Power Delivery USB-C to USB-C fast charging and data sync cable engineered for laptops, tablets, and phones.',
    ['Supports up to 100W USB-C PD', '480 Mbps data transfer', '6 ft flexible reach', 'Tested for high-bend durability'],
    { Connectors: 'USB-C to USB-C', Power: 'Up to 100W (6 ft)' },
    true
  ],
  [
    'anker-10000mah-slim-portable-power-bank',
    'Anker 10,000mAh Slim Portable Power Bank',
    2599,
    ['/images/power-bank.jpg'],
    'Pocket-sized 10,000mAh portable battery pack with USB-C and USB-A outputs for reliable all-day smartphone top-ups.',
    ['10,000mAh airline-safe capacity', 'USB-C + USB-A dual outputs', 'Trickle-charging mode for earbuds', 'Slim matte finish'],
    { Capacity: '10,000 mAh', Outputs: 'USB-C + USB-A' }
  ],
  [
    '20000mah-65w-usbc-pd-power-bank',
    '20,000mAh 65W USB-C PD Laptop & Phone Power Bank',
    4999,
    ['/images/power-bank-2.jpg'],
    'High-capacity 20,000mAh 65W portable charger with digital percentage display capable of charging USB-C laptops and phones.',
    ['65W USB-C PD fast output', '20,000mAh high capacity', 'LED digital battery percentage', 'Simultaneous 3-device charging'],
    { Capacity: '20,000 mAh', 'Max Output': '65W PD' }
  ],
  [
    '15w-magnetic-wireless-charging-pad',
    '15W Magnetic Wireless Charging Pad',
    2299,
    ['/images/wireless-charger.jpg'],
    'Snap-on magnetic 15W Qi wireless charging puck with integrated 5 ft USB-C cord for effortless nightstand charging.',
    ['Precision magnetic coil alignment', 'Up to 15W fast wireless output', '5 ft integrated USB-C cable', 'Foreign-object thermal detection'],
    { Output: 'Up to 15W Qi Magnetic', Cable: '5 ft Integrated USB-C' }
  ],
  [
    '3-in-1-foldable-wireless-charging-stand',
    '3-in-1 Foldable Wireless Charging Stand',
    3999,
    ['/images/wireless-charger.jpg'],
    'Travel-folding wireless charging station powering a smartphone, smartwatch, and wireless earbuds from one USB-C cable.',
    ['Charges phone, watch & earbuds', 'Folds flat for travel luggage', 'Landscape StandBy viewing angle', 'Case-friendly induction coils'],
    { Pads: '3 Devices Simultaneously', Input: 'USB-C PD' }
  ],
  [
    'adjustable-aluminum-phone-tablet-stand',
    'Adjustable Aluminum Desktop Phone & Tablet Stand',
    1499,
    ['/images/phone-stand.jpg'],
    'Weighted folding aluminum desk cradle with charging-cable cutout for video calls and hands-free viewing.',
    ['Fits 4"–11" phones & tablets', 'Dual-hinge angle & height adjustment', 'Bottom cutout allows charging', 'Weighted anti-tip base'],
    { Material: 'Aluminum Alloy + Silicone', Compatibility: '4"–11" Devices' }
  ],
  [
    '45w-dual-port-usbc-car-charger',
    '45W Dual-Port USB-C Fast Car Charger',
    1899,
    ['/images/usb-charger.jpg'],
    'Flush-fit 12V/24V vehicle charger with 30W USB-C PD and USB-A fast charge ports for dual-device road trips.',
    ['USB-C PD + USB-A dual ports', 'Fits 12V & 24V car sockets', 'Soft blue ring port locator', 'Surge & heat protection'],
    { Output: '45W Combined (USB-C + USB-A)', Input: 'DC 12V–24V' }
  ],
  [
    'magnetic-car-phone-mount-vent-dash',
    'Magnetic Car Phone Mount (Vent & Dashboard)',
    1799,
    ['/images/phone-stand.jpg'],
    'Strong N52 neodymium magnetic car mount with both twist-lock air vent hook and 3M dashboard base included.',
    ['360-degree ball-joint rotation', 'Includes vent clip & dash base', 'One-hand snap-on mounting', 'Includes metal alignment rings'],
    { Mounting: 'Air Vent or Dashboard', Magnet: 'N52 Array' }
  ],
  [
    'braided-usba-to-usbc-cable-6ft-2pk',
    'Braided USB-A to USB-C Fast Charge Cable (6 ft, 2-Pack)',
    1299,
    ['/images/usbc-cable.jpg'],
    'Two 6-foot nylon-braided USB-A to USB-C charging and data cables for car ports, wall bricks, and power banks.',
    ['2-pack 6-foot braided cables', 'Supports Quick Charge & 3A charging', '56k-ohm pull-up resistor safety', '480 Mbps data sync'],
    { Connectors: 'USB-A to USB-C', Pack: '2 Cables (6 ft each)' }
  ],
  [
    'braided-usbc-to-lightning-cable-6ft',
    'Braided USB-C to Lightning Fast Charge Cable (6 ft)',
    1499,
    ['/images/power-cable.jpg'],
    '6-foot braided USB-C to Lightning cable supporting USB Power Delivery fast charging for compatible mobile devices.',
    ['Supports USB-C PD fast charging', 'Double-braided nylon jacket', 'Reinforced aluminum collars', 'Data sync & charge ready'],
    { Connectors: 'USB-C to Lightning', Length: '6 ft (1.8 m)' }
  ],
  [
    '10ft-extra-long-braided-usbc-cable',
    '10ft Extra-Long Braided USB-C Charging Cable',
    1399,
    ['/images/usbc-cable.jpg'],
    'Extra-long 10-foot braided USB-C to USB-C cable reaching comfortably across sofas, beds, and hotel rooms.',
    ['Extra-long 10 ft reach', 'Supports up to 60W/100W PD', 'Heavy-duty strain relief boots', 'Includes Velcro travel strap'],
    { Connectors: 'USB-C to USB-C', Length: '10 ft (3.0 m)' }
  ],
  [
    '30w-ultra-compact-usbc-mini-wall-charger',
    '30W Ultra-Compact USB-C Mini Wall Charger',
    1799,
    ['/images/usb-charger.jpg'],
    'Thumb-sized 30W USB-C Power Delivery brick engineered to fast-charge phones, tablets, and wireless earbuds.',
    ['30W USB-C PD / PPS fast charge', 'Pocket-compact cube footprint', 'Multi-protect safety chipset', '100–240V worldwide voltage'],
    { Output: '30W USB-C PD / PPS', Input: '100–240V AC' }
  ],
  [
    'true-wireless-bluetooth-5-3-earbuds',
    'True Wireless Bluetooth 5.3 Earbuds with Case',
    2999,
    ['/images/wireless-earbuds.jpg'],
    'Compact in-ear Bluetooth 5.3 wireless earbuds with USB-C pocket charging case, touch controls, and clear call mics.',
    ['Bluetooth 5.3 instant auto-pairing', 'Up to 24h total with charging case', 'IPX4 splash-resistant design', 'USB-C fast recharge case'],
    { Wireless: 'Bluetooth 5.3', CaseCharge: 'USB-C' }
  ],
  [
    'magnetic-ring-kickstand-grip-attachment',
    'Magnetic Ring Kickstand & Phone Grip',
    1349,
    ['/images/phone-stand.jpg'],
    'Detachable 360-degree rotating magnetic finger ring and horizontal/vertical tabletop kickstand.',
    ['Strong magnetic snap attachment', 'Dual-axis fold-out kickstand', 'Slides off cleanly for wireless charging', 'Ultra-slim stainless hinge'],
    { Attachment: 'Magnetic Ring Mount', Rotation: '360 Degrees' }
  ],
  [
    'tempered-glass-screen-protector-3pk',
    'Tempered Glass Screen Protector 3-Pack with Frame',
    1099,
    ['/images/phone-stand.jpg'],
    '9H hardness oleophobic tempered glass protectors with bubble-free alignment guide tray.',
    ['9H scratch-resistant glass', 'Snap-on alignment frame included', 'Anti-fingerprint oleophobic coat', '3 protectors per pack'],
    { Hardness: '9H Tempered Glass', Quantity: '3-Pack + Frame' }
  ],
  [
    'waterproof-ipx8-phone-dry-pouch-2pk',
    'Waterproof IPX8 Universal Phone Dry Pouch (2-Pack)',
    1199,
    ['/images/phone-stand.jpg'],
    'Clear touchscreen-friendly waterproof phone pouches with dual swivel locks and neck lanyards for beach and rain.',
    ['Touch-sensitive clear PVC window', 'Dual snap-lock waterproof seal', 'Fits phones up to 7 inches', 'Includes 2 pouches + lanyards'],
    { Rating: 'IPX8 Waterproof', Pack: '2-Pack' }
  ],
  [
    'bluetooth-camera-shutter-remote-control',
    'Bluetooth Smartphone Camera Shutter Remote',
    999,
    ['/images/wireless-earbuds.jpg'],
    'Pocket Bluetooth remote trigger for hands-free group photos, tripod shots, and video recording up to 30 feet away.',
    ['Works with iOS & Android cameras', '30 ft Bluetooth wireless range', 'Includes wrist strap & battery', 'Zero app required'],
    { Range: 'Up to 30 ft', Compatibility: 'iOS & Android' }
  ],
  [
    'usbc-microsd-card-reader-smartphones',
    'USB-C microSD Card Reader for Phones & Tablets',
    1249,
    ['/images/usbc-hub.jpg'],
    'Plug-and-play USB-C microSD reader for offloading camera footage directly onto USB-C smartphones and tablets.',
    ['Works on USB-C OTG phones & laptops', 'No app needed (Files app ready)', 'Compact keychain cap design', 'Supports microSDHC/microSDXC'],
    { Interface: 'USB-C Male', Slot: 'microSD / TF' }
  ],
  [
    'retractable-3-in-1-travel-charging-cable',
    'Retractable 3-in-1 Travel Charging Cable',
    1199,
    ['/images/power-cable.jpg'],
    'Compact 4-foot retractable wheel cord combining USB-C, Lightning, and Micro-USB tips on a single USB-A input.',
    ['3-in-1 tips (USB-C, Lightning, Micro)', '5-stop ratcheting retract wheel', '4 ft max extension', 'Eliminates tangled bag cables'],
    { Tips: 'USB-C / Lightning / Micro-USB', Length: 'Up to 4 ft' }
  ],
  [
    '20w-compact-dual-port-travel-charger',
    '20W Compact Dual-Port Travel Charger',
    1599,
    ['/images/usb-charger.jpg'],
    'Everyday 20W wall adapter featuring both a USB-C PD port and a USB-A port in one compact cube.',
    ['20W USB-C PD + USB-A ports', 'Compact travel-ready size', 'Built-in thermal & surge guard', '100–240V universal input'],
    { Output: '20W Max', Ports: '1x USB-C + 1x USB-A' }
  ]
];

const HOME_ELECTRONICS_ITEMS: RawProductSpec[] = [
  [
    'wired-over-ear-stereo-headphones-3-5mm',
    'Wired Over-Ear Stereo Headphones (3.5mm)',
    2999,
    ['/images/headphones-cable.jpg'],
    'Lightweight over-ear wired stereo headphones with cushioned earpads and standard 3.5mm audio cable for home and desk listening.',
    ['Universal 3.5mm stereo plug', 'Cushioned over-ear pads', 'Zero-latency wired analog sound', 'Adjustable padded headband'],
    { Connector: '3.5mm Stereo Jack', Design: 'Over-Ear Closed-Back' }
  ],
  [
    'portable-bluetooth-5-3-wireless-speaker',
    'Portable Bluetooth 5.3 Wireless Speaker (IPX6)',
    3499,
    ['/images/bluetooth-speaker.jpg'],
    'Compact acoustic Bluetooth 5.3 speaker with passive bass radiator, USB-C charging, and AUX-in port for home and patio.',
    ['Bluetooth 5.3 + 3.5mm AUX input', 'Up to 12 hours playtime', 'IPX6 splash-resistant fabric', 'USB-C recharge port'],
    { Connectivity: 'Bluetooth 5.3 + 3.5mm AUX', Charge: 'USB-C' },
    true
  ],
  [
    'wired-over-ear-gaming-headset-boom-mic',
    'Wired Gaming & Voice Headset with Boom Mic',
    3999,
    ['/images/headphones-cable.jpg'],
    'Comfortable over-ear headset with flip-to-mute boom microphone, inline volume wheel, and 3.5mm + USB compatibility.',
    ['Noise-reducing boom microphone', 'Inline mute & volume controller', 'Breathable memory-foam earcups', '3.5mm plug + PC splitter included'],
    { Connector: '3.5mm TRRS (+ PC Splitter)', Microphone: 'Flexible Boom Mic' }
  ],
  [
    'led-clip-on-monitor-light-bar',
    'LED Clip-On Monitor Light Bar (Touch Dimming)',
    3299,
    ['/images/laptop-stand.jpg'],
    'Asymmetric optical USB-powered monitor lamp that illuminates your desk keyboard without casting glare on the screen.',
    ['Zero screen glare asymmetric optics', 'Stepless brightness & color temp', 'Weighted clip fits most monitors', 'Powered by standard USB port'],
    { Power: '5V USB', ColorTemp: '3000K–6000K Adjustable' }
  ],
  [
    'smart-wifi-plug-mini-2pk',
    'Smart Wi-Fi Plug Mini (2.4GHz, 2-Pack)',
    2199,
    ['/images/power-cable.jpg'],
    'Compact 2.4GHz Wi-Fi smart outlets for scheduling lamps, fans, and coffee makers via smartphone app or voice assistants.',
    ['Schedule & countdown timer control', 'Fits without blocking second outlet', 'Works on 2.4GHz home Wi-Fi', '2-pack smart plugs'],
    { Wireless: '2.4GHz Wi-Fi', Pack: '2 Smart Plugs' }
  ],
  [
    'smart-wifi-surge-power-strip-4-outlets',
    'Smart Wi-Fi Surge Power Strip (4 Outlets + 4 USB)',
    3599,
    ['/images/power-cable.jpg'],
    'App-controllable Wi-Fi power strip featuring 4 individually switchable AC outlets and 4 shared USB charging ports.',
    ['4 independent smart AC outlets', '4 built-in USB-A charging ports', 'Surge protection & overload switch', '5 ft heavy-duty power cord'],
    { Outlets: '4 Smart AC + 4 USB-A', Connectivity: '2.4GHz Wi-Fi' }
  ],
  [
    'digital-indoor-hygrometer-thermometer',
    'Digital Indoor Hygrometer & Thermometer',
    1399,
    ['/images/webcam.jpg'],
    'High-contrast LCD room temperature and humidity monitor with magnetic back, kickstand, and comfort-level indicator.',
    ['Reads °F / °C and % humidity', 'Dry / Comfort / Wet indicator', 'Magnetic back + tabletop stand', 'Battery included'],
    { Metrics: 'Temperature & Humidity', Mount: 'Stand, Magnet & Wall Slot' }
  ],
  [
    'usb-powered-compact-desk-fan',
    'USB-Powered Quiet Desk Air Circulator Fan',
    1999,
    ['/images/bluetooth-speaker.jpg'],
    'Whisper-quiet 3-speed brushless USB desk fan with 360-degree vertical tilt for bedrooms, offices, and study desks.',
    ['3 quiet airflow speed settings', '360-degree tilt adjustment', 'Powered by USB-A / power bank', 'Removable easy-clean front grille'],
    { Power: '5V USB Cord Included', Speeds: '3 Speeds' }
  ],
  [
    'minimalist-digital-led-alarm-clock-usb',
    'Digital LED Alarm Clock with USB Charging Port',
    2299,
    ['/images/wireless-charger.jpg'],
    'Clean bedside digital LED clock featuring 3 dimmer levels, snooze button, and a built-in rear USB phone charging port.',
    ['Clear dimmable LED digits', 'Built-in rear USB-A charger port', '12/24-hour display + dual alarms', 'AC powered with backup battery'],
    { Features: 'Dual Alarm + USB Charger Port', Display: '3-Level Dimmable LED' }
  ],
  [
    'bluetooth-5-3-audio-receiver-transmitter',
    'Bluetooth 5.3 Audio Receiver & Transmitter (3.5mm/RCA)',
    2499,
    ['/images/aux-to-rca.jpg'],
    '2-in-1 Bluetooth adapter that adds wireless audio streaming to wired stereos (RX) or pairs wireless headphones to TVs (TX).',
    ['Switchable TX & RX modes', '3.5mm AUX & RCA cable compatible', 'Bluetooth 5.3 low-latency audio', 'USB-C rechargeable battery'],
    { Modes: 'Transmitter (TX) & Receiver (RX)', Ports: '3.5mm AUX / RCA' }
  ],
  [
    'compact-2-0-usb-powered-desktop-speakers',
    'Compact 2.0 USB Desktop Stereo Speakers',
    2499,
    ['/images/bluetooth-speaker.jpg'],
    'Space-saving stereo desk speakers powered by a single USB port with 3.5mm AUX input and inline volume dial.',
    ['USB powered + 3.5mm audio input', 'Easy inline rotary volume knob', 'Compact footprint under monitors', 'Clear balanced stereo sound'],
    { Channels: '2.0 Stereo', Connection: 'USB Power + 3.5mm AUX' }
  ],
  [
    'ir-universal-smart-tv-replacement-remote',
    'Universal IR TV Replacement Remote Control',
    1499,
    ['/images/audio-cable.jpg'],
    'Ergonomic infrared replacement remote compatible with major HDTV brands and soundbar volume controls.',
    ['Pre-programmed & code-search modes', 'Dedicated streaming & menu keys', 'High-contrast tactile buttons', 'Uses 2x AAA batteries'],
    { Signal: 'Infrared (IR)', Compatibility: 'Major TV Brands' }
  ],
  [
    'motion-sensor-rechargeable-led-cabinet-light-2pk',
    'Motion-Sensor USB-C LED Cabinet Light (2-Pack)',
    1999,
    ['/images/laptop-stand.jpg'],
    'Magnetic strip LED lights with PIR motion detection for closets, kitchen cabinets, pantries, and hallways.',
    ['Automatic PIR motion sensor', 'USB-C rechargeable battery', 'Magnetic peel-and-stick mount', 'Warm/neutral glare-free light'],
    { Pack: '2 Light Bars', Recharge: 'USB-C' }
  ],
  [
    'hdmi-3-port-4k-switcher-box-remote',
    'HDMI 3-Port 4K 60Hz Switcher Box with Remote',
    1899,
    ['/images/hdmi-cable.jpg'],
    'Connect up to 3 HDMI sources (consoles, streaming sticks, laptops) to a single TV HDMI port with IR remote switching.',
    ['3 HDMI inputs to 1 HDMI output', 'Supports 4K @ 60Hz & HDR', 'Auto-switch + included IR remote', 'LED active port indicators'],
    { Ports: '3x HDMI In, 1x HDMI Out', Resolution: 'Up to 4K @ 60Hz' }
  ],
  [
    'hdmi-1-to-2-powered-splitter-4k',
    'HDMI 1-to-2 Powered Splitter (4K UHD)',
    1999,
    ['/images/hdmi-cable.jpg'],
    'Duplicate one HDMI source simultaneously onto two TVs or monitors in living rooms, presentations, and displays.',
    ['1 HDMI input to 2 mirrored outputs', 'Supports 4K UHD & Full HD 1080p', 'USB power cord included for stability', 'Metal heat-dissipating case'],
    { Ports: '1x HDMI In, 2x HDMI Out', Mode: 'Mirrored Display' }
  ],
  [
    'compact-indoor-amplified-hdtv-antenna',
    'Compact Indoor Amplified HDTV Antenna (Coaxial)',
    2199,
    ['/images/ethernet-router.jpg'],
    'Ultra-thin indoor digital TV antenna with 10 ft coaxial cable and USB signal amplifier for over-the-air local channels.',
    ['Receives free local ATSC HD channels', '10 ft coaxial cable + USB booster', 'Flat window/wall mounting stickers', '4K/1080p broadcast ready'],
    { Connector: 'F-Type Coaxial + USB Amp', Cable: '10 ft Coax' }
  ],
  [
    'rechargeable-dimmable-led-desk-task-lamp',
    'Rechargeable Dimmable LED Desk Lamp (USB-C)',
    2899,
    ['/images/laptop-stand.jpg'],
    'Minimalist folding LED desk lamp with 3 color temperatures, touch dimmer, and USB-C rechargeable base.',
    ['Eye-friendly flicker-free LED', '3 color modes + touch dimmer', 'Folds flat when not in use', 'USB-C cord included'],
    { Power: 'USB-C Rechargeable', Modes: 'Warm / Neutral / Cool' }
  ],
  [
    'digital-optical-to-analog-rca-audio-converter',
    'Digital Optical to Analog RCA Audio Converter (DAC)',
    1699,
    ['/images/aux-to-rca.jpg'],
    'Converts digital Optical Toslink or Coaxial PCM audio from modern TVs into analog L/R RCA and 3.5mm stereo output.',
    ['Optical & Coax in to RCA & 3.5mm out', 'Includes optical & USB power cables', 'Supports 32–192kHz PCM stereo', 'Compact aluminum DAC box'],
    { Inputs: 'Optical Toslink / Coaxial', Outputs: 'L/R RCA + 3.5mm' }
  ],
  [
    'ac1200-dual-band-wifi-range-extender',
    'AC1200 Dual-Band Wi-Fi Range Extender with Ethernet',
    2999,
    ['/images/ethernet-router.jpg'],
    'Wall-plug dual-band (2.4GHz + 5GHz) Wi-Fi repeater with an Ethernet port to eliminate dead zones in bedrooms and home offices.',
    ['Dual-band 2.4GHz + 5GHz up to 1200Mbps', 'Bottom RJ45 Ethernet port', 'WPS one-button setup & signal LED', 'Compact wall-plug design'],
    { Bands: 'AC1200 Dual-Band', Port: '1x RJ45 Fast Ethernet' }
  ],
  [
    'universal-tabletop-tv-stand-mount-vesa',
    'Universal Tabletop TV Stand Mount (27"–55" VESA)',
    2699,
    ['/images/laptop-stand.jpg'],
    'Heavy-duty tempered glass and steel tabletop TV pedestal supporting VESA patterns from 100x100 up to 400x400mm.',
    ['Fits 27" to 55" flat-screen TVs', 'Height-adjustable steel spine', 'Tempered glass base + cable clips', 'Hardware screw pack included'],
    { Compatibility: '27"–55" (VESA 100–400)', Base: 'Tempered Glass' }
  ]
];

export const FALLBACK_PRODUCTS: PublicProduct[] = [
  ...buildCategoryProducts(0, FALLBACK_CATEGORIES[0], AUDIO_VIDEO_ITEMS),
  ...buildCategoryProducts(1, FALLBACK_CATEGORIES[1], ELECTRONIC_ACCESSORY_ITEMS),
  ...buildCategoryProducts(2, FALLBACK_CATEGORIES[2], ADAPTER_CONNECTOR_ITEMS),
  ...buildCategoryProducts(3, FALLBACK_CATEGORIES[3], COMPUTER_ACCESSORY_ITEMS),
  ...buildCategoryProducts(4, FALLBACK_CATEGORIES[4], MOBILE_ACCESSORY_ITEMS),
  ...buildCategoryProducts(5, FALLBACK_CATEGORIES[5], HOME_ELECTRONICS_ITEMS)
];
