export type Language = 'hi' | 'en';
export type DemoCategory = 'food' | 'fashion' | 'education' | 'automation' | 'healthcare';

export interface DemoSampleItem {
  title: string;
  subtitle: string;
  priceOrMeta: string;
}

export interface BusinessDemo {
  id: number;
  category: DemoCategory;
  categoryLabel: string;
  name: string;
  business: string;
  location: string;
  tagline: string;
  desc: string;
  features: string[];
  accentColor: string;
  brandTheme: {
    headerBg: string;
    buttonBg: string;
    accentText: string;
  };
  imageSrc: string;
  heroActionLabel: string;
  sampleItems: DemoSampleItem[];
  whatsappAutoReply: string;
  microSite?:
    | 'weekendkitchen'
    | 'prakash'
    | 'xyzbasket'
    | 'vegetablehub'
    | 'tiwaritiffin'
    | 'shivayheritage'
    | 'foodcosta'
    | 'rajendra'
    | 'aanchal'
    | 'newlook'
    | 'diksha'
    | 'disha'
    | 'bhuvika'
    | 'nalanda'
    | 'civils'
    | 'vyaparwa'
    | 'smilecare'
    | 'partypilot';
  url?: string;
}

export interface AgencyServiceItem {
  number: string;
  title: string;
  desc: string;
  bullets: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  desc: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  periodLabel: string;
  desc: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
  recommendedService: string;
}

export interface WorkShowcaseItem {
  id: string;
  sector: string;
  title: string;
  desc: string;
  metric: string;
  imageSrc?: string;
  accentGradient: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  businessType: string;
  note: string;
}

export interface CaseHighlight {
  business: string;
  category: string;
  outcome: string;
  detail: string;
}

// Generated Indian-style visual assets
export const STUDIO_IMAGES = {
  heroAgency: '/src/assets/images/indian_hero_agency_1797163425304.jpg',
  aboutTeam: '/src/assets/images/indian_about_team_1797163423803.jpg',
  restaurant: '/src/assets/images/indian_work_restaurant_1797163425050.jpg',
  boutique: '/src/assets/images/indian_work_boutique_1797163425432.jpg',
  retail: '/src/assets/images/indian_work_retail_1797163425665.jpg',
  coaching: '/src/assets/images/indian_work_coaching_1797163426844.jpg',
} as const;

// Configure studio contact details here
export const WHATSAPP_NUMBER = '919259638078';
export const WHATSAPP_BUSINESS = '919259638078';
export const WHATSAPP_PERSONAL = '917302451931';
export const STUDIO_PHONE_DISPLAY = '+91 92596 38078';
export const STUDIO_PHONE_ALT = '+91 73024 51931';
export const STUDIO_EMAIL = 'shivaygrowthstudio@gmail.com';
export const STUDIO_ADDRESS_LINE1 = 'Shivay Growth Studio';
export const STUDIO_ADDRESS_LINE2 = 'C/o Yash Cloth House, Front of Vaishali Colony';
export const STUDIO_ADDRESS_LINE3 = 'Sugar Factory Road, Kashipur, Uttarakhand 244713';
export const STUDIO_LOCATION = 'C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713';
export const STUDIO_HOURS = 'Mon – Sat, 9:00 AM – 8:00 PM';
export const GOOGLE_MAPS_EMBED_URL = 'https://maps.google.com/maps?q=Yash%20Cloth%20House%20Sugar%20Factory%20Road%20Kashipur%20Uttarakhand%20244713&t=&z=16&ie=UTF8&iwloc=&output=embed';
export const GOOGLE_MAPS_SEARCH_URL = 'https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Sugar+Factory+Road+Kashipur+Uttarakhand+244713';

