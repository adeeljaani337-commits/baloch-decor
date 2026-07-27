import { Product } from '../types';

const luxurySeatCoverImg = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000';
const ambientLightingImg = 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Baloch Custom Napa Diamond Leather Seat Covers',
    shortDescription: 'Bespoke hand-stitched Napa leather seat covers with double diamond quilting and ergonomic lumbar support.',
    fullDetails: 'Engineered specifically for luxury automobile interiors. Crafted from premium 1.2mm wear-resistant Napa microfiber leather. Features high-density memory foam padding, breathable perforated center panels, airbag safe side seams, and complete full coverage for front and rear seats.',
    price: 18500,
    category: 'seat-covers',
    images: [
      luxurySeatCoverImg,
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    discountPercent: 10,
    specifications: {
      'Material': '100% Genuine Microfiber Napa Leather',
      'Stitching': 'Custom Double Quilted Diamond Threading',
      'Compatibility': 'Civic, Fortuner, Corolla, Sportage, Tucson, Revo, Mark X & Universal',
      'Warranty': '2 Years Leather & Stitching Guarantee',
      'Installation': 'Free In-Store Fitting or DIY Elastic Hook Kit'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-002',
    name: '360° App-Controlled RGB Optical Ambient Light Kit',
    shortDescription: 'Fiber optic interior ambient light kit with 64-color smartphone Bluetooth app control and music sync.',
    fullDetails: 'Elevate your night drives with Baloch Decor ambient optical illumination. Includes 6 light source modules, 8 meters of ultra-thin flexible optical fiber light strip, footwell illumination, dash strip, door panel strips, and sound activation mode.',
    price: 7800,
    category: 'ambient-lights',
    images: [
      ambientLightingImg,
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    discountPercent: 15,
    specifications: {
      'Voltage': 'DC 12V Fuse Protected',
      'Control Method': 'iOS / Android App & Wireless RF Remote',
      'Colors': '64 Million Spectrum RGB + Dynamic Pulsing',
      'Waterproof': 'IP67 Sealed Optical Fibers'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-003',
    name: 'Baloch Decor 7D Diamond Custom Waterproof Floor Mats',
    shortDescription: 'Deep dish 7D floor mats with detachable anti-slip grass mats and gold/silver stitching.',
    fullDetails: 'Complete interior floor protection tailored to your car model floor pan. 7-layer technology includes PU leather upper, EVA foam core, non-slip bottom coating, and removable top wire grass mat for dirt collection.',
    price: 12500,
    category: '3d-floor-mats',
    images: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    specifications: {
      'Type': 'Full Coverage 7D Deep Dish',
      'Layers': '7 Protective Heavy Duty Layers',
      'Cleaning': '100% Washable & Quick Dry'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-004',
    name: '10.1" IPS Gorilla Glass Android Panel with Apple CarPlay',
    shortDescription: 'Octa-Core 4GB RAM + 64GB ROM Android Multimedia system with DSP sound equalizer and AHD reverse camera support.',
    fullDetails: 'Full HD 1080p touch screen display featuring built-in wireless Apple CarPlay, Android Auto, Google Maps GPS, YouTube, Spotify, Bluetooth 5.0, and split-screen multitasking.',
    price: 24500,
    category: 'android-panels',
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    discountPercent: 5,
    specifications: {
      'Processor': 'Octa-Core 2.0GHz High Speed Chipset',
      'Memory': '4GB RAM / 64GB High Speed Flash',
      'Display': '1080p IPS Gorilla Curved Glass',
      'Connectivity': '4G SIM Slot, Dual Band WiFi, Bluetooth'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-005',
    name: 'Forged Carbon Fiber & Suede Custom Steering Wheel Wrap',
    shortDescription: 'Hand-sewn suede and forged carbon fiber steering wheel cover for high precision driving grip.',
    fullDetails: 'Handcrafted with genuine Italian Alcantara suede and real forged carbon fiber accents. Anti-slip inner rubber liner guarantees zero slipping under intense steering maneuvers.',
    price: 6500,
    category: 'steering-covers',
    images: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    specifications: {
      'Material': 'Forged Carbon Fiber + Italian Suede',
      'Diameter': '37cm - 39cm Universal Fit'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-006',
    name: 'Dual-Lens 4K Night Vision Dash Cam with 24h Parking Guard',
    shortDescription: 'Ultra HD 4K front + 1080p rear DVR camera system with G-sensor collision lock and WiFi app sync.',
    fullDetails: 'Keep complete record of your journeys. Sony STARVIS night sensor records crystal clear video even in pitch black. Features loop recording, parking mode motion detection, and G-force accident recording.',
    price: 15200,
    category: 'car-cameras',
    images: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    specifications: {
      'Resolution': 'Real 4K 2160P Front + 1080P Rear',
      'Lens Angle': '170° Wide Angle Glass Lens',
      'App Support': 'Roadcam WiFi App for Instant Download'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-007',
    name: 'Baloch VIP Executive Starlight Roof Ceiling Package',
    shortDescription: 'Bespoke fiber optic starlight ceiling with shooting star effect and twinkle sparkle generator.',
    fullDetails: 'Transform your vehicle roof into a night sky star canopy. Features 550 individual optical fiber strands with Bluetooth remote control, color changing modes, meteor shooting star effect, and custom suede headliner lining.',
    price: 45000,
    category: 'roof-liner',
    images: [
      'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'Custom Order',
    isFeatured: true,
    specifications: {
      'Fiber Strands': '550 Mixed 0.75mm/1.0mm Fibers',
      'Light Engine': '16W Dual Port RGBW Sparkle Engine',
      'Installation Time': '1 to 2 Days Custom Workshop Fitting'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-008',
    name: 'Ergonomic Memory Foam Lumbar Support & Neck Pillow Set',
    shortDescription: 'Orthopaedic neck rest and back cushion set covered in perforated breathable Napa leather.',
    fullDetails: 'Eliminate driving fatigue and spinal pain during long road trips. High resilience memory foam contours perfectly to cervical spine curve.',
    price: 4200,
    category: 'neck-pillows',
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    specifications: {
      'Fill Material': '100% High Density Memory Foam',
      'Outer Cover': 'Washable Perforated Leather'
    },
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-009',
    name: 'Solar Rotating Crystal Perfume Air Freshener',
    shortDescription: 'Aircraft-grade aluminum solar rotating perfume diffuser with natural organic essential oils.',
    fullDetails: 'Rotates automatically under sunlight without batteries or charging. Releases pleasant non-toxic fragrance that eliminates smoke and stale odor.',
    price: 2800,
    category: 'air-fresheners',
    images: [
      'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-010',
    name: 'Subwoofer Boombox 1200W Heavy Bass Sound System',
    shortDescription: 'Deep bass 12-inch active subwoofer enclosure with built-in class-D digital amplifier.',
    fullDetails: 'Experience room-shaking audio punch in your vehicle. Enclosed in thick MDF wooden acoustic box with tuned bass reflex port.',
    price: 28500,
    category: 'subwoofers',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-011',
    name: 'TPU Chrome Key Fob Case Cover with Leather Lanyard',
    shortDescription: 'Full protective key shell for Honda, Toyota, Hyundai, Kia, MG, Haval, and Suzuki remotes.',
    fullDetails: 'Protect your smart key fob from scratches, drops, and water splashes without dampening signal transmission.',
    price: 1800,
    category: 'key-covers',
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-012',
    name: 'Ultrasonic Rear 4-Sensor Parking Distance Assistance System',
    shortDescription: 'LED digital numerical distance display meter with audible audio warning alerts.',
    fullDetails: 'Prevents parking bumps and collisions. High precision ultrasonic sensors detect obstacles up to 2.5 meters away in rain or night conditions.',
    price: 3600,
    category: 'car-sensors',
    images: [
      'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-013',
    name: 'Heavy Duty Truck Chrome Bull Bar & LED Spot Bar',
    shortDescription: 'Stainless steel front bumper guard bar with integrated dual-row 120W spot flood LED lights.',
    fullDetails: 'Designed for commercial trucks, pickups, and off-road SUVs. Provides heavy duty front impact protection and bright night illumination.',
    price: 32000,
    category: 'truck-accessories',
    images: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'prod-014',
    name: 'Motorcycle Custom Diamond Seat & Projector Headlight',
    shortDescription: 'High density comfortable motorcycle cushion seat with halo ring projector headlight kit.',
    fullDetails: 'Custom styling kit for YBR, GS150, CB150, and cafe racer builds. Waterproof diamond stitching and ultra bright beam focus.',
    price: 8900,
    category: 'motorcycle-accessories',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1000'
    ],
    stockStatus: 'In Stock',
    isFeatured: false,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ann-001',
    title: 'Grand Baloch Decor Customization Season Sale',
    description: 'Get up to 20% OFF on all Napa Leather Seat Covers and 7D Deep Dish Floor Mats! Free professional workshop installation for all WhatsApp bookings this week.',
    date: '2026-07-27',
    ctaText: 'Explore Special Offers',
    ctaLink: 'products',
    active: true
  },
  {
    id: 'ann-002',
    title: 'New 2026 Android Panels & Starlight Roof Ceilings Arrived',
    description: 'Upgrade your vehicle with 64GB 4G Android displays and luxury Alcantara starlight roof ceilings. Visit our workshop or order directly on WhatsApp.',
    date: '2026-07-25',
    ctaText: 'Order on WhatsApp',
    ctaLink: 'whatsapp',
    active: true
  }
];
