import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  FileText,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pill,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';

interface MadaanMedicoseDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

type Lang = 'hi' | 'en';
type PageId =
  | 'home'
  | 'shop'
  | 'rx'
  | 'cart'
  | 'contact'
  | 'about'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'returns';

interface ProductItem {
  id: string;
  name: string;
  cat: string;
  price: number;
  pack: string;
  icon: string;
}

interface ChatEntry {
  id: string;
  me: boolean;
  text: string;
}

const CAT_MAP: Record<string, string> = {
  '1': 'Baby',
  '2': 'Mother',
  '3': 'Homeopathy',
  '4': 'Ayurvedic',
  '5': 'OTC',
  '6': 'Vitamins',
  '7': 'First Aid',
  '8': 'Diabetes',
  '9': 'Respiratory',
  '10': 'Skin',
  '11': 'Digestive',
  '12': 'Hygiene',
  '13': 'Ortho',
};

const CATS = ['All', ...Object.values(CAT_MAP)];

const RAW_PRODUCTS = `Gentle Baby Rash Cream|1|125|50 g|👶
Tear-Free Baby Wash|1|165|200 ml|🛁
Baby Wipes|1|99|72 wipes|🧻
Baby Massage Oil|1|180|200 ml|🍼
Baby Powder|1|130|200 g|👶
Feeding Bottle|1|199|250 ml|🍼
Prenatal & Postnatal Tonic|2|210|300 ml|🤱
Nursing Care Balm|2|185|30 g|🌸
Maternity Pads|2|160|10 pads|🌺
Disposable Breast Pads|2|220|24 pads|🤱
Stretch Mark Cream|2|275|100 g|🧴
Maternity Support Belt|2|450|1 unit|🤰
Arnica Montana 30C|3|75|30 ml|🧪
Calendula Homeo Gel|3|90|25 g|🌼
Rhus Tox 30C|3|80|30 ml|🧪
Nux Vomica 30C|3|80|30 ml|⚗️
Belladonna 30C|3|80|30 ml|🧪
Homeo Cough Syrup|3|105|100 ml|🥄
Panch Tulsi Drops|4|115|30 ml|🌿
Ashwagandha Powder|4|140|100 g|🌱
Chyawanprash|4|210|500 g|🍯
Triphala Churna|4|95|100 g|🍃
Amla Juice|4|160|500 ml|🫒
Giloy Tablets|4|125|60 tablets|🌿
Paracetamol 500mg|5|32|15 tablets|💊
Oral Hydration Salts|5|28|200 g|💧
Antacid Syrup|5|110|170 ml|🥄
Pain Relief Balm|5|45|10 g|🫙
Cotton Roll|5|55|100 g|☁️
Petroleum Jelly|5|60|50 g|🫙
Vitamin C + Zinc|6|85|20 tablets|🍊
Vitamin D3 60K|6|120|4 softgels|☀️
Multivitamin Tablets|6|190|30 tablets|💊
Calcium + D3|6|130|15 tablets|🦴
Omega-3 Capsules|6|350|30 capsules|🐟
Protein Powder|6|480|400 g|🥛
Antiseptic Liquid|7|110|100 ml|🩹
Digital Thermometer|7|175|1 unit|🌡️
Adhesive Bandages|7|40|20 strips|🩹
BP Monitor|7|1450|1 unit|🩺
Gauze Bandage|7|35|1 roll|🩹
Pulse Oximeter|7|799|1 unit|🫀
Glucose Test Strips|8|540|50 strips|🩸
Karela Jamun Juice|8|195|500 ml|🍈
Sugar-Free Sweetener|8|150|300 pellets|🍬
Sterile Lancets|8|180|100 units|📍
Glucometer Kit|8|950|1 kit|📟
Diabetic Foot Cream|8|210|75 g|🦶
Steam Vaporizer|9|260|1 unit|💨
Saline Nasal Spray|9|135|20 ml|🌬️
Vapour Rub|9|95|50 g|🫁
Throat Lozenges|9|30|10 lozenges|🍋
Face Masks|9|100|50 pieces|😷
Nebulizer|9|1350|1 unit|💨
Sunscreen SPF 50|10|295|60 g|🧴
Moisture Lotion|10|240|200 ml|✨
Aloe Vera Gel|10|125|150 g|🪴
Lip Balm SPF 15|10|90|4 g|👄
Moisturising Soap|10|70|125 g|🧼
Anti-Dandruff Shampoo|10|240|100 ml|🚿
Probiotic Sachets|11|160|10 sachets|🦠
Isabgol Husk|11|150|100 g|🌾
Digestive Enzyme Syrup|11|120|200 ml|🧉
Psyllium Sachets|11|140|10 sachets|🌾
Fibre Powder|11|185|150 g|🌾
Jeera Digestive Drink|11|90|500 ml|🥤
Sensitive Toothpaste|12|95|100 g|🦷
Sanitary Pads|12|145|20 pads|🌷
Antiseptic Mouthwash|12|135|250 ml|🪥
Soft Toothbrush Pack|12|110|3 units|🦷
Hand Sanitizer|12|99|200 ml|🖐️
Tongue Cleaner|12|40|1 unit|👅
Crepe Bandage|13|105|10 cm × 4 m|🦴
Muscle & Joint Gel|13|120|30 g|💪
Knee Support Cap|13|260|1 pair|🦵
Hot Water Bag|13|230|1 unit|♨️
Wrist Support|13|150|1 unit|✋
Cervical Collar|13|290|1 unit|🦴`;

const PRODUCTS: ProductItem[] = RAW_PRODUCTS.split('\n').map((line, idx) => {
  const [name, catKey, price, pack, icon] = line.split('|');
  return {
    id: String(idx + 1),
    name,
    cat: CAT_MAP[catKey] || 'OTC',
    price: Number(price),
    pack,
    icon,
  };
});

