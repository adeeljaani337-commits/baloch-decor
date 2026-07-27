import { CategoryId } from '../types';

export interface CategoryItem {
  id: CategoryId;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  iconName: string;
  image: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'seat-covers',
    nameEn: 'Car Seat Covers',
    nameUr: 'کار سیٹ کورز',
    descriptionEn: 'Premium Napa leather, fabric, and custom stitched seat covers for maximum luxury and protection.',
    descriptionUr: 'ناپا لیدر، فیبرک اور کسٹم سلائی والے ڈبل اسٹچ سیٹ کورز۔',
    iconName: 'Armchair',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'luxury-seats',
    nameEn: 'Luxury Car Seats',
    nameUr: 'لگژری کار سیٹس',
    descriptionEn: 'Custom bucket seats, VIP reclining thrones, and sports seats with heating & massage options.',
    descriptionUr: 'وی آئی پی سیٹس، اسپورٹس سیٹس اور مساج آپشن والی سیٹیں۔',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'steering-covers',
    nameEn: 'Steering Wheel Covers',
    nameUr: 'اسٹیئرنگ وہیل کورز',
    descriptionEn: 'Carbon fiber, suede, handcrafted leather steering wraps for superior grip and styling.',
    descriptionUr: 'کاربن فائبر، سابر اور اصلی چمڑے کے اسٹیئرنگ کورز۔',
    iconName: 'Disc',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'floor-mats',
    nameEn: 'Car Floor Mats',
    nameUr: 'کار فلور میٹس',
    descriptionEn: 'All-weather rubber, carpet, and easy-clean floor mats tailored for every car model.',
    descriptionUr: 'ہر کار ماڈل کے لیے آل ویدر ربڑ اور کارپٹ میٹس۔',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3d-floor-mats',
    nameEn: '3D & 7D Floor Mats',
    nameUr: 'تھری ڈی فلور میٹس',
    descriptionEn: 'Custom fitted 3D, 5D, and 7D deep dish floor mats with diamond stitching and grass mat inserts.',
    descriptionUr: 'ڈائمنڈ سلائی اور واٹر پروف 3D اور 7D میٹس۔',
    iconName: 'Box',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dashboard-covers',
    nameEn: 'Car Dashboard Covers',
    nameUr: 'کار ڈیش بورڈ کورز',
    descriptionEn: 'UV protection dash mats, leather dash wraps, and custom velvet trim covers.',
    descriptionUr: 'سورج کی دھوپ سے حفاظت کے لیے کسٹم ڈیش بورڈ میٹس۔',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'door-panels',
    nameEn: 'Car Door Panels',
    nameUr: 'کار ڈور پینلز',
    descriptionEn: 'Leather door upholstery, ambient light inserts, and carbon fiber trim panels.',
    descriptionUr: 'دروازوں کے لیے لگژری لیدر اور لائٹنگ پینلز۔',
    iconName: 'LayoutGrid',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'roof-liner',
    nameEn: 'Car Roof / Liner Decoration',
    nameUr: 'کار چھت / روف ڈیکوریشن',
    descriptionEn: 'Alcantara starlight roof ceilings, suede headliners, and custom roof LED lighting strips.',
    descriptionUr: 'اسٹار لائٹ چھت، السینٹرا روف لائیننگ اور لائٹنگ۔',
    iconName: 'Moon',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'armrests',
    nameEn: 'Car Armrests',
    nameUr: 'کار آرم ریسٹ',
    descriptionEn: 'Ergonomic leather center console armrests with storage boxes and USB charging ports.',
    descriptionUr: 'یو ایس بی پورٹس اور اسٹوریج والے چمڑے کے آرم ریسٹ۔',
    iconName: 'Maximize2',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'neck-pillows',
    nameEn: 'Car Neck Pillows',
    nameUr: 'کار نیک پیلو',
    descriptionEn: 'Memory foam neck rest cushions wrapped in breathable leather for long drive comfort.',
    descriptionUr: 'میپوری فوم نیک ریسٹ تکیے آرام دہ ڈرائیونگ کے لیے۔',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cushions',
    nameEn: 'Car Cushions',
    nameUr: 'کار کشنز',
    descriptionEn: 'Lumbar support pillows, orthopaedic back cushions, and plush decorative seat pads.',
    descriptionUr: 'کمر کے درد کی حفاظت اور آرام کے لیے ڈیکوریٹو کشنز۔',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sunshades',
    nameEn: 'Car Sunshades',
    nameUr: 'کار سن شیڈز',
    descriptionEn: 'Custom magnetic window shades, retractable windshield curtains, and heat blocking reflectors.',
    descriptionUr: 'میگنیٹک ونڈو شیڈز اور ہیٹ سے بچاؤ کے پردے۔',
    iconName: 'Sun',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'led-lights',
    nameEn: 'Car LED Lights',
    nameUr: 'کار ایل ای ڈی لائٹس',
    descriptionEn: 'High performance LED headlight bulbs, fog lights, underglow kits, and strobe illumination.',
    descriptionUr: 'تیز روشنی والی ایل ای ڈی ہیڈ لائٹس اور اینڈر گلو کٹس۔',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ambient-lights',
    nameEn: 'Ambient Interior Lights',
    nameUr: 'ایمبیئنٹ انٹیریئر لائٹس',
    descriptionEn: 'App-controlled RGB optical fiber ambient strip lights for footwell, doors, and dash.',
    descriptionUr: 'موبائل ایپ سے کنٹرول ہونے والی دلکش ایمبیئنٹ لائٹس۔',
    iconName: 'SunMedium',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'multimedia-systems',
    nameEn: 'Car Multimedia Systems',
    nameUr: 'ملٹی میڈیا سسٹمز',
    descriptionEn: 'High resolution touch displays, Apple CarPlay / Android Auto units, and navigation hardware.',
    descriptionUr: 'ایپل کار پلے اور اینڈرائیڈ اٹو سپورٹڈ ملٹی میڈیا ڈسپلے۔',
    iconName: 'Tv',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'speakers',
    nameEn: 'Car Speakers',
    nameUr: 'کار اسپیکرز',
    descriptionEn: 'Component speakers, coaxial door speakers, and high frequency tweeters for audiophile quality sound.',
    descriptionUr: 'بہترین ساؤنڈ کوالٹی کے لیے ہائی فائی اسپیکرز۔',
    iconName: 'Volume2',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'subwoofers',
    nameEn: 'Car Subwoofers',
    nameUr: 'کار سب ووفرز',
    descriptionEn: 'Deep bass under-seat subwoofers, trunk boomboxes, and amplified sound systems.',
    descriptionUr: 'زبردست بیس کے لیے انڈر سیٹ اور ٹرنک سب ووفرز۔',
    iconName: 'Radio',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'android-panels',
    nameEn: 'Car Android Panels',
    nameUr: 'اینڈرائیڈ پینلز',
    descriptionEn: 'IPS Gorilla Glass Android display panels with Octa-Core processors, DSP audio, and 4G SIM support.',
    descriptionUr: '4G سیم اور تیز پروسیسر والے اینڈرائیڈ پینلز۔',
    iconName: 'Tablet',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'car-screens',
    nameEn: 'Car Screens',
    nameUr: 'کار اسکرینز',
    descriptionEn: 'Headrest monitors, roof-mounted flip-down screens, and rear passenger entertainment screens.',
    descriptionUr: 'ہیڈ ریسٹ مانیٹرز اور روف اسکرینز پچھلی نشستوں کے لیے۔',
    iconName: 'Monitor',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'car-cameras',
    nameEn: 'Car Dash Cameras',
    nameUr: 'کار ڈیش کیمرے',
    descriptionEn: 'Dual-lens 4K night vision dash cams, 360-degree birds-eye view camera kits, and loop recording devices.',
    descriptionUr: '4K نائٹ ویژن ڈیش کیمرے اور 360 ڈگری ویو سسٹمز۔',
    iconName: 'Camera',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'reverse-cameras',
    nameEn: 'Reverse Parking Cameras',
    nameUr: 'ریورس کیمرے',
    descriptionEn: 'Waterproof HD CCD reverse cameras with moving dynamic trajectory guidelines and night vision.',
    descriptionUr: 'نائٹ ویژن اور ڈائنامک گائیڈ لائنز والے واٹر پروف ریورس کیمرے۔',
    iconName: 'Video',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'car-sensors',
    nameEn: 'Car Parking Sensors',
    nameUr: 'کار پارکنگ سینسرز',
    descriptionEn: 'Ultrasonic front and rear parking distance sensors with LED display alert and audio prompts.',
    descriptionUr: 'ایل ای ڈی ڈسپلے اور بیپ الارم والے پارکنگ سینسرز۔',
    iconName: 'Wifi',
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'air-fresheners',
    nameEn: 'Car Air Fresheners',
    nameUr: 'ایئر فریشنرز',
    descriptionEn: 'Solar rotating perfume diffusers, luxury organic scent oils, and vent clip aromatic sticks.',
    descriptionUr: 'سولر روٹیٹنگ پرفیوم اور آرگینک ایئر فریشنرز۔',
    iconName: 'Wind',
    image: 'https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'key-covers',
    nameEn: 'Car Key Covers',
    nameUr: 'کار کیئ کورز',
    descriptionEn: 'TPU metal plating, leather key pouches, and carbon fiber protective shells for remote keys.',
    descriptionUr: 'ٹی پی یو میٹل اور لیدر کے چابی کورز۔',
    iconName: 'Key',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'number-plate-frames',
    nameEn: 'Number Plate Frames',
    nameUr: 'نمبر پلیٹ فریمز',
    descriptionEn: 'Stainless steel, silicon standard, and flip plate frames for sleek registration aesthetics.',
    descriptionUr: 'اسٹین لیس اسٹیل اور کاربن فائبر نمبر پلیٹ فریمز۔',
    iconName: 'Square',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'exterior-decor',
    nameEn: 'Car Exterior Decoration',
    nameUr: 'بیرونی سجاوٹ',
    descriptionEn: 'Chrome trims, body side moldings, roof spoilers, diffuser lips, and stylish decals.',
    descriptionUr: 'کروم ٹرمز، باڈی اسائلرز، ڈیفیوزر اور بیرونی ڈیکوریشن۔',
    iconName: 'Car',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'interior-decor',
    nameEn: 'Car Interior Decoration',
    nameUr: 'اندرونی سجاوٹ',
    descriptionEn: 'Chrome AC vent trim strips, gear knob covers, engine start button rings, and crystal emblems.',
    descriptionUr: 'گیئر نوب کورز، اے سی ویںٹ کروم ٹرمز اور کرسٹل ڈیکور۔',
    iconName: 'Palette',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'car-accessories',
    nameEn: 'Car Accessories',
    nameUr: 'کار ایسیسریز',
    descriptionEn: 'Emergency jump starters, tire inflators, organizer bags, and multi-functional gadgets.',
    descriptionUr: 'ٹائر انپلیٹر، جمپ اسٹارٹر اور ملٹی فنکشنل ایسیسریز۔',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'luxury-vehicle-decor',
    nameEn: 'Luxury Vehicle Decoration',
    nameUr: 'لگژری گاڑیوں کی ڈیکوریشن',
    descriptionEn: 'Exclusive bespoke interior VIP packages tailored for SUVs, Maybach style sedans, and limousines.',
    descriptionUr: 'وی آئی پی اور لگژری ایس یو وی کی خصوصی ڈیکوریشن کٹس۔',
    iconName: 'Crown',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'motorcycle-accessories',
    nameEn: 'Motorcycle Accessories',
    nameUr: 'موٹر سائیکل کی ایسیسریز',
    descriptionEn: 'Custom bike seats, LED projector headlights, handlebar grips, safety guards, and vinyl wraps.',
    descriptionUr: 'بائیک سیٹ کورز، ایل ای ڈی لائٹس اور ہینڈل گرپس۔',
    iconName: 'Bike',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'truck-accessories',
    nameEn: 'Truck Decoration Accessories',
    nameUr: 'ٹرک ڈیکوریشن ایسیسریز',
    descriptionEn: 'Heavy duty chrome bull bars, roof light bars, truck cabin cushions, and stainless steel step bars.',
    descriptionUr: 'ٹرکوں کی ہیوی ڈیوٹی لائٹس، کروم بارز اور کیبن ڈیکور۔',
    iconName: 'Truck',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'custom-decor',
    nameEn: 'Custom Automobile Products',
    nameUr: 'کسٹم ڈیکوریشن پروڈکٹس',
    descriptionEn: 'Handmade personalized embroidered logos, custom color interior transformations, and bespoke designs.',
    descriptionUr: 'آپ کی مرضی اور پسند کے مطابق کسٹمائزڈ ڈیکوریشن۔',
    iconName: 'Wrench',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'
  }
];
