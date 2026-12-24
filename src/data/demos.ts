import heroAgencyImg from '../assets/images/indian_hero_agency_1797163425304.jpg';
import aboutTeamImg from '../assets/images/indian_about_team_1797163423803.jpg';
import restaurantImg from '../assets/images/indian_work_restaurant_1797163425050.jpg';
import boutiqueImg from '../assets/images/indian_work_boutique_1797163425432.jpg';
import retailImg from '../assets/images/indian_work_retail_1797163425665.jpg';
import coachingImg from '../assets/images/indian_work_coaching_1797163426844.jpg';
import realestateVillaImg from '../assets/images/indian_realestate_villa_1797428363033.jpg';
import realestatePlotImg from '../assets/images/indian_realestate_plot_1797428366782.jpg';
import realestateCommercialImg from '../assets/images/indian_realestate_commercial_1797428367120.jpg';
import homeServiceAcImg from '../assets/images/indian_homeservice_ac_1797428366790.jpg';
import homeServiceRepairImg from '../assets/images/indian_homeservice_electric_plumb_1797428367500.jpg';
import homeServiceCleaningImg from '../assets/images/indian_homeservice_cleaning_1797428367806.jpg';
import fitnessImg from '../assets/images/indian_work_fitness_1797428625409.jpg';
import healthcareImg from '../assets/images/indian_work_healthcare_1797428625105.jpg';
import salonImg from '../assets/images/indian_work_salon_1797428624211.jpg';
import mobileImg from '../assets/images/indian_work_mobile_1797428626110.jpg';
import bakeryImg from '../assets/images/indian_work_bakery_1797428625281.jpg';
import automationImg from '../assets/images/indian_work_automation_1797428626585.jpg';
import dikshaBannerImg from '../assets/images/diksha_classes_banner.jpg';
import realestateStorefrontImg from '../assets/images/realestate_property_storefront.jpg';
import foodcostaStorefrontImg from '../assets/images/foodcosta_kashipur_storefront.jpg';
import nalandaBannerImg from '../assets/images/nalanda_ias_kashipur_banner.jpg';
import weekendKitchenBannerImg from '../assets/images/weekend_kitchen_banner.jpg';
import yashClothBannerImg from '../assets/images/yash_cloth_house_banner.jpg';
import aanchalStorefrontImg from '../assets/images/aanchal_bridal_storefront.jpg';
import vegetableHubBannerImg from '../assets/images/kashipur_vegetable_hub_banner.jpg';
import weekendKitchenIvaanImg from '../assets/images/weekend_kitchen_ivaan_flyer.jpg';
import xyzBasketBannerImg from '../assets/images/xyz_basket_banner.jpg';
import devidassStorefrontImg from '../assets/images/devidass_storefront.jpg';
import newLookBannerImg from '../assets/images/new_look_fashion_banner.jpg';
import shivayHeritageBannerImg from '../assets/images/shivay_since_1964_banner.jpg';
import tiwariTiffinBannerImg from '../assets/images/tiwari_ji_tiffin_banner.jpg';
import rajendraSareeBannerImg from '../assets/images/rajendra_saree_emporium_banner.jpg';
import prakashMartBannerImg from '../assets/images/prakash_mart_grocery_banner.jpg';
import herculisGymBannerImg from '../assets/images/herculis_gym_banner.jpg';
import civilsClubBannerImg from '../assets/images/the_civils_club_banner.jpg';
import devidassSaasBannerImg from '../assets/images/devidass_bakery_saas_banner.jpg';
import glamourStudioBannerImg from '../assets/images/the_look_men_banner_1798101813950.jpg';
import primeHospitalBannerImg from '../assets/images/prime_hospital_banner.jpg';
import devidassCakeAssistantBannerImg from '../assets/images/devidass_cake_assistant_banner.jpg';
import dishaEducationBannerImg from '../assets/images/disha_education_banner.jpg';
import bhuvikaInstituteBannerImg from '../assets/images/bhuvika_institute_banner.jpg';
import onlineLearningBannerImg from '../assets/images/online_learning_banner.jpg';
import serviceSocialMediaImg from '../assets/images/service_social_media.jpg';
import serviceMetaAdsImg from '../assets/images/service_meta_ads.jpg';
import serviceGoogleAdsSeoImg from '../assets/images/service_google_ads_seo.jpg';
import serviceGbpImg from '../assets/images/service_gbp.jpg';
import serviceWebsiteDevImg from '../assets/images/service_website_dev.jpg';
import serviceWhatsappImg from '../assets/images/service_whatsapp.jpg';
import serviceBrandingImg from '../assets/images/service_branding.jpg';
import serviceContentReelsImg from '../assets/images/service_content_reels.jpg';
import serviceReportingImg from '../assets/images/service_reporting.jpg';
import chromapadBannerImg from '../assets/images/chromapad_studio_banner.jpg';
import madaanMedicoseBannerImg from '../assets/images/madaan_medicose_banner.jpg';
import propertyPlotListingBannerImg from '../assets/images/property_plot_listing_banner.jpg';
import newManishMobileBannerImg from '../assets/images/new_manish_mobile_banner.jpg';
import vyaparwaBannerImg from '../assets/images/vyaparwa_banner.jpg';
import shivayHomecareBannerImg from '../assets/images/shivay_homecare_banner.jpg';
import partypilotBannerImg from '../assets/images/partypilot_cake_bouquet_banner.jpg';
import businessCardMakerBannerImg from '../assets/images/business_card_maker_banner.jpg';
import parivarVaultBannerImg from '../assets/images/parivarvault_banner.jpg';
import devidassAiAlertAgentBannerImg from '../assets/images/devidass_ai_alert_agent_banner.jpg';
import angelSalonBannerImg from '../assets/images/angel_salon_banner_1797859467568.jpg';

export type Language = 'hi' | 'en';
export type DemoCategory =
  | 'food'
  | 'fashion'
  | 'education'
  | 'automation'
  | 'healthcare'
  | 'fitness'
  | 'mobile'
  | 'salon'
  | 'realestate'
  | 'homeservice';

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
    | 'partypilot'
    | 'devidassbakery'
    | 'bakeryagent'
    | 'herculis'
    | 'devidassstore'
    | 'primehospital'
    | 'glamourstudio'
    | 'devidassbot'
    | 'parivarvault'
    | 'crumbflow'
    | 'chromapad'
    | 'cardmaker'
    | 'madaanmedicose'
    | 'newmanishmobile'
    | 'realestate'
    | 'homeservice'
    | 'yashcloth'
    | 'angelsalon';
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