// Social Channels
export const STUDIO_YOUTUBE = 'https://youtube.com/@shivaygrowthstudio';
export const STUDIO_YOUTUBE_HANDLE = '@shivaygrowthstudio';
export const STUDIO_INSTAGRAM = 'https://instagram.com/shivaygrowthstudio';
export const STUDIO_INSTAGRAM_HANDLE = '@shivaygrowthstudio';

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER): string {
  const cleaned = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export const CATEGORY_LABELS: Record<'all' | DemoCategory, string> = {
  all: 'सभी डेमो',
  food: 'फ़ूड और ग्रोसरी',
  fashion: 'फ़ैशन और बुटीक',
  education: 'एजुकेशन और कोचिंग',
  automation: 'WhatsApp ऑटोमेशन व CRM',
  healthcare: 'हेल्थकेयर व डेंटल क्लिनिक',
};

export const BUSINESS_DEMOS: BusinessDemo[] = [
  {
    id: 1,
    category: 'food',
    categoryLabel: 'Food · Tiffin · Grocery',
    name: 'Weekend Kitchen',
    business: 'Weekend Kitchen',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर दिन का खाना, वीकेंड का खास स्वाद · Food, Tiffin & Grocery Store',
    desc: 'Food, Tiffin और Grocery टैब्स, 18 आइटम्स, सब-कैटेगरी फ़िल्टर, डिलीवरी/पिकअप चेकआउट, Demo Admin सेटिंग्स और WhatsApp ऑर्डर।',
    features: ['Food · Tiffin · Grocery', 'Admin Settings', 'WhatsApp Checkout'],
    accentColor: '#f28b35',
    brandTheme: {
      headerBg: '#173b2b',
      buttonBg: '#f28b35',
      accentText: '#ffd49b',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Order Weekend Menu',
    microSite: 'weekendkitchen',
    sampleItems: [
      { title: 'घर वाली वेज थाली (दाल, सब्ज़ी, रोटी, चावल)', subtitle: 'Food · मेन कोर्स', priceOrMeta: '₹160' },
      { title: 'वीकेंड फैमिली कॉम्बो (Serves 4)', subtitle: 'Food · वीकेंड स्पेशल', priceOrMeta: '₹499' },
      { title: 'मंथली वेज टिफ़िन व ग्रोसरी पैक', subtitle: 'Tiffin & Grocery Combo', priceOrMeta: '₹90 – ₹599' },
    ],
    whatsappAutoReply: 'नमस्ते Weekend Kitchen में आपका स्वागत है! आज का Food मेन्यू, Tiffin प्लान या Grocery आइटम्स चुनकर सीधे ऑर्डर भेजें।',
  },
  {
    id: 2,
    category: 'food',
    categoryLabel: 'Food & Grocery · Vegetables & Fruits',
    name: 'Kashipur Vegetable Hub',
    business: 'Kashipur Vegetable Hub',
    location: 'Kashipur, Uttarakhand',
    tagline: 'ताज़ी सब्ज़ियाँ और फल, अब आपके मोबाइल पर · सही रेट व आसान WhatsApp ऑर्डर',
    desc: '16 ताज़ी सब्ज़ियाँ व फल, 250g/500g/1kg वज़न विकल्प, सर्च व कैटेगरी फ़िल्टर और तुरंत WhatsApp ऑर्डर कार्ट।',
    features: ['Weight Selector', '16 Fresh Items', 'WhatsApp Cart'],
    accentColor: '#168447',
    brandTheme: {
      headerBg: '#0c6335',
      buttonBg: '#168447',
      accentText: '#ffce69',
    },
    imageSrc: STUDIO_IMAGES.retail,
    heroActionLabel: 'Order Fresh Stock',
    microSite: 'vegetablehub',
    sampleItems: [
      { title: 'आलू (Fresh Potato) · ₹30 / किलो', subtitle: '250g / 500g / 1kg Weight Options', priceOrMeta: '₹30 / kg' },
      { title: 'टमाटर (Tomato) · ₹40 / किलो', subtitle: 'Daily Fresh Stock · Morning Rate', priceOrMeta: '₹40 / kg' },
      { title: 'ताज़े सेब (Apple) · ₹140 / किलो', subtitle: 'Fruits · Direct WhatsApp Cart', priceOrMeta: '₹140 / kg' },
    ],
    whatsappAutoReply: 'नमस्ते Kashipur Vegetable Hub! आज की ताज़ी सब्ज़ियाँ, फल और किलो/ग्राम रेट चुनकर सीधे WhatsApp ऑर्डर भेजें।',
  },
  {
    id: 3,
    category: 'food',
    categoryLabel: 'Food & Grocery · Kirana Store',
    name: 'Prakash Mart Grocery',
    business: 'Prakash Mart',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर दिन की खरीदारी अब होगी आसान · ताज़ा किराना व मंथली कॉम्बो',
    desc: '12 किराना प्रोडक्ट्स, 4 Monthly Saving Combos, कैटेगरी व सर्च फ़िल्टर, फ्री-डिलीवरी कार्ट और WhatsApp ऑर्डर।',
    features: ['Saving Combos', 'Cart Drawer', 'WhatsApp Order'],
    accentColor: '#10b981',
    brandTheme: {
      headerBg: '#146b3a',
      buttonBg: '#168b45',
      accentText: '#ffd166',
    },
    imageSrc: STUDIO_IMAGES.retail,
    heroActionLabel: 'Shop Groceries',
    microSite: 'prakash',
    sampleItems: [
      { title: 'Basic Monthly Combo', subtitle: 'आटा 5 KG, चावल 5 KG, दाल 1 KG, तेल 1 L', priceOrMeta: '₹799' },
      { title: 'Family Grocery Combo', subtitle: 'आटा 10 KG, चावल 5 KG, दाल 2 KG, तेल 2 L', priceOrMeta: '₹1,399' },
      { title: 'Smart Savings Pack', subtitle: 'आटा 5 KG, चावल 1 KG, तेल 1 L व घी 500 ML', priceOrMeta: '₹599' },
    ],
    whatsappAutoReply: 'नमस्ते! Prakash Mart में आपका स्वागत है। ₹499+ के ऑर्डर पर फ्री होम डिलीवरी पाएं — राशन या मंथली कॉम्बो चुनें।',
  },
  {
    id: 4,
    category: 'food',
    categoryLabel: 'Food & Grocery · Tiffin Management',
    name: 'Tiwari Ji Tiffin',
    business: 'Tiwari Ji Tiffin',
    location: 'Kashipur, Uttarakhand',
    tagline: 'घर जैसा खाना · Smart Tiffin Business Management, Menu & Kitchen Portal',
    desc: '7-टैब स्मार्ट टिफ़िन पोर्टल — डैशबोर्ड KPI, दैनिक मेन्यू व WhatsApp ब्रॉडकास्ट, कस्टमर/ऑर्डर लिस्ट, किचन रोटी/प्लेट रिपोर्ट और पेमेंट ट्रैकर।',
    features: ['Kitchen CSV & Stats', 'Menu Broadcast', 'Plans & Payments'],
    accentColor: '#ed9145',
    brandTheme: {
      headerBg: '#173f32',
      buttonBg: '#245943',
      accentText: '#ed9145',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Open Tiffin Admin',
    microSite: 'tiwaritiffin',
    sampleItems: [
      { title: 'दैनिक टिफ़िन थाली (दाल, मिक्स वेज, 4 रोटी, चावल)', subtitle: 'Daily Menu Broadcast + Extra Roti Tracker', priceOrMeta: '₹80 / Tiffin' },
      { title: 'Monthly Subscription Plans (15 / 26 / 30 Days)', subtitle: 'Automated Renewal Reminders & Payment Tracking', priceOrMeta: '₹1,200 – ₹2,400' },
      { title: 'Live Kitchen Plate & Roti Prep CSV', subtitle: 'Confirmed vs Skipped Orders + Backup JSON', priceOrMeta: 'Admin Portal' },
    ],
    whatsappAutoReply: 'नमस्ते! Tiwari Ji Tiffin में आपका स्वागत है। आज का मेन्यू बुक करने, टिफ़िन Skip करने या मंथली प्लान चुनने के लिए बताएं।',
  },
  {
    id: 5,
    category: 'food',
    categoryLabel: 'Food & Grocery · Online Basket',
    name: 'XYZ Basket Shopping',
    business: 'XYZ Basket',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर ज़रूरत, एक ही Basket में · ताज़ा फल, सब्ज़ियाँ, किराना व डेयरी',
    desc: '20 प्रोडक्ट्स, 7 कैटेगरी, सर्च व प्राइस सॉर्टिंग, ₹499+ फ्री डिलीवरी बास्केट और Checkout + WhatsApp सिंक।',
    features: ['Search & Sort', '20 Daily Essentials', 'Basket Checkout'],
    accentColor: '#f97316',
    brandTheme: {
      headerBg: '#14532d',
      buttonBg: '#f97316',
      accentText: '#fed7aa',
    },
    imageSrc: STUDIO_IMAGES.retail,
    heroActionLabel: 'Shop Basket',
    microSite: 'xyzbasket',
    sampleItems: [
      { title: 'ताज़े सेब (Fresh Apples) · 1 Kg', subtitle: 'Fruits · Fresh & Quality', priceOrMeta: '₹140' },
      { title: 'बासमती चावल (Basmati Rice) · 1 Kg', subtitle: 'Grocery · Daily Staples', priceOrMeta: '₹90' },
      { title: 'ताज़ा दूध (Fresh Milk) · 1 L', subtitle: 'Dairy · Morning Fresh', priceOrMeta: '₹60' },
    ],
    whatsappAutoReply: 'नमस्ते! XYZ Basket में आपका स्वागत है। ₹499 से अधिक की खरीदारी पर FREE Delivery पाएं — फल, सब्ज़ियाँ या किराना चुनें।',
  },
  {
    id: 15,
    category: 'food',
    categoryLabel: 'Food · Heritage Restaurant',
    name: 'Shivay Since 1964',
    business: 'Shivay Since 1964',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर स्वाद में एक विरासत · 1964–2026 Heritage Restaurant & Dhaba',
    desc: 'द्विभाषी HI/EN हेरिटेज वेबसाइट — 1964–2026 टाइमलाइन, रॉयल मेन्यू, मेमोरी गैलरी, डिजिटल मार्केटिंग सूट और टेबल बुकिंग।',
    features: ['1964 Heritage Story', 'Royal Menu & Gallery', 'Table Booking'],
    accentColor: '#c9a45c',
    brandTheme: {
      headerBg: '#35100f',
      buttonBg: '#551b19',
      accentText: '#f1d89b',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Reserve Heritage Table',
    microSite: 'shivayheritage',
    sampleItems: [
      { title: 'Royal Indian Thali', subtitle: '1964 Signature Heritage Platter', priceOrMeta: 'Heritage Menu' },
      { title: 'Special Curry & Paneer Special', subtitle: 'Traditional Spices & Fresh Tandoor Breads', priceOrMeta: 'Chef Special' },
      { title: 'Family Heritage Table Reservation', subtitle: '2 to 10+ Guests · Kashipur, Uttarakhand', priceOrMeta: 'Book Table' },
    ],
    whatsappAutoReply: 'नमस्ते! Shivay Since 1964 Heritage Restaurant, Kashipur में आपका स्वागत है। रॉयल मेन्यू देखने या टेबल बुक करने के लिए बताएं।',
  },
  {
    id: 16,
    category: 'food',
    categoryLabel: 'Food · Multi-Restaurant Delivery',
    name: 'FoodCosta',
    business: 'FoodCosta',
    location: 'Kashipur, Uttarakhand',
    tagline: 'ताज़ा खाना, झटपट ऑर्डर · Multi-Restaurant Food Delivery Platform',
    desc: 'मल्टी-रेस्टोरेंट फूड डिलीवरी प्लेटफ़ॉर्म — 5 रेस्टोरेंट, कैटेगरी फ़िल्टर, लाइव मेन्यू कार्ट, होम डिलीवरी/पिकअप चेकआउट और WhatsApp ऑर्डर।',
    features: ['5 Restaurants', 'Category Filters', 'WhatsApp Checkout'],
    accentColor: '#ff6b00',
    brandTheme: {
      headerBg: '#171717',
      buttonBg: '#ff6b00',
      accentText: '#ffb36e',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Explore Restaurants',
    microSite: 'foodcosta',
    sampleItems: [
      { title: 'Shivay Kitchen · North Indian & Chinese', subtitle: 'Paneer Butter Masala, Dal Makhani & Biryani', priceOrMeta: '₹149 Min' },
      { title: 'Pizza Palace & Burger Junction', subtitle: 'Margherita Pizza, Farmhouse & Cheese Burgers', priceOrMeta: '₹99 Min' },
      { title: 'China Town & Sweet Treats', subtitle: 'Veg Chowmein, Manchurian & Chocolate Cake', priceOrMeta: 'Quick Delivery' },
    ],
    whatsappAutoReply: 'नमस्ते! FoodCosta में आपका स्वागत है। Kashipur के बेहतरीन रेस्टोरेंट से गरमा-गरम खाना ऑर्डर करने के लिए अपना पसंदीदा डिश चुनें।',
  },
  {
    id: 6,
    category: 'fashion',
    categoryLabel: 'Fashion · Saree Emporium',
    name: 'Rajendra Saree Emporium',
    business: 'Rajendra Saree Emporium',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर उत्सव के लिए खास साड़ियों का शानदार कलेक्शन · Royal Collection 2026',
    desc: 'Occasion व Fabric फ़िल्टर, 6 साड़ी कलेक्शन, ज़ूम प्रिव्यू, शॉपिंग कार्ट और WhatsApp ऑर्डर चेकआउट।',
    features: ['Fabric & Occasion Filter', 'Shopping Cart', 'WhatsApp Order'],
    accentColor: '#d4a75d',
    brandTheme: {
      headerBg: '#6f193b',
      buttonBg: '#9b315c',
      accentText: '#fde68a',
    },
    imageSrc: STUDIO_IMAGES.boutique,
    heroActionLabel: 'Explore Collection',
    microSite: 'rajendra',
    sampleItems: [
      { title: 'Royal Bridal Silk Saree', subtitle: 'Silk · Bridal Collection', priceOrMeta: '₹5,999' },
      { title: 'Banarasi Wedding Saree', subtitle: 'Banarasi · Bridal Collection', priceOrMeta: '₹4,299' },
      { title: 'Golden Festival Saree', subtitle: 'Silk · Festival Collection', priceOrMeta: '₹3,199' },
    ],
    whatsappAutoReply: 'नमस्ते! Rajendra Saree Emporium में आपका स्वागत है। ब्राइडल, बनारसी, पार्टी वियर या डेली वियर साड़ियों की जानकारी पाएं।',
  },
  {
    id: 7,
    category: 'fashion',
    categoryLabel: 'Fashion · Designer Boutique',
    name: 'Aanchal Designer Boutique',
    business: 'Aanchal Designer Boutique',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Bridal Lehengas, Custom Stitching & Appointment Scheduling',
    desc: 'लुकबुक गैलरी (Bridal/Festive/Custom), स्टिचिंग विकल्प और 1-on-1 बुटीक फिटिंग अपॉइंटमेंट बुकिंग।',
    features: ['Lookbook Gallery', 'Custom Stitching', 'Fitting Booking'],
    accentColor: '#fb7185',
    brandTheme: {
      headerBg: '#6b1224',
      buttonBg: '#be123c',
      accentText: '#fde68a',
    },
    imageSrc: STUDIO_IMAGES.boutique,
    heroActionLabel: 'Book Fitting',
    microSite: 'aanchal',
    sampleItems: [
      { title: 'Handcrafted Zardosi Bridal Lehenga', subtitle: 'Custom measurements & embroidery', priceOrMeta: '₹18,500+' },
      { title: 'Resham Embroidered Anarkali', subtitle: 'Ready-to-alter in 48 hours', priceOrMeta: '₹4,800' },
      { title: '1-on-1 Designer Consultation', subtitle: 'In-boutique fabric & styling preview', priceOrMeta: 'Book Slot' },
    ],
    whatsappAutoReply: 'Aanchal Boutique: कस्टम स्टिचिंग या ब्राइडल अपॉइंटमेंट के लिए समय चुनें।',
  },
  {
    id: 8,
    category: 'fashion',
    categoryLabel: 'Fashion · Lifestyle Store',
    name: 'NEW LOOK Fashion',
    business: 'NEW LOOK',
    location: 'Fashion & Lifestyle',
    tagline: 'Wear Your Own Story · Women, Men, Ethnic & Accessories',
    desc: 'सर्च व कैटेगरी फ़िल्टर, Quick View (Color & Size), Shop The Look, शॉपिंग बैग और WhatsApp ऑर्डर/इन्क्वायरी।',
    features: ['Quick View & Bag', 'Shop The Look', 'Product Inquiry'],
    accentColor: '#e9a9bd',
    brandTheme: {
      headerBg: '#33262d',
      buttonBg: '#c66c8c',
      accentText: '#f7dce5',
    },
    imageSrc: STUDIO_IMAGES.boutique,
    heroActionLabel: 'Shop Now',
    microSite: 'newlook',
    sampleItems: [
      { title: 'Urban Chic Dress', subtitle: 'Women · Bestseller (Black / Pink / White)', priceOrMeta: '₹1,299' },
      { title: 'Blush Silk Festive Set', subtitle: 'Ethnic · Kurta, Trousers & Organza Dupatta', priceOrMeta: '₹2,199' },
      { title: 'Tailored Co-ord Blazer Set', subtitle: 'Shop The Look · Instagram Trending', priceOrMeta: '₹1,899' },
    ],
    whatsappAutoReply: 'NEW LOOK में आपका स्वागत है! Women, Men, Ethnic और Accessories कलेक्शन में से अपना पसंदीदा स्टाइल चुनें।',
  },
  {
    id: 9,
    category: 'education',
    categoryLabel: 'Education · Coaching',
    name: 'Diksha Classes',
    business: 'Diksha Classes',
    location: 'Kashipur, Uttarakhand',
    tagline: 'मजबूत कॉन्सेप्ट्स, बेहतर भविष्य! · Class 6 to 12 Coaching',
    desc: 'Class 6–12 courses, Morning/Afternoon/Evening batch timings, bilingual HI/EN mode और WhatsApp admission enquiry.',
    features: ['Class 6–12 Courses', 'Batch Timings', 'Admission Form'],
    accentColor: '#ff7900',
    brandTheme: {
      headerBg: '#10234d',
      buttonBg: '#ff7900',
      accentText: '#ff9b37',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Admission Enquiry',
    microSite: 'diksha',
    sampleItems: [
      { title: 'Class 6–8 & 9–10 Foundation', subtitle: 'Maths, Science, English & Board Prep', priceOrMeta: '7 AM – 9 AM' },
      { title: 'Class 11–12 Science & Commerce', subtitle: 'Concept Mastery & Regular Tests', priceOrMeta: '4 PM – 7 PM' },
      { title: 'Special Doubt & Revision Batch', subtitle: 'Personal Attention & Exam Practice', priceOrMeta: '12 PM – 2 PM' },
    ],
    whatsappAutoReply: 'Diksha Classes में स्वागत है! कक्षा 6 से 12 के बैच, विषय और एडमिशन के लिए पूछें।',
  },
  {
    id: 10,
    category: 'education',
    categoryLabel: 'Education · Career Counselling',
    name: 'Disha Education',
    business: 'Disha Education',
    location: 'Career Counselling Hub',
    tagline: 'सही दिशा, सही करियर · Free Counselling & Demo Classes',
    desc: 'Class 6–12, Competitive Exams, Graduation व Professional Skills मार्गदर्शन, bilingual HI/EN मोड और Free Counselling बुकिंग।',
    features: ['Free Counselling', '6 Career Tracks', 'WhatsApp Enquiry'],
    accentColor: '#ffad33',
    brandTheme: {
      headerBg: '#064e32',
      buttonBg: '#087443',
      accentText: '#ffad33',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Book Free Counselling',
    microSite: 'disha',
    sampleItems: [
      { title: 'Class 6–12 School & Board Track', subtitle: 'Science, Commerce & Arts Foundation', priceOrMeta: 'Free Demo' },
      { title: 'Competitive & Graduation Prep', subtitle: 'Govt Exams & Higher Education Guidance', priceOrMeta: 'Counselling Open' },
      { title: 'Professional & Digital Skills', subtitle: '1-on-1 Career Roadmap & Admission Info', priceOrMeta: 'Free Slot' },
    ],
    whatsappAutoReply: 'नमस्ते! Disha Education में आपका स्वागत है। फ्री करियर काउंसलिंग, डेमो क्लास या कोर्स की जानकारी के लिए बताएं।',
  },
  {
    id: 11,
    category: 'education',
    categoryLabel: 'Education · Coaching & Skills',
    name: 'Bhuvika Institute',
    business: 'Bhuvika Institute',
    location: 'Admission & Career Portal',
    tagline: 'उज्ज्वल भविष्य की शुरुआत · Foundation, Competitive & Computer Courses',
    desc: '6 कोर्सेज (₹2,000–₹10,000), अनुभवी फैकल्टी, रिजल्ट्स शोकेस और Online Admission Registration फॉर्म।',
    features: ['Courses & Fees', 'Faculty & Results', 'Online Admission'],
    accentColor: '#e6b84a',
    brandTheme: {
      headerBg: '#101d3a',
      buttonBg: '#19396d',
      accentText: '#e6b84a',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Apply Now',
    microSite: 'bhuvika',
    sampleItems: [
      { title: 'Foundation & Competitive Exam', subtitle: '3–6 Months · Structured Concept & Test Prep', priceOrMeta: '₹5,000 – ₹8,000' },
      { title: 'Computer & English Speaking', subtitle: '2–3 Months · Practical Skill Batches', priceOrMeta: '₹2,500 – ₹3,000' },
      { title: 'Advanced Coaching & Personality', subtitle: '2–6 Months · Mentor Guidance', priceOrMeta: '₹2,000 – ₹10,000' },
    ],
    whatsappAutoReply: 'नमस्ते! Bhuvika Institute में आपका स्वागत है। कोर्सेज, फीस स्ट्रक्चर और ऑनलाइन एडमिशन रजिस्ट्रेशन की जानकारी पाएं।',
  },
  {
    id: 12,
    category: 'education',
    categoryLabel: 'Education',
    name: 'Online Learning',
    business: 'GyanPath E-Learning',
    location: 'Uttarakhand',
    tagline: 'Video Course Library, Study Notes & Doubt Solving Batches',
    desc: 'Online learning catalogue, courses और learning platform showcase।',
    features: ['Video Courses', 'PDF Notes', 'Student Enquiry'],
    accentColor: '#c084fc',
    brandTheme: {
      headerBg: '#3b0764',
      buttonBg: '#7e22ce',
      accentText: '#fde68a',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Explore Courses',
    sampleItems: [
      { title: 'Complete Spoken English Track', subtitle: '45 Recorded + Live Practice', priceOrMeta: '₹1,499' },
      { title: 'Hindi Medium Foundation Notes', subtitle: 'Chapter-wise downloadable PDFs', priceOrMeta: '₹499' },
      { title: 'Free Sample Lecture Access', subtitle: 'Unlock first 3 lessons immediately', priceOrMeta: 'Free Preview' },
    ],
    whatsappAutoReply: 'GyanPath Online: किसी भी कोर्स का फ्री डेमो वीडियो पाने के लिए नाम लिखें।',
  },
  {
    id: 13,
    category: 'education',
    categoryLabel: 'Education · UPSC Coaching',
    name: 'Nalanda IAS',
    business: 'Nalanda IAS',
    location: 'UPSC Guidance Hub',
    tagline: 'सपनों को दें सही दिशा · Prelims, Mains & 24×7 Virtual Counsellor',
    desc: 'UPSC Prelims & Mains बैच, Scholarship, Free Demo booking और 24×7 guided WhatsApp Counsellor chatbot।',
    features: ['Prelims & Mains', '24×7 Guided Bot', 'Student Enquiry'],
    accentColor: '#e8b84d',
    brandTheme: {
      headerBg: '#101c35',
      buttonBg: '#183b69',
      accentText: '#e8b84d',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Talk to UPSC Bot',
    microSite: 'nalanda',
    sampleItems: [
      { title: 'Prelims Foundation & CSAT', subtitle: 'GS, Current Affairs & Regular Mock Tests', priceOrMeta: 'Batch Open' },
      { title: 'Mains Answer Writing & Essay', subtitle: 'GS Papers + Optional Subject Mentorship', priceOrMeta: 'Mentor Review' },
      { title: 'Scholarship & Free Demo Class', subtitle: '24×7 Guided Virtual Counsellor Booking', priceOrMeta: 'Book Free Demo' },
    ],
    whatsappAutoReply: 'नमस्कार! Nalanda IAS में आपका स्वागत है। UPSC Prelims, Mains, Scholarship या Free Demo Class की जानकारी पाएं।',
  },
  {
    id: 14,
    category: 'education',
    categoryLabel: 'Education · Smart Admission',
    name: 'The Civils Club',
    business: 'The Civils Club',
    location: 'UPSC & PCS Academy',
    tagline: 'आपका लक्ष्य IAS, हमारी जिम्मेदारी मार्गदर्शन · Smart Admission & Syllabus',
    desc: 'UPSC Foundation, State PCS, Prelims/Mains syllabus explorer, live fee summary और Smart Admission counselling form।',
    features: ['Syllabus Explorer', 'Fee & Batch Sync', 'Smart Admission'],
    accentColor: '#d6ad60',
    brandTheme: {
      headerBg: '#102a43',
      buttonBg: '#173f5f',
      accentText: '#d6ad60',
    },
    imageSrc: STUDIO_IMAGES.coaching,
    heroActionLabel: 'Apply for Admission',
    microSite: 'civils',
    sampleItems: [
      { title: 'UPSC Foundation (12 Months)', subtitle: 'History, Geography, Polity, Economy & CSAT', priceOrMeta: '₹75,000' },
      { title: 'State PCS Complete Batch', subtitle: 'General Studies, State GK & Mock Tests', priceOrMeta: '₹55,000' },
      { title: 'The Civils Club', subtitle: 'UPSC Foundation, State PCS, Prelims/Mains syllabus explorer, live fee summary और Smart Admission counselling form।', priceOrMeta: '₹25,000+' },
    ],
    whatsappAutoReply: 'The Civils Club में स्वागत है! UPSC Foundation, State PCS सिलेबस और Counselling स्लॉट के लिए पूछें।',
  },
  {
    id: 17,
    category: 'automation',
    categoryLabel: 'WhatsApp Automation & CRM',
    name: 'VyaparWA',
    business: 'VyaparWA CRM',
    location: 'Smart Business Suite',
    tagline: 'WhatsApp Automation, CRM & Digital Catalogue for Indian Businesses',
    desc: 'व्यापार WhatsApp ऑटोमेशन व CRM — कस्टमर डायरेक्टरी, अपॉइंटमेंट/ऑर्डर क्यू, UPI पेमेंट रिमाइंडर, कैटलॉग बिल्डर और ऑटो-रिप्लाई बॉट।',
    features: ['CRM & Customers', 'Appointment Queue', 'UPI Pay Reminders', 'Auto-Reply Bot'],
    accentColor: '#25d366',
    brandTheme: {
      headerBg: '#075e54',
      buttonBg: '#128c7e',
      accentText: '#25d366',
    },
    imageSrc: STUDIO_IMAGES.retail,
    heroActionLabel: 'Open CRM Dashboard',
    microSite: 'vyaparwa',
    sampleItems: [
      { title: 'Kirana & Retail Store Preset', subtitle: 'Smart Inventory & Customer Ledger', priceOrMeta: 'Preset 1' },
      { title: 'Clinic & Doctor Appointment Queue', subtitle: 'Patient WhatsApp Reminders & Booking', priceOrMeta: 'Preset 2' },
      { title: 'Salon & Spa Slot Booking Suite', subtitle: 'Service Catalog & WhatsApp Confirmation', priceOrMeta: 'Preset 3' },
    ],
    whatsappAutoReply: 'नमस्ते! VyaparWA WhatsApp Automation & CRM में आपका स्वागत है। अपने बिज़नेस के लिए कस्टमर लेजर, अपॉइंटमेंट शेड्यूलिंग या ऑटो-बॉट सेट करें।',
  },
  {
    id: 18,
    category: 'healthcare',
    categoryLabel: 'Healthcare & Dental Clinic',
    name: 'SmileCare Dental',
    business: 'SmileCare Dental Clinic',
    location: 'Main Market, Your City, India',
    tagline: 'Healthy Teeth, Beautiful Smile · Professional Dental Care & Appointments',
    desc: 'डेंटल क्लिनिक वेबसाइट — टीथ क्लीनिंग, व्हाइटनिंग, ब्रेसेस, इम्प्लांट्स, डॉक्टर प्रोफाइल्स, ट्रीटमेंट पैकेज और WhatsApp अपॉइंटमेंट बुकिंग।',
    features: ['Professional Dentists', 'Treatment Packages', 'WhatsApp Booking'],
    accentColor: '#087e8b',
    brandTheme: {
      headerBg: '#103b48',
      buttonBg: '#087e8b',
      accentText: '#ff9f68',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Book Dental Visit',
    microSite: 'smilecare',
    sampleItems: [
      { title: 'Dental Checkup & Consultation', subtitle: 'Basic oral examination & treatment guidance', priceOrMeta: '₹299' },
      { title: 'Teeth Cleaning & Oral Hygiene', subtitle: 'Plaque removal & professional cleaning', priceOrMeta: '₹599' },
      { title: 'Teeth Whitening & Smile Design', subtitle: 'Cosmetic whitening consultation', priceOrMeta: '₹1,499' },
    ],
    whatsappAutoReply: 'नमस्ते! SmileCare Dental Clinic में आपका स्वागत है। डेंटल चेकअप या ट्रीटमेंट अपॉइंटमेंट बुक करने के लिए अपनी पसंद की सेवा चुनें।',
  },
  {
    id: 19,
    category: 'automation',
    categoryLabel: 'Bakery Automation & Party Orders',
    name: 'PartyPilot',
    business: 'Devidass Confectionery & Bakers',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Party Orders, Custom Cakes, Bouquets & Automated Order Pilot',
    desc: 'केक कस्टमाइज़र, बुके बिल्डर, पार्टी प्रोडक्ट्स, डिलीवरी/पिकअप शेड्यूलिंग, पिन-प्रोटेक्टेड एडमिन डैशबोर्ड और WhatsApp ऑटोमेशन।',
    features: ['Cake & Bouquet Builder', 'Admin Order Pipeline', 'WhatsApp Order Pilot'],
    accentColor: '#7c3aed',
    brandTheme: {
      headerBg: '#4c1d95',
      buttonBg: '#7c3aed',
      accentText: '#ede9fe',
    },
    imageSrc: STUDIO_IMAGES.restaurant,
    heroActionLabel: 'Book Party Order',
    microSite: 'partypilot',
    sampleItems: [
      { title: 'Custom Chocolate Cake (1.5 Kg)', subtitle: 'Personalized Message, Topping & Drip Art', priceOrMeta: '₹525' },
      { title: 'Rose / Chocolate Bouquet', subtitle: 'Greeting Card Message & Custom Color', priceOrMeta: '₹350' },
      { title: 'Full Party Decoration Kit', subtitle: 'Balloons, Candles, Caps & Banners Combo', priceOrMeta: '₹240' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Confectionery & Bakers (PartyPilot) में आपका स्वागत है। बर्थडे, एनिवर्सरी या पार्टी के लिए केक, बुके या डेकोरेशन ऑर्डर करने के लिए बताएं।',
  },
];

export const AGENCY_SERVICES: AgencyServiceItem[] = [
  {
    number: '01',
    title: 'Social Media Management',
    desc: 'Instagram, Facebook और YouTube पर लगातार content, reels और engagement।',
    bullets: ['Monthly content calendar', 'Post & reels design', 'Page handling & replies'],
  },
  {
    number: '02',
    title: 'Meta Ads (FB + Instagram)',
    desc: 'Targeted ads से सही लोगों तक पहुंचें और real local enquiries पाएं।',
    bullets: ['Ad campaign setup', 'Local audience targeting', 'Lead & sales campaigns'],
  },
  {
    number: '03',
    title: 'Google Ads & SEO',
    desc: 'Google पर search करने वाले customers तक सीधे पहुंचें।',
    bullets: ['Local SEO setup', 'Keyword optimisation', 'Search & display ads'],
  },
  {
    number: '04',
    title: 'Google Business Profile',
    desc: 'Google Maps पर आपका बिज़नेस जाना-पहचाना और भरोसेमंद बने।',
    bullets: ['Profile creation & verify', 'Photos & review strategy', 'Local ranking improve'],
  },
  {
    number: '05',
    title: 'Website Development',
    desc: 'Fast, mobile-friendly और professional website जो leads और orders लाए।',
    bullets: ['Business website', 'High-converting landing pages', 'WhatsApp & form integration'],
  },
  {
    number: '06',
    title: 'WhatsApp Marketing',
    desc: 'Customers से सीधा connection — offers और updates सीधे WhatsApp पर।',
    bullets: ['Broadcast setup', 'Automated replies', 'Catalog & enquiry flow'],
  },
  {
    number: '07',
    title: 'Branding & Creatives',
    desc: 'Logo से लेकर social media creatives तक — एक consistent brand look।',
    bullets: ['Logo & brand identity', 'Poster & banner design', 'Packaging / menu design'],
  },
  {
    number: '08',
    title: 'Content & Reels Production',
    desc: 'Local storytelling और product videos से organic reach बढ़ाएं।',
    bullets: ['Reel scripting & shoot', 'Editing & captions', 'Trend-based content'],
  },
  {
    number: '09',
    title: 'Monthly Reporting',
    desc: 'हर महीने साफ रिपोर्ट — क्या काम किया, कितने leads आए, आगे क्या करना है।',
    bullets: ['Reach & engagement report', 'Lead tracking', 'Next month planning'],
  },
];

export const CASE_HIGHLIGHTS: CaseHighlight[] = [
  {
    business: 'Weekend Kitchen',
    category: 'Food, Tiffin & Grocery',
    outcome: '0% Commission Direct Orders',
    detail: 'Unified homemade meals, tiffin subscriptions, and grocery essentials with delivery/pickup checkout straight to WhatsApp.',
  },
  {
    business: 'Tiwari Ji Tiffin',
    category: 'Tiffin & Meal Subscription',
    outcome: 'Automated Kitchen & Billing Portal',
    detail: 'Centralized daily menu WhatsApp messages, customer meal skips, kitchen roti prep counts, and subscription payment tracking.',
  },
  {
    business: 'Diksha Classes',
    category: 'Coaching Institute',
    outcome: '100% Digital Batch Enquiry',
    detail: 'Centralized course schedules, board batch details, and demo class registrations in one mobile-ready portal.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery Call',
    desc: 'आपका बिज़नेस, target customer और current problem समझते हैं — बिल्कुल फ्री।',
  },
  {
    number: '02',
    title: 'Strategy & Plan',
    desc: 'आपके budget और goal के हिसाब से पूरा monthly digital plan तैयार करते हैं।',
  },
  {
    number: '03',
    title: 'Execution',
    desc: 'Content, ads, website और profiles — रोज़ाना काम और सेटअप चलता रहता है।',
  },
  {
    number: '04',
    title: 'Report & Grow',
    desc: 'हर महीने साफ रिपोर्ट और रिव्यू मीटिंग — जो काम कर रहा है उसे स्केल करते हैं।',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceLabel: 'Custom Quote',
    periodLabel: '/ month',
    desc: 'नए बिज़नेस के लिए शुरुआती digital presence और Google Maps visibility।',
    features: [
      'Social media setup (2 platforms)',
      '12 posts per month',
      'Google Business Profile setup',
      'Basic local SEO',
      'Monthly performance report',
    ],
    ctaLabel: 'Enquire Starter Plan',
    recommendedService: 'Social Media Marketing',
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular',
    priceLabel: 'Custom Quote',
    periodLabel: '/ month',
    desc: 'जो बिज़नेस seriously online enquiries और local sales बढ़ाना चाहते हैं।',
    features: [
      'Everything in Starter included',
      '20 posts + 4 reels per month',
      'Meta Ads management',
      'WhatsApp Marketing & auto-reply setup',
      'Review & reputation management',
      'Bi-weekly progress report',
    ],
    ctaLabel: 'Choose Growth Plan',
    featured: true,
    recommendedService: 'Digital Marketing',
  },
  {
    id: 'premium',
    name: 'Premium',
    priceLabel: 'Custom Quote',
    periodLabel: '/ month',
    desc: 'Complete 360° digital growth, website और automation solution।',
    features: [
      'Everything in Growth included',
      'Business Website / Landing Page',
      'Google Ads + Local SEO',
      'Reels shoot & video editing',
      'Branding & creative suite',
      'Dedicated strategy calls',
    ],
    ctaLabel: 'Enquire Premium Plan',
    recommendedService: 'Website + Automation',
  },
];

export const WORK_SHOWCASE: WorkShowcaseItem[] = [
  {
    id: 'restaurant',
    sector: 'Restaurant',
    title: 'Heritage Restaurant',
    desc: 'Social media + Google Business Profile management for a local dining brand.',
    metric: 'Table & takeaway enquiries',
    imageSrc: STUDIO_IMAGES.restaurant,
    accentGradient: 'linear-gradient(135deg, #4c0d19 0%, #9f1239 55%, #b45309 100%)',
  },
  {
    id: 'fitness',
    sector: 'Fitness',
    title: 'Local Gym & Studio',
    desc: 'Meta ads campaign structured for monthly membership leads and trial passes.',
    metric: 'Lead generation funnel',
    accentGradient: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 55%, #0284c7 100%)',
  },
  {
    id: 'retail',
    sector: 'Retail',
    title: 'Product & Kirana Brand',
    desc: 'Branding, product creatives और WhatsApp catalogue ordering setup.',
    metric: 'Direct catalogue orders',
    imageSrc: STUDIO_IMAGES.retail,
    accentGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 55%, #b45309 100%)',
  },
  {
    id: 'realestate',
    sector: 'Real Estate',
    title: 'Property Listings',
    desc: 'High-intent landing page + Google Ads for local property site visits.',
    metric: 'Verified buyer leads',
    accentGradient: 'linear-gradient(135deg, #35100f 0%, #7c2d12 55%, #a16207 100%)',
  },
  {
    id: 'fashion',
    sector: 'Fashion',
    title: 'Boutique Store',
    desc: 'Instagram reels calendar और festive collection campaign creatives.',
    metric: 'Seasonal store footfall',
    imageSrc: STUDIO_IMAGES.boutique,
    accentGradient: 'linear-gradient(135deg, #6b1224 0%, #be123c 55%, #c9a45c 100%)',
  },
  {
    id: 'education',
    sector: 'Education',
    title: 'Diksha Classes · Coaching',
    desc: 'Class 6–12 admission campaign with structured enquiry form and WhatsApp follow-up.',
    metric: 'Batch demo bookings',
    imageSrc: STUDIO_IMAGES.coaching,
    accentGradient: 'linear-gradient(135deg, #10234d 0%, #174b91 55%, #ff7900 100%)',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      '“हमारे restaurant की online enquiries काफी बढ़ गईं। Team ने हर महीने proper report और नए ideas दिए।”',
    author: 'Sample Feedback · Hospitality',
    businessType: 'Local Restaurant Partner',
    note: 'Sample showcase review',
  },
  {
    id: 'rev-2',
    quote:
      '“Reels और targeted ads की वजह से हमें आस-पास के नए customers मिले। काम बहुत professional तरीके से हुआ।”',
    author: 'Sample Feedback · Retail & Fitness',
    businessType: 'Local Business Partner',
    note: 'Sample showcase review',
  },
  {
    id: 'rev-3',
    quote:
      '“Website और Google profile दोनों बहुत अच्छे बने। WhatsApp enquiry flow से हमारा समय काफी बचता है।”',
    author: 'Sample Feedback · Education',
    businessType: 'Coaching Institute Partner',
    note: 'Sample showcase review',
  },
];

export interface PitchGuideItem {
  id: string;
  number: string;
  title: string;
  pitchHindi: string;
  pitchEnglish: string;
  recommendedDemoId: number;
  highlightBenefit: string;
}

export const CLIENT_PITCH_GUIDES: PitchGuideItem[] = [
  {
    id: 'pitch-food',
    number: '01',
    title: 'फ़ूड, बेकरी और ग्रोसरी बिज़नेस को क्या बोलें?',
    pitchHindi:
      '“सर, Zomato/Swiggy को 25–30% कमीशन देने के बजाय आपकी अपनी डिजिटल मेन्यू वेबसाइट और WhatsApp ऑर्डरिंग सिस्टम होगा। कस्टमर लिंक खोलकर सीधे अपना केक, थाली या राशन लिस्ट चुनेंगे और पूरा ऑर्डर आपके WhatsApp पर 0% कमीशन के साथ आएगा।”',
    pitchEnglish:
      'Instead of paying 25–30% marketplace commission on every order, your customers browse your own digital menu and send confirmed orders straight to your WhatsApp with zero commission.',
    recommendedDemoId: 1,
    highlightBenefit: '0% Commission · Direct Repeat Customers',
  },
  {
    id: 'pitch-fashion',
    number: '02',
    title: 'फ़ैशन, साड़ी और बुटीक शोरूम को क्या बोलें?',
    pitchHindi:
      '“मैम/सर, बार-बार कस्टमर को WhatsApp पर 50 फोटो अलग-अलग भेजने की ज़रूरत नहीं। आपकी कैटलॉग वेबसाइट पर नया ब्राइडल या फेस्टिव कलेक्शन प्राइस के साथ दिखेगा—कस्टमर पसंदीदा ड्रेस चुनकर फिटिंग अपॉइंटमेंट या साइज होल्ड सीधे WhatsApp पर बुक कर पाएंगे।”',
    pitchEnglish:
      'Replace endless manual photo forwarding with a curated lookbook website where shoppers select designs, check sizes, and book boutique fittings directly via WhatsApp.',
    recommendedDemoId: 7,
    highlightBenefit: 'Curated Lookbook · Fitting Appointments',
  },
  {
    id: 'pitch-education',
    number: '03',
    title: 'कोचिंग, स्कूल और एजुकेशन संस्थानों को क्या बोलें?',
    pitchHindi:
      '“सर, हर नए स्टूडेंट या पेरेंट के फोन पर बार-बार बैच टाइमिंग और फीस समझाने में काफी समय जाता है। आपकी वेबसाइट और WhatsApp ऑटोमेशन बॉट 24 घंटे खुद कोर्स डिटेल, टेस्ट सीरीज़ और फ्री डेमो क्लास की बुकिंग कलेक्ट करेगा।”',
    pitchEnglish:
      'Automate repetitive fee, syllabus, and batch-timing calls. Parents and students explore batches online and book free demo classes 24/7 with instant WhatsApp confirmation.',
    recommendedDemoId: 9,
    highlightBenefit: '24/7 Demo Bookings · Automated Fee & Batch Info',
  },
];

export function getDemoWebsiteUrl(demo: BusinessDemo): string {
  const slug = demo.business
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `https://${slug}.shivaydemo.in`;
}

export function getDemoQuickReplies(
  demo: BusinessDemo
): { label: string; userMessage: string; botReply: string }[] {
  const topItem = demo.sampleItems[0];
  const secondItem = demo.sampleItems[1];

  return [
    {
      label: demo.category === 'education' ? '📚 कोर्स व बैच देखें' : '📋 कैटलॉग व रेट देखें',
      userMessage:
        demo.category === 'education'
          ? `नमस्ते, ${demo.business} में नए बैच और फीस की जानकारी चाहिए।`
          : `नमस्ते, कृपया ${demo.business} का रेट और मुख्य आइटम्स भेजें।`,
      botReply: `जी बिल्कुल! ${demo.business} के प्रमुख विकल्प:\n1) ${topItem?.title} — ${topItem?.priceOrMeta}\n2) ${secondItem?.title} — ${secondItem?.priceOrMeta}\nक्या आप इनमें से कोई बुक या ऑर्डर करना चाहेंगे?`,
    },
    {
      label: `⚡ ${demo.heroActionLabel}`,
      userMessage: `मुझे "${topItem?.title}" (${topItem?.priceOrMeta}) के लिए ${demo.heroActionLabel} करना है।`,
      botReply: `बहुत बढ़िया! आपका अनुरोध "${topItem?.title}" के लिए दर्ज हो गया है। हमारी टीम ${demo.location} से अगले 10 मिनट में कन्फर्मेशन भेज देगी।`,
    },
    {
      label: '📍 लोकेशन व टाइमिंग',
      userMessage: `${demo.business} का पता और खुलने का समय क्या है?`,
      botReply: `हमारा केंद्र ${demo.location} में स्थित है (सोमवार से शनिवार, सुबह 10:00 से शाम 7:00 बजे तक)। आप सीधे Google Maps लिंक से भी विज़िट कर सकते हैं।`,
    },
  ];
}

export function generateDemoBotReply(demo: BusinessDemo, userText: string): string {
  const lower = userText.toLowerCase();

  if (
    lower.includes('price') ||
    lower.includes('rate') ||
    lower.includes('fee') ||
    lower.includes('fees') ||
    lower.includes('कीमत') ||
    lower.includes('रेट') ||
    lower.includes('फीस') ||
    lower.includes('₹')
  ) {
    const itemsSummary = demo.sampleItems
      .map((item, idx) => `${idx + 1}. ${item.title} (${item.priceOrMeta})`)
      .join('\n');
    return `${demo.business} की वर्तमान लिस्ट:\n${itemsSummary}\n\nअधिक जानकारी के लिए किसी भी विकल्प का नाम लिखें।`;
  }

  if (
    lower.includes('address') ||
    lower.includes('location') ||
    lower.includes('map') ||
    lower.includes('timing') ||
    lower.includes('time') ||
    lower.includes('पता') ||
    lower.includes('समय')
  ) {
    return `📍 लोकेशन: ${demo.location}\n⏰ समय: सुबह 10:00 – शाम 7:00 (सोम–शनि)\nआप वेबसाइट से सीधे कॉल या विज़िट बुक कर सकते हैं।`;
  }

  if (
    lower.includes('order') ||
    lower.includes('book') ||
    lower.includes('demo') ||
    lower.includes('admission') ||
    lower.includes('बुक') ||
    lower.includes('ऑर्डर') ||
    lower.includes('डेमो')
  ) {
    return `धन्यवाद! ${demo.business} में आपका ${demo.heroActionLabel} अनुरोध प्राप्त हो गया है। कृपया अपना नाम और पसंदीदा समय लिखें ताकि तुरंत स्लॉट कन्फर्म किया जा सके।`;
  }

  return `${demo.whatsappAutoReply}\n\n(ऑटो-रिप्लाई डेमो: आप ऊपर के त्वरित बटन दबाकर या "Price", "Address", या "Book" लिखकर टेस्ट कर सकते हैं।)`;
}