const I18N = {
  hi: {
    search_ph: 'Medicine या product खोजें',
    nav_home: 'Home',
    nav_shop: 'Products',
    nav_rx: 'Prescription & Refill',
    nav_cart: 'Enquiry Cart',
    nav_contact: 'Contact Us',
    nav_about: 'About Us',
    nav_faq: 'FAQ',
    nav_privacy: 'Privacy Policy',
    nav_terms: 'Terms',
    nav_disclaimer: 'Disclaimer',
    nav_returns: 'Return Policy',
    hero_title: 'आपकी सेहत का भरोसेमंद साथी',
    hero_sub:
      'काशीपुर (उत्तराखंड) की pharmacy demo। OTC और wellness items चुनें, या prescription / monthly refill के लिए WhatsApp पर enquiry भेजें।',
    hero_badge: 'Demo Catalogue · Stock & Price Shop Confirm Karegi',
    drag_hint: 'Drag to spin (3D preview)',
    shop_h2: 'Products (OTC & Wellness Demo)',
    shop_note: 'Schedule H / H1 prescription medicines सीधे cart में नहीं जोड़ी जातीं; उनके लिए ',
    rx_link: 'Prescription & Refill',
    shop_note_end: ' section का उपयोग करें।',
    cart_h2: 'Enquiry Cart',
    name_ph: 'आपका नाम',
    phone_ph: '10-digit मोबाइल (जैसे 9876543210)',
    send_wa: 'WhatsApp पर भेजें',
    rx_h2: 'Prescription, Delivery और Monthly Refill',
    srv_rx: 'Prescription',
    srv_del: 'Home delivery',
    srv_ref: 'Monthly refill',
    pin_ph: '6-digit Pincode (Kashipur / delivery के लिए)',
    details_ph: 'पता, medicine का नाम, refill cycle या पसंदीदा समय',
    rx_photo: 'पर्ची की फोटो (केवल preview)',
    rx_note:
      'फोटो server या WhatsApp URL में auto-upload नहीं होती; WhatsApp खुलने पर manually attach करें। Registered doctor की valid prescription आवश्यक है।',
    send_enq: 'Enquiry भेजें',
    contact_h2: 'Contact Us',
    addr_line: 'Kashipur, District Udham Singh Nagar, Uttarakhand',
    meta_line:
      'समय: दुकान से confirm करें · Drug Licence No.: Live launch से पहले दर्ज करें · Pharmacist: Registered Pharmacist विवरण दर्ज करें',
    directions: 'दिशा देखें',
    call_demo: 'Call (Demo)',
    msg_ph: 'आपका संदेश',
    about_p:
      'Madaan Medicose, Kashipur की pharmacy का portfolio demo है। यहाँ OTC और wellness products देखकर WhatsApp पर enquiry भेजी जा सकती है। यह direct e-commerce checkout या medical consultation portal नहीं है।',
    faq_q1: 'Enquiry और refill कैसे करें?',
    faq_a1:
      'Products से item add करके Cart से enquiry भेजें, या नियमित दवाओं के लिए Prescription & Refill section से विवरण भेजें।',
    faq_q2: 'Home delivery उपलब्ध है?',
    faq_a2:
      'Prescription & Refill में "Home delivery" चुनकर pincode और पता भेजें। उपलब्धता व शुल्क दुकान confirm करेगी।',
    faq_q3: 'Prescription medicines के क्या नियम हैं?',
    faq_a3:
      'Prescription दवाएं registered medical practitioner के वैध नुस्खे और pharmacist verification के बाद ही दी जाती हैं।',
    services_h2: 'Hamari Services',
    services_p:
      'Kashipur के ग्राहकों के लिए OTC essentials, prescription support और monthly refill enquiry की सुविधा (demo)।',
    privacy_p:
      'Form में दर्ज जानकारी (नाम, मोबाइल, pincode, पता या संदेश) इस static demo के server पर store नहीं होती। Submit करने पर WhatsApp message तैयार होता है। पर्ची की image file browser से upload नहीं होती।',
    terms_p:
      'यह portfolio demo है। Enquiry भेजने से order या stock lock नहीं होता। अंतिम कीमत, उपलब्धता और delivery दुकान confirm करती है। Scheduled medicines के लिए वैध prescription और pharmacist review अनिवार्य है।',
    disclaimer_p:
      'यहाँ दी गई जानकारी और chatbot उत्तर medical सलाह नहीं हैं। किसी भी दवा या खुराक के लिए doctor या pharmacist से परामर्श लें। Emergency में 112 पर कॉल करें। सभी नाम, कीमतें और stock जानकारी demo है।',
    returns_h2: 'Return Policy (Draft)',
    returns_p:
      'Return या exchange के नियम दुकान से confirm करें। Live करने से पहले यहाँ store की वास्तविक return/expiry policy दर्ज करें।',
    footer_main:
      'Portfolio demo। कोई भी दवा लेने से पहले doctor या pharmacist से सलाह लें। Emergency: 112',
    bar_shop: 'Shop',
    bar_rx: 'Prescription',
    bar_cart: 'Cart',
    bot_btn: 'Enquiry',
    ask_ph: 'Sawal likhein',
    send: 'Send',
    added: 'Cart में जोड़ा गया',
    need_item: 'पहले cart में item जोड़ें',
    bad_phone: 'कृपया मान्य 10-digit मोबाइल नंबर लिखें',
    bad_pin: 'कृपया मान्य 6-digit pincode लिखें',
    empty_cart: 'Cart खाली है। Products से items जोड़ें।',
    no_match: 'कुछ नहीं मिला। दूसरा शब्द या category चुनें।',
    demo_total: 'Demo total: ₹',
    add_btn: 'Add',
    bot_greet: 'Namaste! Product, delivery, refill, parchi या timing के बारे में पूछें।',
    quick: ['Delivery', 'Monthly refill', 'Prescription', 'Baby wash price'],
  },
  en: {
    search_ph: 'Search medicines or wellness products',
    nav_home: 'Home',
    nav_shop: 'Products',
    nav_rx: 'Prescription & Refill',
    nav_cart: 'Enquiry Cart',
    nav_contact: 'Contact Us',
    nav_about: 'About Us',
    nav_faq: 'FAQ',
    nav_privacy: 'Privacy Policy',
    nav_terms: 'Terms',
    nav_disclaimer: 'Disclaimer',
    nav_returns: 'Return Policy',
    hero_title: 'Your Trusted Health Companion',
    hero_sub:
      'Pharmacy demo for Kashipur, Uttarakhand. Pick OTC & wellness items or send a WhatsApp enquiry for prescriptions & monthly refills.',
    hero_badge: 'Demo Catalogue · Stock & Price Confirmed by Shop',
    drag_hint: 'Drag to spin (3D preview)',
    shop_h2: 'Products (OTC & Wellness Demo)',
    shop_note: 'Schedule H / H1 prescription drugs are not added directly to the cart; please use ',
    rx_link: 'Prescription & Refill',
    shop_note_end: ' instead.',
    cart_h2: 'Enquiry Cart',
    name_ph: 'Your name',
    phone_ph: '10-digit mobile (e.g. 9876543210)',
    send_wa: 'Send on WhatsApp',
    rx_h2: 'Prescription, Delivery & Monthly Refill',
    srv_rx: 'Prescription',
    srv_del: 'Home delivery',
    srv_ref: 'Monthly refill',
    pin_ph: '6-digit Pincode (for Kashipur / delivery)',
    details_ph: 'Address, medicine names, refill cycle or preferred timing',
    rx_photo: 'Prescription photo (preview only)',
    rx_note:
      'Photos are not uploaded to a server or WhatsApp link; attach them manually in WhatsApp. A valid prescription from a registered doctor is required.',
    send_enq: 'Send Enquiry',
    contact_h2: 'Contact Us',
    addr_line: 'Kashipur, District Udham Singh Nagar, Uttarakhand',
    meta_line:
      'Hours: Confirm with store · Drug Licence No.: Add before go-live · Pharmacist: Add registered pharmacist details',
    directions: 'Get Directions',
    call_demo: 'Call (Demo)',
    msg_ph: 'Your message',
    about_p:
      'Portfolio demo for Madaan Medicose in Kashipur. Browse OTC and wellness items and send an enquiry on WhatsApp. Not a direct checkout or medical advice service.',
    faq_q1: 'How do I enquire or request a refill?',
    faq_a1:
      'Add items from Products and send from Cart, or use Prescription & Refill for regular medication refills.',
    faq_q2: 'Is home delivery available?',
    faq_a2:
      'Select "Home delivery" under Prescription & Refill with your pincode and address. The shop will confirm availability and charges.',
    faq_q3: 'What are the rules for prescription medicines?',
    faq_a3:
      'Prescription medicines require a valid prescription from a registered medical practitioner and pharmacist review.',
    services_h2: 'Our Services',
    services_p:
      'OTC essentials, prescription support, and monthly refill enquiries for Kashipur customers (demo).',
    privacy_p:
      'Details entered in forms (name, mobile, pincode, address, or message) are not stored on this static demo server. Submitting prepares a WhatsApp message, and prescription images are not uploaded.',
    terms_p:
      'This is a portfolio demo. Sending an enquiry does not confirm an order or lock stock. Final prices, availability, and delivery are confirmed by the store. Scheduled medicines require a valid prescription and pharmacist check.',
    disclaimer_p:
      'Information on this site and chatbot replies are not medical advice. Consult a doctor or pharmacist before taking any medicine or dose. Call 112 in an emergency. All names, prices, and stock notes are for demo purposes.',
    returns_h2: 'Return Policy (Draft)',
    returns_p:
      'Confirm return or exchange terms with the store. Add the store’s actual return and expiry policy here before going live.',
    footer_main:
      'Portfolio demo. Always consult a doctor or pharmacist before taking medicine. Emergency: 112',
    bar_shop: 'Shop',
    bar_rx: 'Prescription',
    bar_cart: 'Cart',
    bot_btn: 'Enquiry',
    ask_ph: 'Ask a question',
    send: 'Send',
    added: 'Added to cart',
    need_item: 'Add an item to cart first',
    bad_phone: 'Please enter a valid 10-digit mobile number',
    bad_pin: 'Please enter a valid 6-digit pincode',
    empty_cart: 'Your cart is empty. Add items from Products.',
    no_match: 'No matching items. Try another keyword or category.',
    demo_total: 'Demo total: ₹',
    add_btn: 'Add',
    bot_greet: 'Hello! Ask about products, delivery, refills, prescriptions, or store hours.',
    quick: ['Delivery', 'Monthly refill', 'Prescription', 'Baby wash price'],
  },
} as const;