// Bundled Indian-style visual assets (inlined cleanly into single-file build)
export const STUDIO_IMAGES = {
  heroAgency: heroAgencyImg,
  aboutTeam: aboutTeamImg,
  restaurant: restaurantImg,
  boutique: boutiqueImg,
  retail: retailImg,
  coaching: coachingImg,
  realestateVilla: realestateVillaImg,
  realestatePlot: realestatePlotImg,
  realestateCommercial: realestateCommercialImg,
  homeServiceAc: homeServiceAcImg,
  homeServiceRepair: homeServiceRepairImg,
  homeServiceCleaning: homeServiceCleaningImg,
  fitness: fitnessImg,
  healthcare: healthcareImg,
  salon: salonImg,
  mobile: mobileImg,
  bakery: bakeryImg,
  automation: automationImg,
  dikshaBanner: dikshaBannerImg,
  realestateStorefront: realestateStorefrontImg,
  foodcostaStorefront: foodcostaStorefrontImg,
  nalandaBanner: nalandaBannerImg,
  weekendKitchenBanner: weekendKitchenBannerImg,
  yashClothBanner: yashClothBannerImg,
  aanchalStorefront: aanchalStorefrontImg,
  vegetableHubBanner: vegetableHubBannerImg,
  weekendKitchenIvaan: weekendKitchenIvaanImg,
  xyzBasketBanner: xyzBasketBannerImg,
  devidassStorefront: devidassStorefrontImg,
  newLookBanner: newLookBannerImg,
  shivayHeritageBanner: shivayHeritageBannerImg,
  tiwariTiffinBanner: tiwariTiffinBannerImg,
  rajendraSareeBanner: rajendraSareeBannerImg,
  prakashMartBanner: prakashMartBannerImg,
  herculisGymBanner: herculisGymBannerImg,
  civilsClubBanner: civilsClubBannerImg,
  devidassSaasBanner: devidassSaasBannerImg,
  glamourStudioBanner: glamourStudioBannerImg,
  primeHospitalBanner: primeHospitalBannerImg,
  devidassCakeAssistantBanner: devidassCakeAssistantBannerImg,
  dishaEducationBanner: dishaEducationBannerImg,
  bhuvikaInstituteBanner: bhuvikaInstituteBannerImg,
  onlineLearningBanner: onlineLearningBannerImg,
  serviceSocialMedia: serviceSocialMediaImg,
  serviceMetaAds: serviceMetaAdsImg,
  serviceGoogleAdsSeo: serviceGoogleAdsSeoImg,
  serviceGbp: serviceGbpImg,
  serviceWebsiteDev: serviceWebsiteDevImg,
  serviceWhatsapp: serviceWhatsappImg,
  serviceBranding: serviceBrandingImg,
  serviceContentReels: serviceContentReelsImg,
  serviceReporting: serviceReportingImg,
  chromapadBanner: chromapadBannerImg,
  madaanMedicoseBanner: madaanMedicoseBannerImg,
  propertyPlotListingBanner: propertyPlotListingBannerImg,
  newManishMobileBanner: newManishMobileBannerImg,
  vyaparwaBanner: vyaparwaBannerImg,
  shivayHomecareBanner: shivayHomecareBannerImg,
  partypilotBanner: partypilotBannerImg,
  businessCardMakerBanner: businessCardMakerBannerImg,
  parivarVaultBanner: parivarVaultBannerImg,
  devidassAiAlertAgentBanner: devidassAiAlertAgentBannerImg,
  angelSalonBanner: angelSalonBannerImg,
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
  fitness: 'फ़िटनेस और जिम',
  mobile: 'Mobile & Accessories',
  salon: 'Salon & Spa',
  realestate: 'Real Estate & Housing',
  homeservice: 'Home Services',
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
    imageSrc: STUDIO_IMAGES.weekendKitchenBanner,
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
    imageSrc: STUDIO_IMAGES.vegetableHubBanner,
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
    imageSrc: STUDIO_IMAGES.prakashMartBanner,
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
    imageSrc: STUDIO_IMAGES.tiwariTiffinBanner,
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
    imageSrc: STUDIO_IMAGES.xyzBasketBanner,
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
    imageSrc: STUDIO_IMAGES.shivayHeritageBanner,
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
    categoryLabel: 'Food · Shakes, Pizza, Maggi & Burger',
    name: 'FoodCosta — Kashipur Cafe & Delivery',
    business: 'FoodCosta Kashipur',
    location: 'Court Road, Opposite Judges Colony, Kashipur',
    tagline: 'Shakes · Pizza · Maggi · Burger · Call 9411702508',
    desc: 'FoodCosta काशीपुर (Court Road, Opp. Judges Colony) — स्पेशल पिज़्ज़ा, स्पाइरल पोटैटो ₹49, सैंडविच, बर्गर ₹39, शेक्स, मैगी और तुरंत WhatsApp ऑर्डरिंग सिस्टम।',
    features: ['Special Pizza & Burger ₹39', 'Spiral Potato ₹49 & Shakes', 'Court Rd Kashipur Delivery'],
    accentColor: '#facc15',
    brandTheme: {
      headerBg: '#111827',
      buttonBg: '#f59e0b',
      accentText: '#fde047',
    },
    imageSrc: STUDIO_IMAGES.foodcostaStorefront,
    heroActionLabel: 'Order FoodCosta Menu',
    microSite: 'foodcosta',
    sampleItems: [
      { title: 'Special Pizza & Cheese Burger (₹39+)', subtitle: 'FoodCosta Signature Bake & Crispy Patties', priceOrMeta: '₹39 – ₹279' },
      { title: 'Spiral Potato (₹49) & Delicious Sandwich', subtitle: 'Hot Café Snacks · Court Rd, Kashipur', priceOrMeta: '₹49 – ₹99' },
      { title: 'Thick Shakes & Masala Maggi Bowls', subtitle: 'Direct Dine-In & Delivery · 📞 9411702508', priceOrMeta: '₹59 – ₹129' },
    ],
    whatsappAutoReply: 'नमस्ते! FoodCosta (Court Road, Opposite Judges Colony, Kashipur · 📞 9411702508) में आपका स्वागत है! Shakes, Pizza, Maggi, Spiral Potato (₹49) व Burger (₹39) ऑर्डर करने के लिए चुनें।',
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
    imageSrc: STUDIO_IMAGES.rajendraSareeBanner,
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
    categoryLabel: 'Fashion · Bridal Gallery',
    name: 'Aanchal — The Designer Bridal Gallery',
    business: 'Aanchal Bridal Gallery',
    location: 'Main Market, Kashipur, Uttarakhand',
    tagline: 'The Designer Bridal Gallery · Bridal Lehengas, Cocktail Gowns & Couture',
    desc: 'Exclusive Bridal Lehengas, Cocktail Gowns, Designer Anarkalis, 1-on-1 VIP Bridal Trial Booking, and WhatsApp Catalogue Enquiry.',
    features: ['Designer Bridal Gallery', 'VIP Fitting & Trials', 'Custom Trousseau & Gowns'],
    accentColor: '#f43f5e',
    brandTheme: {
      headerBg: '#0e0e12',
      buttonBg: '#e11d48',
      accentText: '#fda4af',
    },
    imageSrc: STUDIO_IMAGES.aanchalStorefront,
    heroActionLabel: 'Book Bridal Fitting',
    microSite: 'aanchal',
    sampleItems: [
      { title: 'Royal Zardozi Crimson Bridal Lehenga', subtitle: 'Double Dupatta, Custom Handwork', priceOrMeta: '₹28,500+' },
      { title: 'Champagne & Ivory Cocktail Gown', subtitle: 'Handcrafted Sequins & Silk Flare', priceOrMeta: '₹14,500+' },
      { title: 'VIP Bridal Fitting & Trial Session', subtitle: '1-on-1 In-Gallery Consultation', priceOrMeta: 'Book Slot' },
    ],
    whatsappAutoReply: 'Aanchal — The Designer Bridal Gallery में आपका स्वागत है! ब्राइडल लहंगे, कॉकटेल गाउन या VIP फिटिंग ट्रायल के लिए तारीख और समय चुनें।',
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
    imageSrc: STUDIO_IMAGES.newLookBanner,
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
    location: 'Cheema Chauraha, Kashipur | Jaspur Khurd | Rudrapur',
    tagline: 'Guiding Every Step - Study to Career · Est. 1994',
    desc: 'State, CBSE & NIOS Board (Classes 6–12). 3 Branches in Kashipur, Jaspur Khurd & Rudrapur. Reg. UDYAM-UK-12-0052718. Expert faculty, proven results and career focused guidance.',
    features: ['State, CBSE & NIOS Board', '3 Centers (Kashipur / Jaspur / Rudrapur)', 'Study to Career (Est. 1994)'],
    accentColor: '#d4af37',
    brandTheme: {
      headerBg: '#0b0c10',
      buttonBg: '#d4af37',
      accentText: '#f6d365',
    },
    imageSrc: STUDIO_IMAGES.dikshaBanner,
    heroActionLabel: 'Admission Enquiry',
    microSite: 'diksha',
    sampleItems: [
      { title: 'Kashipur Center (Cheema Chauraha)', subtitle: 'Arun Sir: 9917243444, 7900260004', priceOrMeta: 'Class 6–12' },
      { title: 'Jaspur Khurd (Behind SDM Court)', subtitle: 'Mam/Sir: 9412606782, 8698897799', priceOrMeta: 'Board Prep' },
      { title: 'Rudrapur (Alliance City-1)', subtitle: 'Kanchan Mam: 6395740872, 8449892590', priceOrMeta: 'Study to Career' },
    ],
    whatsappAutoReply: 'DIKSHA CLASSES (Est. 1994, Reg. UDYAM-UK-12-0052718) में स्वागत है! ॐ असतो मा सद्गमय। Kashipur, Jaspur Khurd या Rudrapur सेंटर पर State/CBSE/NIOS बोर्ड एडमिशन व डेमो क्लास के लिए पूछें।',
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
    imageSrc: STUDIO_IMAGES.dishaEducationBanner,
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
    imageSrc: STUDIO_IMAGES.bhuvikaInstituteBanner,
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
    imageSrc: STUDIO_IMAGES.onlineLearningBanner,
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
    categoryLabel: 'Education · UPSC, PCS & Govt Exams',
    name: 'Nalanda IAS Kashipur',
    business: 'NALANDA IAS KASHIPUR',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Your Smart Work is Your Success · UPPCS, UKPCS, SSC, Police & Defence',
    desc: 'V.K. Shukla (Director) & Abhishek Bhardwaj (M.D.) द्वारा काशीपुर में UPPCS, UKPCS, SSC (CGL/CPO/Steno/CHSL/MTS), UK Police, High Court, Railway, CRPF, BSF, CISF, Army की तैयारी और 24×7 Guided Chatbot।',
    features: ['UPPCS · UKPCS · SSC · Police', 'CRPF · BSF · CISF · Army', '24×7 Guided Bot & Selections'],
    accentColor: '#facc15',
    brandTheme: {
      headerBg: '#1e3a8a',
      buttonBg: '#dc2626',
      accentText: '#fde047',
    },
    imageSrc: STUDIO_IMAGES.nalandaBanner,
    heroActionLabel: 'Talk to Nalanda IAS Bot',
    microSite: 'nalanda',
    sampleItems: [
      { title: 'UPPCS / UKPCS & UPSC Prelims-Mains', subtitle: 'Director: V.K. Shukla · M.D.: Abhishek Bhardwaj', priceOrMeta: 'Kashipur Batch Open' },
      { title: 'SSC (CGL, CPO, Steno, CHSL, MTS) & High Court', subtitle: 'Railway & All One Day Competitive Exams', priceOrMeta: 'Limited Seats' },
      { title: 'UK Police, Army, CRPF, BSF & CISF', subtitle: 'Uniformed Services Selection Track + 24×7 Bot', priceOrMeta: 'Register Now' },
    ],
    whatsappAutoReply: 'नमस्कार! NALANDA IAS KASHIPUR (Director: V.K. Shukla · M.D.: Abhishek Bhardwaj) में आपका स्वागत है। UPPCS, UKPCS, SSC, UK Police, High Court, Railway, CRPF, BSF, CISF व Army बैच की जानकारी पाएं।',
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
    imageSrc: STUDIO_IMAGES.civilsClubBanner,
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
    imageSrc: STUDIO_IMAGES.vyaparwaBanner,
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
    tagline: 'Healthy Teeth, Beautiful Smile · AI Dental Voice Agent & Appointments',
    desc: 'डेंटल क्लिनिक वेबसाइट — 24×7 AI डेंटल वॉइस एजेंट (Gemini Voice), टीथ क्लीनिंग, व्हाइटनिंग, ब्रेसेस, इम्प्लांट्स, डॉक्टर प्रोफाइल्स और WhatsApp अपॉइंटमेंट बुकिंग।',
    features: ['AI Dental Voice Agent', 'Professional Dentists', 'WhatsApp Booking'],
    accentColor: '#087e8b',
    brandTheme: {
      headerBg: '#103b48',
      buttonBg: '#087e8b',
      accentText: '#ff9f68',
    },
    imageSrc: STUDIO_IMAGES.healthcare,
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
    imageSrc: STUDIO_IMAGES.partypilotBanner,
    heroActionLabel: 'Book Party Order',
    microSite: 'partypilot',
    sampleItems: [
      { title: 'Custom Chocolate Cake (1.5 Kg)', subtitle: 'Personalized Message, Topping & Drip Art', priceOrMeta: '₹525' },
      { title: 'Rose / Chocolate Bouquet', subtitle: 'Greeting Card Message & Custom Color', priceOrMeta: '₹350' },
      { title: 'Full Party Decoration Kit', subtitle: 'Balloons, Candles, Caps & Banners Combo', priceOrMeta: '₹240' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Confectionery & Bakers (PartyPilot) में आपका स्वागत है। बर्थडे, एनिवर्सरी या पार्टी के लिए केक, बुके या डेकोरेशन ऑर्डर करने के लिए बताएं।',
  },
  {
    id: 20,
    category: 'automation',
    categoryLabel: 'Bakery SaaS & WhatsApp CRM',
    name: 'Devidass Bakery SaaS',
    business: 'Devidass Bakery — SaaS Suite',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Custom Cakes & Celebration Boxes · Dual-View Inquiry & WhatsApp CRM',
    desc: 'कस्टमर केक इंक्वायरी पोर्टल (लाइव प्राइस कैलकुलेटर व फोटो अपलोड) + बेकरी एडमिन इनबॉक्स (WhatsApp CRM टू-वे चैट, क्विक कोट टेम्पलेट्स व ऑर्डर स्टेटस)।',
    features: ['Live Price Estimator', 'Bakery Admin Inbox', 'WhatsApp CRM Thread'],
    accentColor: '#C83E59',
    brandTheme: {
      headerBg: '#2C1810',
      buttonBg: '#C83E59',
      accentText: '#E5B25D',
    },
    imageSrc: STUDIO_IMAGES.devidassSaasBanner,
    heroActionLabel: 'Open SaaS Suite',
    microSite: 'devidassbakery',
    sampleItems: [
      { title: '1 Kg Belgian Chocolate Truffle (Eggless)', subtitle: 'Classic / Custom Fondant Quote Calculator', priceOrMeta: '₹850 – ₹1,200' },
      { title: '2 Kg Jungle Safari Fondant Theme Cake', subtitle: 'Reference Photo + Home Delivery Kashipur', priceOrMeta: '₹2,100 – ₹2,350' },
      { title: 'Bulk Party & Celebration Boxes (40 Pcs)', subtitle: 'Patties, Dhokla, Pastries & WhatsApp CRM Quote', priceOrMeta: '₹2,500+' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Bakery (Kashipur Since 1988) के SaaS Inquiry & WhatsApp CRM पोर्टल में आपका स्वागत है। केक का वजन, फ्लेवर और तारीख बताकर तुरंत प्राइस कोट पाएं।',
  },
  {
    id: 21,
    category: 'automation',
    categoryLabel: 'Live AI Inquiry & Webhook Agent',
    name: 'Devidass AI Alert Agent',
    business: 'Devidass Bakery — AI Alert Agent',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Smart Inquiry Capture, HMAC-SHA256 Webhook & Instant WhatsApp Dispatch',
    desc: 'चैट में नाम, 10-अंक का फोन, केक वेट व तारीख लिखते ही AI एजेंट तुरंत इंक्वायरी सेव करता है, HMAC-SHA256 वेबहुक भेजता है और कस्टमर व स्टाफ WhatsApp अलर्ट बनाता है।',
    features: ['NLP Chat Parser', 'HMAC-SHA256 Webhook', 'Customer & Staff Alerts'],
    accentColor: '#c98626',
    brandTheme: {
      headerBg: '#2c160c',
      buttonBg: '#c98626',
      accentText: '#fef3c7',
    },
    imageSrc: STUDIO_IMAGES.devidassAiAlertAgentBanner,
    heroActionLabel: 'Launch AI Alert Agent',
    microSite: 'bakeryagent',
    sampleItems: [
      { title: 'Rahul · 1 kg Eggless Truffle (20 Dec)', subtitle: 'Auto-extracts Phone, Weight, Diet & Date in Chat', priceOrMeta: 'INQ-Auto' },
      { title: 'Priya · 2 kg Rasmalai Birthday (25 Dec)', subtitle: 'Instant Customer & Staff wa.me Dispatch Card', priceOrMeta: 'Dual Alert' },
      { title: 'HMAC-SHA256 Signed Webhook Sync', subtitle: 'POST JSON Payload to Make/n8n/Zapier + Copy JSON', priceOrMeta: 'Webhook Live' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Bakery (Kashipur) के Live AI Inquiry & Alert Agent में आपका स्वागत है। चैट में अपना नाम, 10-digit नंबर, केक और तारीख लिखकर तुरंत इंक्वायरी व अलर्ट टेस्ट करें।',
  },
  {
    id: 22,
    category: 'fitness',
    categoryLabel: 'Fitness & Gym Membership',
    name: 'Herculis Gym',
    business: 'Herculis Gym',
    location: 'Main Market, Kashipur',
    tagline: 'Build Your Strongest Self · Programs, BMI Calculator & Admin Portal',
    desc: 'प्रीमियम जिम वेबसाइट — हिंदी/अंग्रेज़ी टॉगल, 6 फिटनेस प्रोग्राम्स, ट्रेनर्स, मेंबरशिप प्लान्स (₹999–₹7999), लाइव BMI कैलकुलेटर, WhatsApp रजिस्ट्रेशन व पिन-प्रोटेक्टेड एडमिन डैशबोर्ड।',
    features: ['BMI Calculator', 'Membership Plans', 'PIN Admin & CSV'],
    accentColor: '#ff6b00',
    brandTheme: {
      headerBg: '#090b18',
      buttonBg: '#ff6b00',
      accentText: '#ff6b00',
    },
    imageSrc: STUDIO_IMAGES.herculisGymBanner,
    heroActionLabel: 'Join Herculis Gym',
    microSite: 'herculis',
    sampleItems: [
      { title: 'Monthly Membership Plan', subtitle: 'Gym Access, Cardio & Strength + Locker', priceOrMeta: '₹999 / month' },
      { title: 'Quarterly Popular Plan', subtitle: '3 Months Access + Fitness Assessment & Guidance', priceOrMeta: '₹2,499 / 3 mo' },
      { title: 'Yearly Transformation Plan', subtitle: 'Full Year Access + Progress Reviews', priceOrMeta: '₹7,999 / year' },
    ],
    whatsappAutoReply: 'नमस्ते! Herculis Gym में आपका स्वागत है। मेंबरशिप प्लान (₹999/माह से शुरू), पर्सनल ट्रेनिंग या फ्री ट्रायल सेशन के लिए अपना लक्ष्य बताएं।',
  },
  {
    id: 23,
    category: 'food',
    categoryLabel: 'Food · Bakery Storefront & Cart',
    name: 'Devidass Bakers Store',
    business: 'Devidass Confectionery & Bakers',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Freshly Baked Happiness, Every Day · Full Bakery Storefront & Cart',
    desc: 'मल्टी-पेज बेकरी ई-कॉमर्स वेबसाइट — EN/हिंदी/Hinglish भाषा स्विचर, लाइट/डार्क कोको थीम, 8 प्रोडक्ट शॉप + कार्ट ड्रॉअर, कस्टम केक ऑर्डर फॉर्म व एडमिन डैशबोर्ड।',
    features: ['8-Item Shop + Cart', 'EN/हिंदी/Hinglish', 'PIN Admin & CSV'],
    accentColor: '#d7a65b',
    brandTheme: {
      headerBg: '#24130f',
      buttonBg: '#d7a65b',
      accentText: '#fff8ed',
    },
    imageSrc: STUDIO_IMAGES.devidassStorefront,
    heroActionLabel: 'Shop Bakery Store',
    microSite: 'devidassstore',
    sampleItems: [
      { title: 'Chocolate & Photo Celebration Cakes', subtitle: 'Rich Chocolate ₹550 · Custom Photo Cake ₹650', priceOrMeta: '₹450 – ₹650' },
      { title: 'Pastries, Cupcakes, Cookies & Donuts', subtitle: 'Daily Fresh Baked Items with Quick Cart Drawer', priceOrMeta: '₹50 – ₹120' },
      { title: 'Custom Birthday & Wedding Cake Enquiry', subtitle: 'Instant WhatsApp Dispatch + Admin CSV', priceOrMeta: 'Custom Order' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Confectionery & Bakers के ऑनलाइन स्टोर में आपका स्वागत है। ताज़ा केक, पेस्ट्री, कुकीज़ कार्ट में जोड़ें या कस्टम केक ऑर्डर भेजें।',
  },
  {
    id: 24,
    category: 'healthcare',
    categoryLabel: 'Healthcare · Hospital ERP V3',
    name: 'Prime Hospital V3 ERP',
    business: 'Prime Hospital ERP',
    location: 'Multi-Specialty Smart Care',
    tagline: 'Smart Hospital ERP V3 · Appointments, OPD, Billing, Pharmacy & Lab',
    desc: '11-मॉड्यूल हॉस्पिटल ERP सिस्टम — डैशबोर्ड KPI, अपॉइंटमेंट्स + WhatsApp अलर्ट, पेशेंट, डॉक्टर, स्टाफ, प्रिस्क्रिप्शन, बिलिंग, फार्मेसी, लैब रिपोर्ट्स, CSV और JSON बैकअप।',
    features: ['11 ERP Modules', 'Billing & Pharmacy', 'CSV & JSON Backup'],
    accentColor: '#2563eb',
    brandTheme: {
      headerBg: '#07152b',
      buttonBg: '#2563eb',
      accentText: '#94bfff',
    },
    imageSrc: STUDIO_IMAGES.primeHospitalBanner,
    heroActionLabel: 'Open Hospital ERP',
    microSite: 'primehospital',
    sampleItems: [
      { title: 'Appointments & Patient Registry', subtitle: 'Status Approvals + Direct WhatsApp Dispatch', priceOrMeta: 'OPD Queue' },
      { title: 'Billing, Pharmacy Stock & Lab Reports', subtitle: 'Invoices, Low-Stock Warnings & Prescriptions', priceOrMeta: 'Full ERP' },
      { title: 'CSV Reports & JSON Backup/Restore', subtitle: '1-Click Export & LocalStorage Recovery', priceOrMeta: 'V3.0 Suite' },
    ],
    whatsappAutoReply: 'नमस्ते! Prime Hospital V3 Smart ERP में आपका स्वागत है। अपॉइंटमेंट बुकिंग, डॉक्टर शेड्यूल, बिलिंग या लैब रिपोर्ट के लिए बताएं।',
  },
  {
    id: 25,
    category: 'salon',
    categoryLabel: "Salon & Grooming · Men's Only",
    name: 'The Look Hair Studio',
    business: "The Look Hair Studio (Men's Only)",
    location: 'Kashipur, Uttarakhand',
    tagline: "Luxury Men's Grooming · Haircut, Skin Fade, Beard Sculpt & Slot Booking",
    desc: 'प्रीमियम मेन्स हेयर स्टूडियो (Only For Men) वेबसाइट — हिंदी/अंग्रेज़ी स्विचर, 8 ग्रूमिंग सर्विस कार्ड्स, मेन्स पैकेजेज़ (₹349–₹3,999), मास्टर बार्बर्स, ऑनलाइन बुकिंग व CSV एडमिन पैनल।',
    features: ["Men's Only Studio", 'Groom Packages', 'Booking + CSV Admin'],
    accentColor: '#e5bd7c',
    brandTheme: {
      headerBg: '#111013',
      buttonBg: '#e5bd7c',
      accentText: '#e5bd7c',
    },
    imageSrc: STUDIO_IMAGES.glamourStudioBanner,
    heroActionLabel: 'Book Your Chair',
    microSite: 'glamourstudio',
    sampleItems: [
      { title: 'Haircut, Skin Fade & Beard Line-Up', subtitle: 'Precision Barber Cuts & Hot Towel Shave', priceOrMeta: '₹149 – ₹249' },
      { title: 'Hair Spa, Colour & D-Tan Facial', subtitle: 'Sharp Look ₹349 · Groom Package ₹3,999', priceOrMeta: '₹349 – ₹3,999' },
      { title: 'Online Chair Booking & Admin Queue', subtitle: '10-Digit Mobile Validation + CSV Export', priceOrMeta: 'Book Slot' },
    ],
    whatsappAutoReply: "नमस्ते! The Look Hair Studio (For Men Only) में आपका स्वागत है। Haircut, Skin Fade, Beard Trim, Hair Spa या Groom Package बुक करने के लिए बताएं।",
  },
  {
    id: 26,
    category: 'automation',
    categoryLabel: 'Bakery Assistant & FAQ Bot',
    name: 'Devidass Cake Assistant',
    business: 'Devidass Bakery Assistant',
    location: 'Kashipur, Uttarakhand',
    tagline: 'हर खुशी के लिए खास Cake · Bilingual Site + Automated FAQ Chatbot',
    desc: 'द्विभाषी हिंदी/अंग्रेज़ी बेकरी लैंडिंग पेज — पॉपुलर केक रेट्स (₹350/kg से), 5 km फ्री होम डिलीवरी जानकारी और 24×7 लाइव FAQ चैटबॉट असिस्टेंट।',
    features: ['HI/EN Switcher', 'FAQ Keyword Bot', 'WhatsApp Cake Order'],
    accentColor: '#FF6D00',
    brandTheme: {
      headerBg: '#0D47A1',
      buttonBg: '#FF6D00',
      accentText: '#ffd2ad',
    },
    imageSrc: STUDIO_IMAGES.devidassCakeAssistantBanner,
    heroActionLabel: 'Chat with Bakery Bot',
    microSite: 'devidassbot',
    sampleItems: [
      { title: 'Regular Cake (Classic Flavours)', subtitle: '₹350/kg से · Freshly Baked Daily', priceOrMeta: '₹350/kg' },
      { title: 'Photo Cake (Custom Picture Print)', subtitle: '₹550/kg से · 1 Day Advance Order', priceOrMeta: '₹550/kg' },
      { title: 'Kashipur 5 km Free Home Delivery', subtitle: 'Open 8 AM – 9 PM Daily + Live FAQ Assistant', priceOrMeta: 'FAQ Live' },
    ],
    whatsappAutoReply: 'नमस्ते! Devidass Bakery Assistant (Kashipur) में आपका स्वागत है। Regular Cake (₹350/kg), Photo Cake (₹550/kg), होम डिलीवरी या टाइमिंग पूछें।',
  },
  {
    id: 27,
    category: 'automation',
    categoryLabel: 'Family Document & Warranty Vault',
    name: 'ParivarVault',
    business: 'ParivarVault Family Vault',
    location: 'Indian Household Vault SaaS',
    tagline: 'Encrypted Family Bills, Warranties, Insurance & 30d/7d/1d Expiry Alerts',
    desc: 'स्मार्ट फैमिली डॉक्यूमेंट व वारंटी वॉल्ट — 1-टैप OCR बिल स्कैनिंग, मेंबर फ़िल्टर (Rajesh/Sunita/Aarav), प्राइवेट/शेयर्ड लॉकर, 30d/7d/1d ऑटो रिमाइंडर और 24-घंटे का शेयर लिंक।',
    features: ['Smart OCR Upload', '30d/7d/1d IST Alerts', '24h Encrypted Share'],
    accentColor: '#2563eb',
    brandTheme: {
      headerBg: '#172554',
      buttonBg: '#2563eb',
      accentText: '#93c5fd',
    },
    imageSrc: STUDIO_IMAGES.parivarVaultBanner,
    heroActionLabel: 'Open Family Vault',
    microSite: 'parivarvault',
    sampleItems: [
      { title: '1-Tap Sample Indian Receipt OCR', subtitle: 'Sony TV Warranty · HDFC Car Policy · Thyroid Report', priceOrMeta: 'Auto Extract' },
      { title: 'Expiring Soon & Family Member Filter', subtitle: 'PUC, Star Health ₹10L Policy, Fridge & AC Warranties', priceOrMeta: '₹1,12,240+' },
      { title: '9:30 AM IST WhatsApp/Push Alerts & 24h Link', subtitle: '30d / 7d / 1d Automated Reminders + Revocable URL', priceOrMeta: 'Encrypted' },
    ],
    whatsappAutoReply: 'नमस्ते! ParivarVault (Sharma Family Vault) में आपका स्वागत है। अपने परिवार के बिल, वारंटी कार्ड, हेल्थ इंश्योरेंस और मेडिकल रिपोर्ट्स को सुरक्षित रखें व एक्सपायरी अलर्ट पाएं।',
  },
  {
    id: 28,
    category: 'automation',
    categoryLabel: 'Same-Day Bakery SaaS MVP',
    name: 'CrumbFlow',
    business: 'CrumbFlow Bakery SaaS',
    location: 'Express Same-Day Storefront',
    tagline: 'Quick Occasion Finder · Same-Day Ready Cakes, Daily Stock & WhatsApp Slip',
    desc: 'डुअल-व्यू बेकरी SaaS — कस्टमर के लिए 3-स्टेप Occasion/Dietary/Ready-Today फ़िल्टर व 0.5kg/1kg वेट सिलेक्टर, और बेकरी ओनर के लिए लाइव डेली स्टॉक व स्लॉट एडमिन पैनल।',
    features: ['3-Step Occasion Filter', 'Owner Stock Panel', 'Express WhatsApp Slip'],
    accentColor: '#B83358',
    brandTheme: {
      headerBg: '#3E2723',
      buttonBg: '#B83358',
      accentText: '#F5ECE2',
    },
    imageSrc: STUDIO_IMAGES.bakery,
    heroActionLabel: 'Open CrumbFlow SaaS',
    microSite: 'crumbflow',
    sampleItems: [
      { title: 'Belgian Chocolate Truffle (Eggless)', subtitle: 'Birthday · Ready Today (4 left) · 0.5kg / 1kg', priceOrMeta: '₹650' },
      { title: 'Red Velvet Cream Cheese Heart Cake', subtitle: 'Anniversary · Same-Day Dispatch Slot Live', priceOrMeta: '₹750' },
      { title: 'Bakery Owner Daily Slot & Stock Panel', subtitle: 'Toggle Ready Today, Slots Left & Cutoff Time', priceOrMeta: 'Admin Live' },
    ],
    whatsappAutoReply: 'नमस्ते! CrumbFlow (Quick Occasion Finder) में आपका स्वागत है। आज डिलीवरी के लिए तैयार केक, Eggless/Sugar-Free विकल्प या 2-Hour Express स्लॉट चुनें।',
  },
  {
    id: 29,
    category: 'education',
    categoryLabel: 'Education · Rich Text & Vim WordPad',
    name: 'ChromaPad Studio',
    business: 'ChromaPad WordPad',
    location: 'Online Study & Writing Studio',
    tagline: 'Colorful Rich Text WordPad with Vim Keybindings, Fonts & .TXT Export',
    desc: 'ऑनलाइन रिच-टेक्स्ट व Vim-एन्हांस्ड नोटपैड — 8 फ़ॉन्ट्स, सटीक px फ़ॉन्ट साइज़, Bold/Italic/Highlight/पेज बैकग्राउंड कलर, Vim Normal/Insert मोड और .TXT डाउनलोड।',
    features: ['Rich Text & Colors', 'Vim Mode (h/j/k/l)', 'Download .TXT'],
    accentColor: '#ec4899',
    brandTheme: {
      headerBg: '#4f46e5',
      buttonBg: '#ec4899',
      accentText: '#fde047',
    },
    imageSrc: STUDIO_IMAGES.chromapadBanner,
    heroActionLabel: 'Open ChromaPad Studio',
    microSite: 'chromapad',
    sampleItems: [
      { title: 'Rich Formatting + 8 Google Fonts', subtitle: 'Bold, Italic, Align, Highlight & Dark/Light Paper', priceOrMeta: '12px – 48px' },
      { title: 'Built-in Vim Navigation Mode', subtitle: 'Esc = Normal (h/j/k/l, w/b, x, u) · i/a = Insert', priceOrMeta: 'Vim: ON/OFF' },
      { title: 'Live Word/Char Count + .TXT Export', subtitle: 'Instant File Download & WhatsApp Snippet Sync', priceOrMeta: '.TXT Studio' },
    ],
    whatsappAutoReply: 'नमस्ते! ChromaPad Studio (Rich Text & Vim WordPad) में आपका स्वागत है। अपने नोट्स, असाइनमेंट या आर्टिकल लिखकर सीधे .TXT या WhatsApp पर शेयर करें।',
  },
  {
    id: 30,
    category: 'automation',
    categoryLabel: 'Branding · Online Card Maker',
    name: 'Business Card Maker',
    business: 'SVG Card Maker Studio',
    location: 'Digital Branding SaaS',
    tagline: 'Live Vector Business Card Studio · Classic & Modern Layouts + 1800×1000 PNG',
    desc: 'ऑनलाइन बिज़नेस कार्ड मेकर — क्लासिक व मॉडर्न स्प्लिट लेआउट, 5 थीम स्वैच, कस्टम कलर पिकर, फोटो व लोगो अपलोड और 1800×1000 हाई-रेज़ोल्यूशन PNG डाउनलोड।',
    features: ['Classic & Modern Split', 'Photo & Logo Upload', '1800×1000 PNG Export'],
    accentColor: '#7c5cff',
    brandTheme: {
      headerBg: '#080a12',
      buttonBg: '#7c5cff',
      accentText: '#ff7eb3',
    },
    imageSrc: STUDIO_IMAGES.businessCardMakerBanner,
    heroActionLabel: 'Design Business Card',
    microSite: 'cardmaker',
    sampleItems: [
      { title: 'Classic & Modern Split Card Layouts', subtitle: 'Real-Time Vector SVG Card with Custom Color Pickers', priceOrMeta: 'Live SVG' },
      { title: 'Photo & Brand Logo Uploader', subtitle: 'Auto-Resized Avatar Clipping & Initials Badge Fallback', priceOrMeta: 'Upload Ready' },
      { title: '1800×1000 Retina PNG Export', subtitle: 'Instant High-Res PNG Download + WhatsApp Sync', priceOrMeta: '2× Retina PNG' },
    ],
    whatsappAutoReply: 'नमस्ते! Online Business Card Maker Studio में आपका स्वागत है। अपना नाम, पद, फोटो, लोगो और ब्रांड कलर चुनकर तुरंत 1800×1000 HD बिज़नेस कार्ड डाउनलोड करें।',
  },
  {
    id: 31,
    category: 'healthcare',
    categoryLabel: 'Healthcare · Kashipur Pharmacy Demo',
    name: 'Madaan Medicose',
    business: 'Madaan Medicose Kashipur',
    location: 'Kashipur, Uttarakhand',
    tagline: 'आपकी सेहत का भरोसेमंद साथी · 3D Capsule, 78 OTC Products & Refill Portal',
    desc: 'काशीपुर फार्मेसी पोर्टफोलियो डेमो — इंटरैक्टिव Three.js 3D कैप्सूल, 13 कैटेगरी में 78 OTC व वेलनेस आइटम्स, HI/EN भाषा स्विचर, Prescription/Refill फ़ॉर्म, कार्ट व लाइव फार्मेसी बॉट।',
    features: ['3D Capsule Preview', '78 OTC Items & Cart', 'Prescription & Refill'],
    accentColor: '#24aeb1',
    brandTheme: {
      headerBg: '#0a1c22',
      buttonBg: '#24aeb1',
      accentText: '#67e8f9',
    },
    imageSrc: STUDIO_IMAGES.madaanMedicoseBanner,
    heroActionLabel: 'Open Pharmacy Demo',
    microSite: 'madaanmedicose',
    sampleItems: [
      { title: '78 OTC & Wellness Products (13 Categories)', subtitle: 'Baby, Mother, Homeopathy, Ayurvedic, Vitamins & Ortho', priceOrMeta: '₹28 – ₹1,450' },
      { title: 'Prescription, Delivery & Monthly Refill Form', subtitle: 'Kashipur Pincode Check + Prescription Photo Preview', priceOrMeta: 'WhatsApp Sync' },
      { title: 'Interactive 3D Capsule + Bilingual Pharmacy Bot', subtitle: 'HI/EN Switcher, Quick Replies & Store Locator Map', priceOrMeta: '3D + Bot Live' },
    ],
    whatsappAutoReply: 'नमस्ते! Madaan Medicose (Kashipur) फार्मेसी डेमो में आपका स्वागत है। OTC प्रोडक्ट्स कार्ट में जोड़ें या Prescription / Monthly Refill के लिए WhatsApp पर संपर्क करें।',
  },
  {
    id: 32,
    category: 'mobile',
    categoryLabel: 'Mobile & Accessories · Flipkart-Style & Repair',
    name: 'New Manish Mobile',
    business: 'New Manish Mobile Kashipur',
    location: 'New Sabji Mandi, Kashipur',
    tagline: 'Flipkart-Style 5G Smartphone Store, 360° 3D Preview & 1-Day Delivery',
    desc: 'फ्लिपकार्ट-स्टाइल मोबाइल व एक्सेसरीज़ स्टोर — 360° इंटरैक्टिव 3D फ़ोन स्टेज, Vivo/Samsung/iPhone/OnePlus/boAt कैटलॉग, प्राइस व डिस्काउंट सॉर्ट, COD/UPI/पिकअप बैग और 1-दिन काशीपुर डिलीवरी।',
    features: ['360° 3D Phone Stage', '20 Mobiles & Repair', '1-Day WhatsApp Delivery'],
    accentColor: '#2874f0',
    brandTheme: {
      headerBg: '#2874f0',
      buttonBg: '#fb641b',
      accentText: '#ffe500',
    },
    imageSrc: STUDIO_IMAGES.newManishMobileBanner,
    heroActionLabel: 'Shop 5G Mobiles',
    microSite: 'newmanishmobile',
    sampleItems: [
      { title: 'vivo V70 5G · S25 Ultra · iPhone 16 · OnePlus 13s', subtitle: '360° 3D Phone Preview + Full Specs & Discounts', priceOrMeta: '₹19,999 – ₹1,12,999' },
      { title: 'boAt Power Banks, Airdopes & 65W Fast Chargers', subtitle: '1-Day Kashipur Home Delivery + Store Pickup', priceOrMeta: '₹1,199 – ₹1,999' },
      { title: 'Same-Day Screen & Battery Replacement Service', subtitle: 'New Sabji Mandi, Kashipur · 60-Min Turnaround', priceOrMeta: '₹699 – ₹999' },
    ],
    whatsappAutoReply: 'नमस्ते! New Manish Mobile (New Sabji Mandi, Kashipur) में आपका स्वागत है। 5G स्मार्टफोन्स, boAt एक्सेसरीज़, रिपेयर या 1-दिन होम डिलीवरी के लिए बताएं।',
  },
  {
    id: 33,
    category: 'realestate',
    categoryLabel: 'Real Estate & Housing · Property & Plot Listing',
    name: 'Property & Plot Listing',
    business: 'Property & Plot Listing',
    location: 'Main Road, Kashipur, Uttarakhand',
    tagline: 'Buy, Sell, Rent · Verified Properties, Plots & Commercial Spaces',
    desc: 'Property & Plot Listing — Buy, Sell, Rent portal with verified 3 BHK villas, residential plots, commercial shops, live EMI calculator, and instant WhatsApp site visit scheduling.',
    features: ['Buy, Sell & Rent', 'Home Loan EMI Calculator', 'Instant Site Visit Booking'],
    accentColor: '#1e3a8a',
    brandTheme: {
      headerBg: '#0b1329',
      buttonBg: '#1e3a8a',
      accentText: '#93c5fd',
    },
    imageSrc: STUDIO_IMAGES.propertyPlotListingBanner,
    heroActionLabel: 'Explore Properties',
    microSite: 'realestate',
    sampleItems: [
      { title: 'Luxury 3 BHK Duplex Villa · Vaishali Colony', subtitle: 'RERA Approved · 1,650 sq.ft Ready to Move', priceOrMeta: '₹58.5 Lakh' },
      { title: '200 Sq. Yard Corner Residential Plot · Bazpur Rd', subtitle: '143 Registry Ready · 30ft Wide Road', priceOrMeta: '₹28.0 Lakh' },
      { title: 'Commercial Shop / Office Space · Main Market', subtitle: 'High Footfall Location · Ready Possession', priceOrMeta: '₹45.0 Lakh' },
    ],
    whatsappAutoReply: 'PROPERTY & PLOT LISTING (Buy, Sell, Rent) में आपका स्वागत है! काशीपुर में घर, प्लॉट, विला या कमर्शियल प्रॉपर्टी की साइट विज़िट और EMI जानकारी के लिए पूछें।',
  },
  {
    id: 34,
    category: 'homeservice',
    categoryLabel: 'Home Services · AC, Electrician, Plumber & Cleaning',
    name: 'Shivay HomeCare Services',
    business: 'Shivay HomeCare Kashipur',
    location: 'Kashipur, Uttarakhand',
    tagline: 'Verified Home Technicians in 60 Mins · Fixed Rate Card & WhatsApp Slot Booking',
    desc: 'होम सर्विस बुकिंग पोर्टल — AC व RO सर्विस, इलेक्ट्रिशियन, प्लंबर, सोफा व बाथरूम डीप क्लीनिंग, कारपेंटर रेट कार्ड, लाइव प्राइस एस्टिमेटर और 60-मिनट एक्सप्रेस WhatsApp बुकिंग।',
    features: ['Fixed-Rate Service Card', '60-Min Express Slot', '30-Day Service Warranty'],
    accentColor: '#0f766e',
    brandTheme: {
      headerBg: '#0f172a',
      buttonBg: '#0f766e',
      accentText: '#fbbf24',
    },
    imageSrc: STUDIO_IMAGES.shivayHomecareBanner,
    heroActionLabel: 'Book Home Technician',
    microSite: 'homeservice',
    sampleItems: [
      { title: 'Split / Window AC Foam-Jet Service', subtitle: 'Filter & Coil Wash + 30-Day Cooling Warranty', priceOrMeta: '₹499' },
      { title: 'Electrician, Plumbing & RO Full Service', subtitle: 'MCB, Fan, Tap Leak Fix & TDS Check', priceOrMeta: '₹249 – ₹399' },
      { title: 'Sofa Shampoo & Bathroom Deep Cleaning', subtitle: 'Herbal Foam & 2 Trained Cleaners Included', priceOrMeta: '₹699 – ₹899' },
    ],
    whatsappAutoReply: 'नमस्ते! Shivay HomeCare Services (Kashipur) में आपका स्वागत है। AC सर्विस, इलेक्ट्रिशियन, प्लंबर या होम क्लीनिंग के लिए अपनी सेवा और समय स्लॉट चुनें।',
  },
  {
    id: 35,
    category: 'fashion',
    categoryLabel: 'Fashion & Boutique · Yash Cloth House Showcase',
    name: 'Yash Cloth House',
    business: 'Yash Cloth House',
    location: 'Sugar Factory Road, Kashipur',
    tagline: 'Banarasi Sarees, Bridal Lehengas & Designer Suits · Front of Vaishali Colony',
    desc: 'यश क्लॉथ हाउस लाइव शोकेस — बनारसी सिल्क साड़ियां, ब्राइडल लहंगे, डिजाइनर सूट, गेंट्स फैब्रिक्स, शॉपिंग बैग और बुटीक फिटिंग अपॉइंटमेंट WhatsApp बुकिंग।',
    features: ['Saree & Lehenga Catalog', 'Shopping Bag & WhatsApp', 'Boutique Visit Booking'],
    accentColor: '#6b1d1a',
    brandTheme: {
      headerBg: '#4a1210',
      buttonBg: '#6b1d1a',
      accentText: '#f5dfb1',
    },
    imageSrc: STUDIO_IMAGES.yashClothBanner,
    heroActionLabel: 'Explore Yash Cloth',
    microSite: 'yashcloth',
    sampleItems: [
      { title: 'Banarasi Silk & Designer Georgette Sarees', subtitle: 'Festive & Wedding Collection · Pure Zari Work', priceOrMeta: '₹1,899 – ₹3,499' },
      { title: 'Bridal Heavy Embroidered Lehenga Sets', subtitle: 'Heavy Zardozi Handwork & Net Dupatta', priceOrMeta: '₹8,999' },
      { title: 'Boutique Fitting & Showroom Visit Booking', subtitle: 'Sugar Factory Road, Kashipur · Direct WhatsApp', priceOrMeta: 'Appointment' },
    ],
    whatsappAutoReply: 'नमस्ते! Yash Cloth House (Sugar Factory Road, Front of Vaishali Colony, Kashipur) में आपका स्वागत है। साड़ियां, लहंगे, सूट या फिटिंग अपॉइंटमेंट के लिए बताएं।',
  },
  {
    id: 36,
    category: 'salon',
    categoryLabel: 'Salon & Bridal · Hair, Skin, Nails & Gallery',
    name: 'Angel Salon Kashipur',
    business: 'Angel Salon Kashipur',
    location: 'Bazpur Road, Kashipur',
    tagline: 'Hair, Skin, Nails & Bridal Artistry · Live Gallery, Service Menu & Booking',
    desc: 'एंजेल सैलून काशीपुर लाइव वेबसाइट व गैलरी — हेयर कलर, केराटिन व बोटॉक्स, फेशियल, नेल एक्सटेंशन, बॉडी रिचुअल और HD/एयरब्रश ब्राइडल मेकअप पोर्टफोलियो (Bazpur Road, above Canara Bank)।',
    features: ['Live #gallery Portfolio', '6 Service Categories', 'WhatsApp Booking'],
    accentColor: '#9E1B32',
    brandTheme: {
      headerBg: '#141213',
      buttonBg: '#9E1B32',
      accentText: '#E6C98B',
    },
    imageSrc: STUDIO_IMAGES.angelSalonBanner,
    heroActionLabel: 'Open Gallery & Live Site',
    microSite: 'angelsalon',
    url: 'https://angel-salon-5mes.onrender.com/#gallery',
    sampleItems: [
      { title: 'Bridal & Engagement HD / Airbrush Make-Up', subtitle: 'Long-wear wedding artistry + saree & dupatta draping', priceOrMeta: 'Bridal Studio' },
      { title: 'Keratin, Smoothening, Botox & Highlights', subtitle: 'Hair color, texture treatments & event styling', priceOrMeta: 'Hair Care' },
      { title: 'Facial, Nail Extension & Body Rituals', subtitle: 'Luxury skin care, gel refilling & body polishing', priceOrMeta: '10 AM – 9 PM' },
    ],
    whatsappAutoReply: 'नमस्ते! Angel Salon Kashipur (Above Canara Bank, opp. Hydel Office, Bazpur Road) में आपका स्वागत है। Bridal HD/Airbrush Make-Up, Hair Keratin, Nails या Facial अपॉइंटमेंट के लिए अपनी सर्विस और तारीख बताएं। हम रोज़ 10 AM – 9 PM खुले हैं!',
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
    business: 'Shivay Since 1964',
    category: 'Heritage Dining & Table Booking',
    outcome: '0% Commission Direct Table & Takeaway Orders',
    detail: 'Heritage restaurant showcase with digital menu, family table reservations, and direct WhatsApp takeaway checkout with zero commission.',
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
    imageSrc: STUDIO_IMAGES.fitness,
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
    imageSrc: STUDIO_IMAGES.realestateVilla,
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
  {
    id: 'healthcare',
    sector: 'Healthcare',
    title: 'Clinic, Hospital & Pharmacy',
    desc: 'Appointment scheduling, prescription refill alerts and Google Maps local visibility.',
    metric: 'OPD & refill bookings',
    imageSrc: STUDIO_IMAGES.healthcare,
    accentGradient: 'linear-gradient(135deg, #0f172a 0%, #0e7490 55%, #14b8a6 100%)',
  },
  {
    id: 'salon',
    sector: "Men's Hair Studio",
    title: "The Look Hair Studio · For Men Only",
    desc: "Precision haircuts, skin fades, beard sculpting, groom packages and automated WhatsApp chair booking.",
    metric: 'Weekend slot conversions',
    imageSrc: STUDIO_IMAGES.glamourStudioBanner,
    accentGradient: 'linear-gradient(135deg, #111013 0%, #3d2c19 55%, #b8893a 100%)',
  },
  {
    id: 'homeservice',
    sector: 'Home Services',
    title: 'AC, Electrician & Cleaning Desk',
    desc: 'Fixed-rate technician portal with 60-minute express arrival booking on WhatsApp.',
    metric: 'Same-day home visits',
    imageSrc: STUDIO_IMAGES.homeServiceAc,
    accentGradient: 'linear-gradient(135deg, #0f172a 0%, #0f766e 55%, #f59e0b 100%)',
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
    recommendedDemoId: 15,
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
  if (demo.url) return demo.url;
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