function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `+91${digits.slice(1)}`;
  return null;
}

export function MadaanMedicoseDemoSite({ onSubmitToBot }: MadaanMedicoseDemoSiteProps) {
  const [lang, setLang] = useState<Lang>('hi');
  const [page, setPage] = useState<PageId>('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCat, setActiveCat] = useState('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [toastMsg, setToastMsg] = useState('');

  // Form states
  const [cartName, setCartName] = useState('');
  const [cartPhone, setCartPhone] = useState('');

  const [rxService, setRxService] = useState('Prescription');
  const [rxName, setRxName] = useState('');
  const [rxPhone, setRxPhone] = useState('');
  const [rxPin, setRxPin] = useState('');
  const [rxDetails, setRxDetails] = useState('');
  const [rxPreviewUrl, setRxPreviewUrl] = useState<string | null>(null);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  // Floating bot drawer state
  const [botOpen, setBotOpen] = useState(false);
  const [botInput, setBotInput] = useState('');
  const [botLogs, setBotLogs] = useState<ChatEntry[]>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const botLogRef = useRef<HTMLDivElement>(null);

  const tr = I18N[lang];

  function showToast(msg: string) {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 2500);
  }

  // Three.js 3D Capsule Hero Stage
  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.z = 6;

    scene.add(new THREE.AmbientLight(0xcffafe, 0.85));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const makeMat = (color: number) => {
      const m = new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.15 });
      materials.push(m);
      return m;
    };

    const makeCapsule = (colorA: number, colorB: number) => {
      const group = new THREE.Group();
      const halves: [number, number][] = [
        [-1, colorA],
        [1, colorB],
      ];
      halves.forEach(([dir, col]) => {
        const m = makeMat(col);
        const cylGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.9, 32);
        const capGeo = new THREE.SphereGeometry(0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
        geometries.push(cylGeo, capGeo);

        const tube = new THREE.Mesh(cylGeo, m);
        tube.rotation.z = Math.PI / 2;
        tube.position.x = 0.45 * dir;

        const cap = new THREE.Mesh(capGeo, m);
        cap.rotation.z = (-dir * Math.PI) / 2;
        cap.position.x = 0.9 * dir;

        group.add(tube, cap);
      });
      scene.add(group);
      return group;
    };

    const mainCapsule = makeCapsule(0x24aeb1, 0xffffff);
    mainCapsule.rotation.z = -0.5;

    const ringGeo = new THREE.TorusGeometry(2, 0.03, 12, 90);
    geometries.push(ringGeo);
    const ring = new THREE.Mesh(ringGeo, makeMat(0x67e8f9));
    ring.rotation.x = 1.2;
    scene.add(ring);

    const miniCoords: [number, number][] = [
      [-2.2, 1.2],
      [2.1, -1.1],
      [-1.8, -1.4],
      [2, 1.4],
    ];
    const miniPills = miniCoords.map(([x, y]) => {
      const p = makeCapsule(0xfbbf24, 0x24aeb1);
      p.scale.setScalar(0.22);
      p.position.set(x, y, -0.5);
      return p;
    });

    let dragX: number | null = null;
    let spinOffset = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragX = e.clientX;
      container.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (dragX !== null) {
        spinOffset += (e.clientX - dragX) * 0.012;
        dragX = e.clientX;
        if (prefersReducedMotion) renderFrame(0);
      }
    };
    const onPointerUp = () => {
      dragX = null;
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    const renderFrame = (timeSec: number) => {
      mainCapsule.rotation.y = spinOffset + timeSec * 0.6;
      ring.rotation.z = timeSec * 0.3;
      miniPills.forEach((p, i) => {
        p.rotation.set(timeSec + i, timeSec * 0.7, i);
        p.position.z = Math.sin(timeSec + i) * 0.6;
      });
      renderer.render(scene, camera);
    };

    const syncSize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = w < 380 ? 7 : 6;
      camera.updateProjectionMatrix();
      renderFrame(0);
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(container);
    syncSize();

    let rafId = 0;
    const start = performance.now();
    if (!prefersReducedMotion) {
      const tick = (now: number) => {
        renderFrame((now - start) / 1000);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [page]);

  useEffect(() => {
    return () => {
      if (rxPreviewUrl) URL.revokeObjectURL(rxPreviewUrl);
    };
  }, [rxPreviewUrl]);

  useEffect(() => {
    if (botLogRef.current) {
      botLogRef.current.scrollTop = botLogRef.current.scrollHeight;
    }
  }, [botLogs]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (activeCat === 'All' || p.cat === activeCat) &&
        `${p.name} ${p.cat} ${p.pack}`.toLowerCase().includes(q)
    );
  }, [activeCat, searchQuery]);

  const cartItems = useMemo(() => PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0), [cart]);
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0),
    [cartItems, cart]
  );
  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  function addToCart(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    showToast(tr.added);
  }

  function stepCart(id: string, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) {
        delete copy[id];
      } else {
        copy[id] = nextQty;
      }
      return copy;
    });
  }

  function navigateTo(nextPage: PageId) {
    setPage(nextPage);
    setMenuOpen(false);
  }

  function handleCartSubmit(e: FormEvent) {
    e.preventDefault();
    if (cartItems.length === 0) {
      showToast(tr.need_item);
      return;
    }
    const norm = normalizePhone(cartPhone);
    if (!norm) {
      showToast(tr.bad_phone);
      return;
    }
    const lines = [
      `*Madaan Medicose: Cart Enquiry (Demo)*`,
      `नाम: ${cartName.trim()}`,
      `मोबाइल: ${norm}`,
      ...cartItems.map((p) => `• ${p.name} (${p.pack}) × ${cart[p.id]}`),
      `Demo total: ₹${cartTotal}`,
    ];
    onSubmitToBot(lines.join('\n'), cartName.trim(), `Cart (${cartCount} items · ₹${cartTotal})`);
    showToast('Enquiry synced to WhatsApp!');
  }

  function handleRxSubmit(e: FormEvent) {
    e.preventDefault();
    const norm = normalizePhone(rxPhone);
    if (!norm) {
      showToast(tr.bad_phone);
      return;
    }
    const pin = rxPin.trim();
    if (pin && !/^[1-9][0-9]{5}$/.test(pin)) {
      showToast(tr.bad_pin);
      return;
    }
    const lines = [
      `*Madaan Medicose: Service Enquiry (Demo)*`,
      `सेवा: ${rxService}`,
      `नाम: ${rxName.trim()}`,
      `मोबाइल: ${norm}`,
      ...(pin ? [`Pincode: ${pin}`] : []),
      ...(rxDetails.trim() ? [`विवरण: ${rxDetails.trim()}`] : []),
    ];
    onSubmitToBot(lines.join('\n'), rxName.trim(), `${rxService} Enquiry`);
    showToast('Prescription/Refill enquiry ready!');
  }

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    const norm = normalizePhone(contactPhone);
    if (!norm) {
      showToast(tr.bad_phone);
      return;
    }
    const lines = [
      `*Madaan Medicose: Contact Enquiry (Demo)*`,
      `नाम: ${contactName.trim()}`,
      `मोबाइल: ${norm}`,
      `संदेश: ${contactMsg.trim()}`,
    ];
    onSubmitToBot(lines.join('\n'), contactName.trim(), 'Pharmacy Contact Message');
    showToast('Message synced to WhatsApp!');
  }

  function handleRxFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (rxPreviewUrl) {
      URL.revokeObjectURL(rxPreviewUrl);
    }
    if (file) {
      setRxPreviewUrl(URL.createObjectURL(file));
    } else {
      setRxPreviewUrl(null);
    }
  }

  function computeBotReply(q: string): string {
    const ql = q.toLowerCase();
    const en = lang === 'en';
    if (/emergency|saans|chest|seene|behosh|बेहोश|सांस|सीने/.test(ql)) {
      return en
        ? 'This may be an emergency. Call 112 immediately or visit the nearest hospital.'
        : 'यह emergency हो सकती है। तुरंत 112 पर कॉल करें या नज़दीकी hospital जाएं।';
    }
    if (/dose|dosage|khurak|bukhar|fever|dard|pain|khansi|cough|बुखार|दर्द|खांसी/.test(ql)) {
      return en
        ? 'I cannot advise on medicines or dosage. Please consult a doctor or pharmacist.'
        : 'दवा या खुराक की सलाह मैं नहीं दे सकता। Doctor या pharmacist से पूछें।';
    }
    if (/refill|monthly/.test(ql)) {
      return en
        ? 'Select "Monthly refill" under Prescription & Refill with your details.'
        : 'Monthly refill के लिए Prescription & Refill section में "Monthly refill" चुनकर विवरण भेजें।';
    }
    if (/deliver|डिलीवरी/.test(ql)) {
      return en
        ? 'Select "Home delivery" under Prescription & Refill and share your pincode.'
        : 'Delivery के लिए Prescription & Refill में "Home delivery" चुनें और pincode भेजें।';
    }
    if (/presc|parchi|पर्ची/.test(ql)) {
      return en
        ? 'Submit from Prescription & Refill, then attach your prescription photo in WhatsApp.'
        : 'Prescription & Refill से enquiry भेजें, फिर WhatsApp में पर्ची की फोटो attach करें।';
    }
    if (/time|timing|address|kahan|location|समय|पता|licence|license/.test(ql)) {
      return en
        ? 'Kashipur, Uttarakhand (demo). Confirm timings and licence details with the shop.'
        : 'Kashipur, Uttarakhand (demo)। Timing और licence विवरण दुकान से confirm करें।';
    }

    const words = ql
      .split(/\s+/)
      .filter((w) => w.length > 2 && !['price', 'hai', 'kya', 'the', 'for', 'chahiye', 'rate'].includes(w));
    const found = PRODUCTS.filter((p) => words.some((w) => p.name.toLowerCase().includes(w))).slice(0, 4);
    if (found.length > 0) {
      return (
        found.map((p) => `${p.name} (${p.pack}): ₹${p.price} demo`).join('\n') +
        (en ? '\nConfirm stock with the shop.' : '\nStock दुकान से confirm करें।')
      );
    }

    const catMatch = CATS.slice(1).find((c) => ql.includes(c.toLowerCase()));
    if (catMatch) {
      return (
        `${catMatch} category:\n` +
        PRODUCTS.filter((p) => p.cat === catMatch)
          .slice(0, 6)
          .map((p) => `• ${p.name}: ₹${p.price} demo`)
          .join('\n') +
        (en ? '\nConfirm stock with the shop.' : '\nStock दुकान से confirm करें।')
      );
    }

    return en
      ? 'I did not understand that. Type a product name or check Contact Us.'
      : 'यह मुझे समझ नहीं आया। Product का नाम लिखें, या Contact Us से संपर्क करें।';
  }

  function askBot(q: string) {
    const clean = q.trim();
    if (!clean) return;
    const answer = computeBotReply(clean);
    setBotLogs((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, me: true, text: clean },
      { id: `b-${Date.now() + 1}`, me: false, text: answer },
    ]);
  }

  function toggleBot() {
    setBotOpen((prev) => {
      const next = !prev;
      if (next && botLogs.length === 0) {
        setBotLogs([{ id: 'greet', me: false, text: tr.bot_greet }]);
      }
      return next;
    });
  }

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: tr.nav_home },
    { id: 'shop', label: tr.nav_shop },
    { id: 'rx', label: tr.nav_rx },
    { id: 'cart', label: tr.nav_cart },
    { id: 'contact', label: tr.nav_contact },
    { id: 'about', label: tr.nav_about },
    { id: 'faq', label: tr.nav_faq },
    { id: 'privacy', label: tr.nav_privacy },
    { id: 'terms', label: tr.nav_terms },
    { id: 'disclaimer', label: tr.nav_disclaimer },
    { id: 'returns', label: tr.nav_returns },
  ];

  return (
    <div className="relative min-h-[640px] bg-[#eef6f6] pb-20 text-[#0a1c22]">
      {/* Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#0a1c22] px-4 py-2 text-xs font-semibold text-white shadow-xl"
        >
          {toastMsg}
        </div>
      )}

      {/* Top Sticky Pharmacy Bar */}
      <header className="sticky top-0 z-20 bg-white px-4 py-2.5 shadow-md">
        <div className="mx-auto max-w-5xl">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle pharmacy menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#24aeb1] text-[#0a1c22] shadow-[0_3px_0_#157779] md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-[#0a1c22]">
                <Pill className="h-5 w-5 text-[#157779]" aria-hidden="true" />
                <span>Madaan Medicose</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'hi' ? 'en' : 'hi'))}
              className="rounded-xl bg-[#dff3f3] px-3 py-1.5 text-xs font-bold text-[#0a1c22] shadow-[0_3px_0_#a9d8d8] hover:bg-[#cdecec]"
            >
              {lang === 'hi' ? 'English' : 'हिन्दी'}
            </button>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#52696e]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (page !== 'shop') setPage('shop');
              }}
              placeholder={tr.search_ph}
              aria-label="Search medicines"
              className="w-full rounded-xl border border-[#cfdede] bg-white py-2 pr-3 pl-9 text-sm text-[#0a1c22] placeholder-[#52696e] outline-none focus:border-[#24aeb1]"
            />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl">
        {/* Desktop Sidebar / Mobile Drawer Navigation */}
        <aside
          className={`${
            menuOpen ? 'fixed inset-y-0 left-0 z-40 flex w-60 shadow-2xl' : 'hidden'
          } md:block md:w-52 shrink-0 border-r border-[#d5e7e7] bg-white p-3`}
        >
          {menuOpen && (
            <div className="mb-2 flex items-center justify-between md:hidden">
              <span className="text-xs font-bold text-[#157779]">Madaan Medicose</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg p-1 text-[#0a1c22]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          <nav className="flex flex-col gap-1" aria-label="Pharmacy sections">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                    active
                      ? 'border-l-4 border-[#24aeb1] bg-[#e7f6f6] text-[#157779]'
                      : 'text-[#0a1c22] hover:bg-[#eef6f6]'
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  {item.id === 'cart' && cartCount > 0 && (
                    <span className="rounded-full bg-[#24aeb1] px-1.5 py-0.5 text-[10px] font-bold text-[#0a1c22]">
                      {cartCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Workspace */}
        <div className="min-w-0 flex-1">
          {/* HOME PAGE */}
          {page === 'home' && (
            <>
              <section
                className="px-5 py-7 text-white"
                style={{ background: 'linear-gradient(135deg, #178b8e, #0a1c22)' }}
              >
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                  <div>
                    <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                      {tr.hero_title}
                    </h1>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#e2f7f7]">{tr.hero_sub}</p>
                    <span className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium">
                      {tr.hero_badge}
                    </span>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('shop')}
                        className="rounded-xl bg-[#24aeb1] px-4 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                      >
                        {tr.nav_shop} (78)
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('rx')}
                        className="rounded-xl bg-white/15 px-4 py-2 text-xs font-bold text-white hover:bg-white/25"
                      >
                        {tr.nav_rx}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Three.js 3D Capsule Stage */}
                  <div className="flex flex-col items-center">
                    <div
                      ref={stageRef}
                      role="img"
                      aria-label="Interactive 3D rotating medicine capsule"
                      className="h-56 w-full cursor-grab touch-pan-y active:cursor-grabbing"
                    />
                    <small className="mt-1 text-xs text-[#d6f5f5]">{tr.drag_hint}</small>
                  </div>
                </div>
              </section>

              <div className="p-4 sm:p-6">
                <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                  <h2 className="text-lg font-extrabold text-[#0a1c22]">{tr.services_h2}</h2>
                  <p className="mt-1 text-sm text-[#52696e]">{tr.services_p}</p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigateTo('shop')}
                      className="rounded-xl bg-[#24aeb1] px-4 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                    >
                      {tr.nav_shop}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('rx')}
                      className="rounded-xl bg-[#24aeb1] px-4 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                    >
                      {tr.nav_rx}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('contact')}
                      className="rounded-xl bg-[#24aeb1] px-4 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                    >
                      {tr.nav_contact}
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}

          {/* SHOP PAGE (78 Products + 13 Category Chips) */}
          {page === 'shop' && (
            <div className="p-4 sm:p-6">
              <h2 className="text-xl font-extrabold text-[#0a1c22]">{tr.shop_h2}</h2>
              <p className="mt-1 mb-4 text-xs text-[#52696e]">
                {tr.shop_note}
                <button
                  type="button"
                  onClick={() => navigateTo('rx')}
                  className="font-bold text-[#157779] underline"
                >
                  {tr.rx_link}
                </button>
                {tr.shop_note_end}
              </p>

              {/* Category Chips */}
              <div className="mb-5 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                {CATS.map((c) => {
                  const pressed = activeCat === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setActiveCat(c)}
                      className={`rounded-xl px-2 py-2 text-xs font-bold transition ${
                        pressed
                          ? 'bg-[#0a1c22] text-white shadow-[0_3px_0_#24aeb1]'
                          : 'bg-[#dff3f3] text-[#0a1c22] shadow-[0_3px_0_#a9d8d8] hover:bg-[#cdecec]'
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>

              {/* Product Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {filteredProducts.map((p) => (
                    <article
                      key={p.id}
                      className="flex flex-col gap-1.5 rounded-2xl bg-white p-3.5 shadow-[0_6px_0_#c8dede] transition hover:-translate-y-0.5"
                    >
                      <div className="py-1 text-center text-4xl">{p.icon}</div>
                      <h3 className="flex-1 text-xs font-bold text-[#0a1c22]">{p.name}</h3>
                      <small className="text-[11px] text-[#52696e]">
                        {p.cat} · {p.pack} · demo
                      </small>
                      <b className="text-sm font-extrabold text-[#0a1c22]">₹{p.price}</b>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id)}
                        className="mt-1 rounded-xl bg-[#24aeb1] py-2 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779] active:translate-y-0.5"
                      >
                        {tr.add_btn}
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl bg-white p-6 text-center text-sm text-[#52696e]">
                  {tr.no_match}
                </p>
              )}
            </div>
          )}

          {/* ENQUIRY CART PAGE */}
          {page === 'cart' && (
            <div className="p-4 sm:p-6">
              <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="mb-3 text-xl font-extrabold text-[#0a1c22]">{tr.cart_h2}</h2>

                {cartItems.length > 0 ? (
                  <div className="divide-y divide-[#e1ecec]">
                    {cartItems.map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-2 py-2.5">
                        <div className="text-xs">
                          <p className="font-bold text-[#0a1c22]">
                            {p.icon} {p.name}
                          </p>
                          <p className="text-[#52696e]">
                            ₹{p.price} × {cart[p.id]}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => stepCart(p.id, -1)}
                            aria-label="Decrease quantity"
                            className="h-8 w-8 rounded-lg bg-[#dff3f3] font-bold text-[#0a1c22]"
                          >
                            −
                          </button>
                          <button
                            type="button"
                            onClick={() => stepCart(p.id, 1)}
                            aria-label="Increase quantity"
                            className="h-8 w-8 rounded-lg bg-[#24aeb1] font-bold text-[#0a1c22]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="py-3 text-sm text-[#52696e]">{tr.empty_cart}</p>
                )}

                <h3 className="mt-4 mb-3 text-base font-extrabold text-[#157779]">
                  {tr.demo_total}
                  {cartTotal}
                </h3>

                <form onSubmit={handleCartSubmit} className="space-y-2.5">
                  <input
                    required
                    value={cartName}
                    onChange={(e) => setCartName(e.target.value)}
                    placeholder={tr.name_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <input
                    required
                    type="tel"
                    value={cartPhone}
                    onChange={(e) => setCartPhone(e.target.value)}
                    placeholder={tr.phone_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#24aeb1] py-2.5 text-sm font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                  >
                    {tr.send_wa}
                  </button>
                </form>
              </section>
            </div>
          )}

          {/* PRESCRIPTION & REFILL PAGE */}
          {page === 'rx' && (
            <div className="p-4 sm:p-6">
              <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="mb-3 text-xl font-extrabold text-[#0a1c22]">{tr.rx_h2}</h2>
                <form onSubmit={handleRxSubmit} className="space-y-2.5">
                  <select
                    value={rxService}
                    onChange={(e) => setRxService(e.target.value)}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  >
                    <option value="Prescription">{tr.srv_rx}</option>
                    <option value="Home delivery">{tr.srv_del}</option>
                    <option value="Monthly refill">{tr.srv_ref}</option>
                  </select>
                  <input
                    required
                    value={rxName}
                    onChange={(e) => setRxName(e.target.value)}
                    placeholder={tr.name_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <input
                    required
                    type="tel"
                    value={rxPhone}
                    onChange={(e) => setRxPhone(e.target.value)}
                    placeholder={tr.phone_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <input
                    inputMode="numeric"
                    value={rxPin}
                    onChange={(e) => setRxPin(e.target.value)}
                    placeholder={tr.pin_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <textarea
                    rows={3}
                    value={rxDetails}
                    onChange={(e) => setRxDetails(e.target.value)}
                    placeholder={tr.details_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <label className="block text-xs font-semibold text-[#0a1c22]">
                    <span className="mb-1 block">{tr.rx_photo}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleRxFileChange}
                      className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2 text-xs"
                    />
                  </label>
                  {rxPreviewUrl && (
                    <img
                      src={rxPreviewUrl}
                      alt="Prescription preview"
                      className="max-h-44 rounded-xl border border-[#cfdede] object-contain"
                    />
                  )}
                  <p className="text-[11px] text-[#52696e]">{tr.rx_note}</p>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#24aeb1] py-2.5 text-sm font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                  >
                    {tr.send_enq}
                  </button>
                </form>
              </section>
            </div>
          )}

          {/* CONTACT US PAGE */}
          {page === 'contact' && (
            <div className="p-4 sm:p-6">
              <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="mb-2 text-xl font-extrabold text-[#0a1c22]">{tr.contact_h2}</h2>
                <p className="text-xs leading-relaxed text-[#0a1c22]">
                  <strong>Madaan Medicose (Demo)</strong>
                  <br />
                  {tr.addr_line}
                  <br />
                  <span className="text-[#52696e]">{tr.meta_line}</span>
                </p>

                <iframe
                  title="Madaan Medicose Kashipur map"
                  loading="lazy"
                  src="https://maps.google.com/maps?q=Madaan%20Medicose%20Kashipur&output=embed"
                  className="my-3.5 h-56 w-full rounded-xl border-0"
                />

                <div className="mb-4 flex flex-wrap gap-2">
                  <a
                    href="https://maps.google.com/?q=Madaan+Medicose+Kashipur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#24aeb1] px-3.5 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_3px_0_#157779]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{tr.directions}</span>
                  </a>
                  <a
                    href="tel:+919876543210"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#24aeb1] px-3.5 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_3px_0_#157779]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{tr.call_demo}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => navigateTo('rx')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#dff3f3] px-3.5 py-2 text-xs font-bold text-[#0a1c22] shadow-[0_3px_0_#a9d8d8]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{tr.nav_rx}</span>
                  </button>
                </div>

                <form onSubmit={handleContactSubmit} className="space-y-2.5">
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={tr.name_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <input
                    required
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder={tr.phone_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <textarea
                    required
                    rows={3}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder={tr.msg_ph}
                    className="w-full rounded-xl border border-[#cfdede] bg-white px-3 py-2.5 text-sm text-[#0a1c22]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#24aeb1] py-2.5 text-sm font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
                  >
                    {tr.send_wa}
                  </button>
                </form>
              </section>
            </div>
          )}

          {/* ABOUT / FAQ / LEGAL STATIC PAGES */}
          {page === 'about' && (
            <div className="p-4 sm:p-6">
              <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="mb-2 text-xl font-extrabold text-[#0a1c22]">{tr.nav_about}</h2>
                <p className="text-sm text-[#0a1c22]">{tr.about_p}</p>
              </section>
            </div>
          )}

          {page === 'faq' && (
            <div className="p-4 sm:p-6">
              <section className="space-y-3 rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="text-xl font-extrabold text-[#0a1c22]">{tr.nav_faq}</h2>
                <div>
                  <h3 className="text-sm font-bold text-[#157779]">{tr.faq_q1}</h3>
                  <p className="text-xs text-[#0a1c22]">{tr.faq_a1}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#157779]">{tr.faq_q2}</h3>
                  <p className="text-xs text-[#0a1c22]">{tr.faq_a2}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#157779]">{tr.faq_q3}</h3>
                  <p className="text-xs text-[#0a1c22]">{tr.faq_a3}</p>
                </div>
              </section>
            </div>
          )}

          {(page === 'privacy' || page === 'terms' || page === 'disclaimer' || page === 'returns') && (
            <div className="p-4 sm:p-6">
              <section className="rounded-2xl bg-white p-5 shadow-[0_6px_0_#c8dede]">
                <h2 className="mb-2 text-xl font-extrabold text-[#0a1c22]">
                  {page === 'privacy'
                    ? tr.nav_privacy
                    : page === 'terms'
                    ? tr.nav_terms
                    : page === 'disclaimer'
                    ? tr.nav_disclaimer
                    : tr.returns_h2}
                </h2>
                <p className="text-sm text-[#0a1c22]">
                  {page === 'privacy'
                    ? tr.privacy_p
                    : page === 'terms'
                    ? tr.terms_p
                    : page === 'disclaimer'
                    ? tr.disclaimer_p
                    : tr.returns_p}
                </p>
              </section>
            </div>
          )}

          {/* Footer */}
          <footer className="px-4 py-5 text-center text-[11px] text-[#52696e]">
            <p>{tr.footer_main}</p>
            <div className="mt-1 flex flex-wrap justify-center gap-2">
              {(['faq', 'privacy', 'terms', 'disclaimer', 'returns'] as PageId[]).map((pid) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => navigateTo(pid)}
                  className="underline hover:text-[#0a1c22]"
                >
                  {pid}
                </button>
              ))}
            </div>
          </footer>
        </div>
      </div>

      {/* Bottom Quick Action Bar + Floating Enquiry Chatbot */}
      <div className="sticky bottom-3 z-20 mx-auto flex max-w-md items-center gap-2 px-3">
        <button
          type="button"
          onClick={() => navigateTo('shop')}
          className="flex-1 rounded-xl bg-[#24aeb1] py-2.5 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
        >
          {tr.bar_shop}
        </button>
        <button
          type="button"
          onClick={() => navigateTo('rx')}
          className="flex-1 rounded-xl bg-[#24aeb1] py-2.5 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
        >
          {tr.bar_rx}
        </button>
        <button
          type="button"
          onClick={() => navigateTo('cart')}
          className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#24aeb1] py-2.5 text-xs font-bold text-[#0a1c22] shadow-[0_4px_0_#157779]"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          <span>
            {tr.bar_cart} ({cartCount})
          </span>
        </button>
        <button
          type="button"
          onClick={toggleBot}
          className="inline-flex items-center gap-1 rounded-xl bg-[#0a1c22] px-3 py-2.5 text-xs font-bold text-white shadow-[0_4px_0_#157779]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#24aeb1]" />
          <span>{tr.bot_btn}</span>
        </button>
      </div>

      {/* Floating Enquiry Chatbot Drawer */}
      {botOpen && (
        <div className="fixed right-4 bottom-20 z-30 flex max-h-80 w-[min(340px,calc(100vw-2rem))] flex-col rounded-2xl border border-[#cfdede] bg-white p-3 shadow-2xl">
          <div className="mb-2 flex items-center justify-between border-b border-[#e1ecec] pb-2">
            <span className="text-xs font-extrabold text-[#157779]">
              Madaan Medicose Bot
            </span>
            <button
              type="button"
              onClick={() => setBotOpen(false)}
              className="rounded p-0.5 text-[#52696e] hover:text-[#0a1c22]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div ref={botLogRef} className="flex-1 space-y-2 overflow-y-auto pr-1 text-xs">
            {botLogs.map((entry) => (
              <p
                key={entry.id}
                className={`max-w-[90%] whitespace-pre-line rounded-xl px-3 py-2 ${
                  entry.me
                    ? 'ml-auto bg-[#0a1c22] text-white'
                    : 'bg-[#e4f4f4] text-[#0a1c22]'
                }`}
              >
                {entry.text}
              </p>
            ))}
          </div>
          <div className="flex gap-1.5 overflow-x-auto py-2">
            {tr.quick.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askBot(q)}
                className="shrink-0 rounded-lg bg-[#dff3f3] px-2.5 py-1 text-[11px] font-bold text-[#0a1c22]"
              >
                {q}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askBot(botInput);
              setBotInput('');
            }}
            className="flex gap-1.5"
          >
            <input
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              placeholder={tr.ask_ph}
              className="flex-1 rounded-xl border border-[#cfdede] px-2.5 py-1.5 text-xs text-[#0a1c22] outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#24aeb1] px-3 py-1.5 text-xs font-bold text-[#0a1c22]"
            >
              {tr.send}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
