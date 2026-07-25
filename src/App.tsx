import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Sliders,
  ArrowRight,
  Eye,
  Check,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  Send,
  MapPin,
  Clock,
  Menu,
  X,
  Plus,
  Minus,
} from 'lucide-react';
import { useCursor } from './context/CursorContext';
import { Preloader } from './components/Preloader';
import { CartPanel } from './components/CartPanel';
import { SearchOverlay } from './components/SearchOverlay';
import { QuickViewModal } from './components/QuickViewModal';

import logoImg from './assets/logo.png';
import heroBg from './assets/hero_background.png';
import heroBg2 from './assets/hero_bg_2.png';
import heroBg3 from './assets/hero_bg_3.png';

const HERO_BGS = [heroBg, heroBg2, heroBg3];
import duskPeonyImg from './assets/card_dusk_peony.png';
import roseGoldMuseImg from './assets/card_rose_gold_muse.png';
import wildOrchidImg from './assets/card_wild_orchid.png';
import cherryBlossomImg from './assets/card_cherry_blossom.png';
import bouquetPreviewImg from './assets/bouquet_preview.png';
import aboutDetailImg from './assets/about_detail.png';
import pinkFloralShowcaseImg from './assets/pink_floral_showcase.png';
import flowerImg from './assets/flower.jpg';

// ── Types ──────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  color: string;
  description: string;
  rating: number;
  discount: number | null;
  colorTag: string;
}

// ── Products Data ──────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Dusk Peony Bouquet',
    category: 'Signature Collection',
    price: 85,
    image: duskPeonyImg,
    color: '#FBF4F2',
    description: 'An editorial statement bouquet featuring blush double-peonies, wild garden foliage, and hand-dyed satin ribbons. Standard luxury sizing.',
    rating: 5,
    discount: 7,
    colorTag: 'Blush'
  },
  {
    id: 2,
    name: 'Rose Gold Muse',
    category: 'Classic Curation',
    price: 120,
    image: roseGoldMuseImg,
    color: '#FAF2EE',
    description: 'An exquisite arrangement of reflexed garden roses, cream ranunculus, and sweet pea stems, presenting a warm golden hue.',
    rating: 4,
    discount: null,
    colorTag: 'Cream'
  },
  {
    id: 3,
    name: 'Wild Orchid Blush',
    category: 'Exotic Minimalist',
    price: 140,
    image: wildOrchidImg,
    color: '#F6F8F6',
    description: 'Exotic and minimal, this design couples wild statement pink orchids with sculptural branches in a clean, modern aesthetic.',
    rating: 5,
    discount: 10,
    colorTag: 'Pink'
  },
  {
    id: 4,
    name: 'Cherry Blossom Stems',
    category: 'Seasonal Focus',
    price: 95,
    image: cherryBlossomImg,
    color: '#FCF8F7',
    description: 'Stunning tall cherry blossom branches, providing a majestic and airy feeling, perfect for high-ceiling premium spaces.',
    rating: 4,
    discount: null,
    colorTag: 'Blush'
  },
  {
    id: 5,
    name: 'Blush Silk Hydrangea',
    category: 'Signature Collection',
    price: 110,
    image: pinkFloralShowcaseImg,
    color: '#FAF0EE',
    description: 'A luxurious hydrangea arrangement with soft pink silk petals, curated for premium aesthetics and delicate styling.',
    rating: 5,
    discount: 15,
    colorTag: 'Pink'
  },
  {
    id: 6,
    name: 'Atelier Curation No. 12',
    category: 'Classic Curation',
    price: 135,
    image: aboutDetailImg,
    color: '#FAF5EF',
    description: 'An architectural bouquet compilation pairing structural dried stems with reflexed white roses in an editorial style.',
    rating: 4,
    discount: null,
    colorTag: 'Cream'
  },
  {
    id: 7,
    name: 'Ethereal White Lily',
    category: 'Exotic Minimalist',
    price: 105,
    image: heroBg3,
    color: '#F0F4F2',
    description: 'Minimalist curation of elegant, large white calla lilies paired with architectural branches for high-end displays.',
    rating: 3,
    discount: null,
    colorTag: 'Cream'
  },
  {
    id: 8,
    name: 'Crimson Rose Atelier',
    category: 'Seasonal Focus',
    price: 150,
    image: heroBg2,
    color: '#FDF0EE',
    description: 'A majestic gathering of deep crimson garden roses, reflexed to showcase premium depth and texture.',
    rating: 5,
    discount: 5,
    colorTag: 'Crimson'
  },
  {
    id: 9,
    name: 'Golden Hour Curation',
    category: 'Classic Curation',
    price: 115,
    image: bouquetPreviewImg,
    color: '#FAF5EF',
    description: 'A warm golden hour arrangement blending reflexed orange roses, cream spray roses, and dried wheat stems.',
    rating: 4,
    discount: null,
    colorTag: 'Orange'
  },
  {
    id: 10,
    name: 'Atelier Preserved Flora',
    category: 'Preserved Blooms',
    price: 90,
    image: wildOrchidImg,
    color: '#FAF0EE',
    description: 'Long-lasting preserved blush hydrangea and delicate white bunny tails in a ceramic studio vase.',
    rating: 4,
    discount: null,
    colorTag: 'Lilac'
  },
  {
    id: 11,
    name: 'Sweet Pea Blush',
    category: 'Signature Collection',
    price: 70,
    image: cherryBlossomImg,
    color: '#FCF8F7',
    description: 'Delightful cluster of soft sweet peas in romantic shades of pastel pink and lilac, simple and heartfelt.',
    rating: 4,
    discount: null,
    colorTag: 'Lilac'
  },
  {
    id: 12,
    name: 'Minimalist Anthurium',
    category: 'Exotic Minimalist',
    price: 130,
    image: pinkFloralShowcaseImg,
    color: '#F6F8F6',
    description: 'Editorial minimal display featuring premium white anthuriums paired with structural branches.',
    rating: 4,
    discount: 10,
    colorTag: 'Cream'
  }
];

// ── Gift Add-on Options Data ──────────────────────────────────────
interface GiftItem {
  id: number;
  name: string;
  price: number;
  description: string;
  icon: string;
}
const GIFT_OPTIONS: GiftItem[] = [
  { id: 101, name: 'Swiss Artisan Chocolates', price: 15, description: 'Handcrafted dark chocolate truffles.', icon: '🍫' },
  { id: 102, name: 'Classic Plush Teddy Bear', price: 20, description: 'Soft, premium cotton keepsake.', icon: '🧸' },
  { id: 103, name: 'Premium Scented Wax Candle', price: 18, description: 'Soy wax, notes of vanilla & rose.', icon: '🕯️' },
  { id: 104, name: 'Handwritten Calligraphy Card', price: 8, description: 'Custom script card on heavy cotton cardstock.', icon: '✉️' }
];

// ── Testimonials Data ──────────────────────────────────────────────
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sophia Lauren',
    role: 'Editorial Director',
    initials: 'SL',
    quote: 'Fleur Pop has redefined floral curation. The sheer attention to detail and structural elegance of their arrangements is unmatched. Every bloom feels intentional.'
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Aesthetic Hotelier',
    initials: 'MV',
    quote: 'The bespoke vase styling is perfect for our boutique hotel lobby. Guests constantly inquire about the Peony bouquets. They are a statement of pure luxury.'
  },
  {
    id: 3,
    name: 'Elizabeth Sinclair',
    role: 'Interior Architect',
    initials: 'ES',
    quote: 'Minimalist, editorial, and absolutely premium. The customer experience feels exactly like walking into a Parisian luxury atelier. Highly recommended.'
  },
  {
    id: 4,
    name: 'Helena Rostov',
    role: 'Vogue Contributor',
    initials: 'HR',
    quote: 'Their seasonal cherry blossoms are breathtaking. It brings a grand, elevated scale to interior styling that standard florist arrangements simply cannot achieve.'
  },
  {
    id: 5,
    name: 'Julian de Silva',
    role: 'Luxury Event Planner',
    initials: 'JS',
    quote: 'The Customizer Studio let us mock up table styling in real time. It is an indispensable, high-end tool that matches the meticulous quality of their real-life creations.'
  },
  {
    id: 6,
    name: 'Aria Katsura',
    role: 'Art Director',
    initials: 'AK',
    quote: 'A gorgeous union of Japanese minimalist sculpture and French luxury. Every package arrival feels like receiving a work of contemporary art.'
  }
];

// ── Floating SVG Petal Component ──────────────────────────────────
const Petal = ({ delay }: { delay: number }) => {
  const randomXStart = Math.random() * 100;
  const randomXEnd = randomXStart + (Math.random() * 30 - 15);
  const randomRotate = Math.random() * 360;

  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="rgba(201, 142, 142, 0.12)"
      style={{
        position: 'absolute',
        top: '-40px',
        left: `${randomXStart}%`,
        zIndex: 5,
        pointerEvents: 'none',
      }}
      animate={{
        y: ['0vh', '105vh'],
        x: [`${randomXStart}vw`, `${randomXEnd}vw`],
        rotate: [randomRotate, randomRotate + 360],
      }}
      transition={{
        duration: 14 + Math.random() * 8,
        repeat: Infinity,
        delay: delay,
        ease: 'linear',
      }}
    >
      <path d="M12 2C12 2 4 10 4 15C4 19.42 7.58 23 12 23C16.42 23 20 19.42 20 15C20 10 12 2 12 2Z" />
    </motion.svg>
  );
};

// ── Navbar Icon Button ──────────────────────────────────────────────
interface NavIconBtnProps {
  icon: React.ReactNode;
  label: string;
  badge?: number;
  hoverProps: { onMouseEnter: () => void; onMouseLeave: () => void };
  onClick?: () => void;
}
const NavIconBtn: React.FC<NavIconBtnProps> = ({ icon, label, badge, hoverProps, onClick }) => (
  <motion.button
    {...hoverProps}
    onClick={onClick}
    aria-label={label}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.93 }}
    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    style={{
      position: 'relative',
      background: 'none',
      border: 'none',
      padding: '8px',
      color: 'var(--color-text-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {icon}
    {badge !== undefined && badge > 0 && (
      <span
        style={{
          position: 'absolute',
          top: '2px',
          right: '2px',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          backgroundColor: '#C98E8E',
          color: '#fff',
          fontSize: '0.6rem',
          fontFamily: 'var(--font-sans)',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1,
        }}
      >
        {badge}
      </span>
    )}
  </motion.button>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentHeroBg, setCurrentHeroBg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroBg((prev) => (prev + 1) % HERO_BGS.length);
    }, 6000); // Change every 6 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const docWidth = document.documentElement.clientWidth;
      const elements = document.querySelectorAll('*');
      const overflowing: any[] = [];
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.right > docWidth || rect.left < 0) {
          overflowing.push({
            element: el.tagName + (el.id ? '#' + el.id : '') + (el.className ? '.' + el.className.split(' ').join('.') : ''),
            width: rect.width,
            left: rect.left,
            right: rect.right,
            parent: el.parentElement ? el.parentElement.tagName : 'none'
          });
        }
      });
      console.log('OVERFLOWING_ELEMENTS_JSON:', JSON.stringify(overflowing));
    }, 1500);
  }, []);
  const [wishlistedIds, setWishlistedIds] = useState<number[]>([2]); // Default pre-wishlisted Rose Gold Muse

  // Cart Items State (React state only)
  const [cartItems, setCartItems] = useState<any[]>([
    { id: 1, name: 'Dusk Peony Bouquet', price: 85, qty: 1, color: '#F5D5CC', image: duskPeonyImg }
  ]);

  // Adding animation feedback per product ID
  const [addingIds, setAddingIds] = useState<number[]>([]);

  // Quick View modal state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Build Your Bouquet state
  const [builderOptions, setBuilderOptions] = useState({
    roses: true,
    ribbon: true,
    vase: false,
    card: true,
  });

  // Newsletter email state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Curation Shop Page state
  const [currentView, setCurrentView] = useState<'home' | 'shop' | 'product-detail' | 'contact'>('home');
  const [shopCategory, setShopCategory] = useState<string>('All');
  const [shopSort, setShopSort] = useState<string>('default');
  const [shopSearch, setShopSearch] = useState<string>('');
  const [shopPriceFilter, setShopPriceFilter] = useState<string>('all');
  const [shopColorFilter, setShopColorFilter] = useState<string>('all');
  const [shopRatingFilter, setShopRatingFilter] = useState<number | null>(null);

  // Contact Page form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Single Product Detail Page state
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [detailQty, setDetailQty] = useState<number>(1);
  const [selectedGifts, setSelectedGifts] = useState<number[]>([]); // Array of gift IDs selected

  // Accordion Sidebar states
  const [priceAccordionOpen, setPriceAccordionOpen] = useState(true);
  const [categoryAccordionOpen, setCategoryAccordionOpen] = useState(true);
  const [colorAccordionOpen, setColorAccordionOpen] = useState(true);
  const [ratingAccordionOpen, setRatingAccordionOpen] = useState(true);

  // Parallax tilt for bouquet preview card
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { hoverProps } = useCursor();

  // Carousel Drag Width calculation
  const [carouselDragWidth, setCarouselDragWidth] = useState(0);
  useEffect(() => {
    const updateWidth = () => {
      if (carouselRef.current) {
        setCarouselDragWidth(Math.max(0, carouselRef.current.scrollWidth - carouselRef.current.offsetWidth));
      }
    };
    const timer = setTimeout(updateWidth, 200);
    window.addEventListener('resize', updateWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  // Scroll target refs
  const aboutRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const configuratorRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const weddingsRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: 'Home', ref: null },
    { label: 'Shop', ref: featuredRef },
    { label: 'Bloom Bar', ref: configuratorRef },
    { label: 'About', ref: aboutRef },
    { label: 'Contact', ref: locationRef }
  ];

  // Page scroll tracking for parallax elements
  const { scrollY } = useScroll();
  // Transform scroll position to vertical offset for CTA background parallax
  const ctaBgY = useTransform(scrollY, [1500, 3800], [-100, 100], { clamp: false });

  // Calculate cart counts
  const cartCount = cartItems.reduce((acc, curr) => acc + curr.qty, 0);


  // Card Tilt handler
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setTilt({ x: x / (box.width / 2), y: y / (box.height / 2) });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Quantity Management
  const handleQtyChange = (itemKey: any, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => (item.combinationKey === itemKey || item.id === itemKey) ? { ...item, qty: Math.max(0, item.qty + delta) } : item)
        .filter(item => item.qty > 0)
    );
  };

  const handleRemove = (itemKey: any) => {
    setCartItems(prev => prev.filter(item => item.combinationKey !== itemKey && item.id !== itemKey));
  };

  // Add item to cart (React state only)
  const handleAddToCart = (product: any, quantity: number = 1, giftsList: number[] = []) => {
    const combinationKey = `${product.id}-${giftsList.slice().sort().join(',')}`;
    const selectedGiftsDetails = GIFT_OPTIONS.filter(g => giftsList.includes(g.id));
    const giftsTotalPrice = selectedGiftsDetails.reduce((sum, g) => sum + g.price, 0);
    const bundlePrice = product.price + giftsTotalPrice;

    setAddingIds(prev => [...prev, product.id]);

    setCartItems(prev => {
      // Look for match by combinationKey or check if adding plain item with no gifts
      const existingIndex = prev.findIndex(item =>
        item.combinationKey === combinationKey ||
        (item.id === product.id && !item.selectedGifts?.length && !giftsList.length)
      );

      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + quantity } : item
        );
      } else {
        return [...prev, {
          id: product.id,
          combinationKey,
          name: product.name,
          price: bundlePrice,
          qty: quantity,
          color: product.color,
          image: product.image,
          selectedGifts: selectedGiftsDetails,
          originalPrice: product.price
        }];
      }
    });

    // Reset adding state and open cart after visual feedback delay
    setTimeout(() => {
      setAddingIds(prev => prev.filter(id => id !== product.id));
      setCartOpen(true);
    }, 850);
  };

  // Navigation to Product Detail Page
  const handleProductClick = (product: Product) => {
    setSelectedProductForDetail(product);
    setDetailQty(1);
    setSelectedGifts([]);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle Wishlist
  const handleToggleWishlist = (id: number) => {
    setWishlistedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculate personalized bouquet price
  const basePrice = 75;
  const flowersPrice = builderOptions.roses ? 15 : 0;
  const ribbonPrice = builderOptions.ribbon ? 10 : 0;
  const vasePrice = builderOptions.vase ? 25 : 0;
  const cardPrice = builderOptions.card ? 5 : 0;
  const bouquetTotalPrice = basePrice + flowersPrice + ribbonPrice + vasePrice + cardPrice;

  // Newsletter submission handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  // Smooth scroll helper
  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (label: string, ref: React.RefObject<HTMLDivElement | null> | null) => {
    if (label === 'Shop' || label === 'Shop Collection') {
      setCurrentView('shop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (label === 'Contact') {
      setCurrentView('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (currentView !== 'home') {
        setCurrentView('home');
        setTimeout(() => {
          if (ref) {
            scrollTo(ref);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 150);
      } else {
        if (ref) {
          scrollTo(ref);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <>

      {/* Preloader */}
      <Preloader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%', overflowX: 'hidden' }}
        >
          {/* Petals falling effect */}
          {Array.from({ length: 8 }).map((_, i) => (
            <Petal key={i} delay={i * 2} />
          ))}

          {/* ══════════════════════════════════════════
              HEADER — 3-Column Luxury Navbar
          ══════════════════════════════════════════ */}
          <header
            className="site-header"
            style={{
              height: 'var(--header-height)',
              borderBottom: '1px solid var(--color-border)',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'stretch',
              padding: '0 var(--spacing-lg)',
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              boxSizing: 'border-box',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              zIndex: 200,
            }}
          >
            {/* ── LEFT: Navigation Links ── */}
            <nav
              className="site-header-nav"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                justifyContent: 'flex-start',
              }}
            >
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.label, item.ref);
                  }}
                  href="#"
                  {...hoverProps}
                  whileHover={{ color: '#111111' }}
                  transition={{ duration: 0.2 }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--color-text-secondary)',
                    fontWeight: 400,
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {item.label}
                  <motion.span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: 0,
                      height: '1px',
                      width: '0%',
                      backgroundColor: '#C98E8E',
                      display: 'block',
                    }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            {/* Mobile Menu Button (Hamburger) */}
            <div
              className="mobile-only-flex"
              style={{
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <motion.button
                onClick={() => setMobileMenuOpen(true)}
                whileTap={{ scale: 0.9 }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  padding: '6px',
                }}
              >
                <Menu size={22} strokeWidth={1.5} />
              </motion.button>
            </div>

            {/* ── CENTER: Logo ── */}
            <div
              className="site-header-logo"
              {...hoverProps}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 2rem',
              }}
            >
              <img
                src={logoImg}
                alt="Fleur Pop"
                style={{
                  height: '65px',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div>

            {/* ── RIGHT: Action Icons ── */}
            <div
              className="site-header-actions"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '0.25rem',
              }}
            >
              {/* Search — opens overlay */}
              <NavIconBtn
                hoverProps={hoverProps}
                label="Search"
                onClick={() => setSearchOpen(true)}
                icon={<Search size={19} strokeWidth={1.5} />}
              />

              {/* Wishlist */}
              <NavIconBtn
                hoverProps={hoverProps}
                label="Wishlist"
                badge={wishlistedIds.length}
                icon={<Heart size={19} strokeWidth={1.5} />}
              />

              {/* Customize */}
              <div className="nav-icon-customize">
                <NavIconBtn
                  hoverProps={hoverProps}
                  label="Customize Arrangement"
                  onClick={() => scrollTo(configuratorRef)}
                  icon={<Sliders size={19} strokeWidth={1.5} />}
                />
              </div>

              {/* Divider */}
              <span
                className="nav-icon-divider"
                style={{
                  width: '1px',
                  height: '20px',
                  backgroundColor: 'var(--color-border)',
                  margin: '0 0.5rem',
                }}
              />

              {/* Cart */}
              <NavIconBtn
                hoverProps={hoverProps}
                label="Cart"
                badge={cartCount}
                onClick={() => setCartOpen(true)}
                icon={<ShoppingBag size={20} strokeWidth={1.5} />}
              />
            </div>
          </header>

          {/* Cart Slide-in Panel */}
          <CartPanel
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            items={cartItems}
            onQtyChange={handleQtyChange}
            onRemove={handleRemove}
          />

          {/* Search Overlay */}
          <SearchOverlay
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSearch={(q) => {
              setCurrentView('shop');
              setShopSearch(q);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {/* Quick View Modal */}
          <QuickViewModal
            isOpen={!!quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            product={quickViewProduct}
            onAddToCart={handleAddToCart}
            isWishlisted={!!quickViewProduct && wishlistedIds.includes(quickViewProduct.id)}
            onToggleWishlist={handleToggleWishlist}
          />

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <>
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(17, 17, 17, 0.25)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 998,
                  }}
                />

                {/* Drawer Menu */}
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '300px',
                    maxWidth: '80vw',
                    height: '100vh',
                    backgroundColor: '#FFFFFF',
                    zIndex: 999,
                    padding: '2.5rem 2rem',
                    boxShadow: '8px 0 40px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {/* Header */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '4rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.2rem',
                          letterSpacing: '0.05em',
                        }}
                      >
                        Menu
                      </span>
                      <motion.button
                        onClick={() => setMobileMenuOpen(false)}
                        whileTap={{ scale: 0.9 }}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--color-text-primary)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <X size={20} strokeWidth={1.5} />
                      </motion.button>
                    </div>

                    {/* Navigation Items */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2rem',
                      }}
                    >
                      {navItems.map((item, index) => (
                        <motion.a
                          key={item.label}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={(e) => {
                            e.preventDefault();
                            setMobileMenuOpen(false);
                            setTimeout(() => {
                              handleNavClick(item.label, item.ref);
                            }, 300);
                          }}
                          href="#"
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1.1rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            color: 'var(--color-text-primary)',
                            fontWeight: 400,
                            textDecoration: 'none',
                          }}
                        >
                          {item.label}
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Footer Contact details inside drawer */}
                  <div>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--color-text-muted)',
                        marginBottom: '4px',
                      }}
                    >
                      Store Location
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8rem',
                        color: 'var(--color-text-secondary)',
                        lineHeight: '1.4',
                        marginBottom: '1rem',
                      }}
                    >
                      Jacinto St., Davao City
                    </p>
                    <a
                      href="https://www.instagram.com/fleurpopdavao/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: '#C98E8E',
                        fontWeight: 600,
                      }}
                    >
                      Follow @fleurpopdavao
                    </a>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* ══════════════════════════════════════════
              MAIN CONTENT — Bleeding Edge Luxury Home
          ══════════════════════════════════════════ */}
          <main
            style={{
              flex: 1,
              filter: (cartOpen || searchOpen || !!quickViewProduct) ? 'blur(8px)' : 'none',
              transition: 'filter 0.4s ease',
            }}
          >
            {currentView === 'home' && (
              <>
                {/* ── SECTION 1: HERO (Ken Burns) ── */}
                <section
                  className="hero-section"
                  style={{
                    height: '120vh',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    color: '#FFFFFF',
                    paddingTop: 'var(--header-height)',
                    boxSizing: 'border-box',
                  }}
                >
                  {/* Fading background slider with Ken Burns */}
                  {HERO_BGS.map((bg, index) => (
                    <motion.div
                      key={bg}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `url(${bg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                      initial={{ opacity: 0, scale: 1 }}
                      animate={{
                        opacity: currentHeroBg === index ? 1 : 0,
                        scale: 1.06
                      }}
                      transition={{
                        opacity: { duration: 1.5, ease: "easeInOut" },
                        scale: { duration: 25, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
                      }}
                    />
                  ))}

                  {/* Dark editorial overlay gradient */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to bottom, rgba(17,17,17,0.3) 0%, rgba(17,17,17,0.55) 50%, rgba(17,17,17,0.7) 100%)',
                      zIndex: 2,
                    }}
                  />

                  {/* Center Content */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 10,
                      maxWidth: '780px',
                      padding: '0 2rem',
                      marginTop: '0', // Reset negative margin to balance with paddingTop
                    }}
                  >
                    {/* Decorative Small Label */}
                    <motion.span
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.3em',
                        color: 'var(--color-accent-rose)',
                        display: 'block',
                        marginBottom: '1.5rem',
                        fontWeight: 500,
                      }}
                    >
                      Fleur Pop Davao — Flowers. Gifts. Just Because.
                    </motion.span>

                    {/* Editorial Heading */}
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        color: '#FFFFFF',
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
                        lineHeight: '1.05',
                        marginBottom: '1.5rem',
                        fontWeight: 300,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      Flowers That Speak<br />Without Words
                    </motion.h1>

                    {/* Supporting Text */}
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 1.0 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'clamp(0.95rem, 1.8vw, 1.2rem)',
                        color: 'rgba(255,255,255,0.85)',
                        fontWeight: 300,
                        maxWidth: '520px',
                        margin: '0 auto 2.8rem auto',
                        lineHeight: '1.7',
                      }}
                    >
                      Editorial bouquets, modern vase curations, and bespoke flower bar experiences in Davao City.
                    </motion.p>

                    {/* Staggered CTAs */}
                    <div
                      className="hero-cta-group"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1.5rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <motion.button
                        onClick={() => scrollTo(featuredRef)}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.0, duration: 0.6 }}
                        {...hoverProps}
                        style={{
                          padding: '1.1rem 2.4rem',
                          backgroundColor: '#FFFFFF',
                          color: 'var(--color-text-primary)',
                          border: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                        whileHover={{ scale: 1.04, backgroundColor: 'var(--color-accent-pink)' }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Shop Collection
                      </motion.button>

                      <motion.button
                        onClick={() => scrollTo(configuratorRef)}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.15, duration: 0.6 }}
                        {...hoverProps}
                        style={{
                          padding: '1.1rem 2.4rem',
                          backgroundColor: 'transparent',
                          color: '#FFFFFF',
                          border: '1px solid rgba(255,255,255,0.4)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          fontWeight: 400,
                          cursor: 'pointer',
                          backdropFilter: 'blur(4px)',
                        }}
                        whileHover={{ scale: 1.04, borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.08)' }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Build Your Bouquet
                      </motion.button>
                    </div>
                  </div>

                  {/* Scroll Down Indicator */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.8 }}
                    transition={{ delay: 1.5, duration: 1.0 }}
                    onClick={() => scrollTo(aboutRef)}
                    {...hoverProps}
                    style={{
                      position: 'absolute',
                      bottom: '2.5rem',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      zIndex: 10,
                      color: 'rgba(255,255,255,0.7)',
                      cursor: 'pointer',
                      paddingTop: '1.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.65rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                      }}
                    >
                      Scroll to discover
                    </span>
                    <div
                      style={{
                        width: '20px',
                        height: '32px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.4)',
                        position: 'relative',
                      }}
                    >
                      <div
                        className="scroll-down-dot"
                        style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: '#FFFFFF',
                          position: 'absolute',
                          left: '50%',
                          top: '6px',
                        }}
                      />
                    </div>
                  </motion.div>
                </section>

                {/* ── SECTION 1.5: THE PHILOSOPHY (About Section) ── */}
                <section
                  ref={aboutRef}
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: '#FDFBF9',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div className="container">
                    <div className="grid-layout about-grid" style={{ alignItems: 'center', gap: '4rem' }}>
                      {/* Left Column: Narrative */}
                      <div style={{ gridColumn: 'span 7' }}>
                        <motion.span
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6 }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.25em',
                            color: '#C98E8E',
                            display: 'block',
                            marginBottom: '1.25rem',
                            fontWeight: 600,
                          }}
                        >
                          The Philosophy
                        </motion.span>

                        <motion.h2
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.8rem, 3.8vw, 2.8rem)',
                            lineHeight: '1.3',
                            color: 'var(--color-text-primary)',
                            marginBottom: '2rem',
                            fontWeight: 300,
                          }}
                        >
                          "A bloom is not merely a decoration. It is a sculptural composition of light, shape, and emotion."
                        </motion.h2>

                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '60px' }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          style={{
                            height: '1px',
                            backgroundColor: '#C98E8E',
                            marginBottom: '2rem',
                          }}
                        />

                        <motion.p
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.98rem',
                            color: 'var(--color-text-secondary)',
                            lineHeight: '1.8',
                            marginBottom: '2.5rem',
                            fontWeight: 300,
                            maxWidth: '560px',
                          }}
                        >
                          Based in Jacinto St., Davao City (directly behind AdDU), Fleur Pop brings editorial minimalism and fresh, peak-bloom styling to Davao. We hand-select each stem for its character, line, and longevity. Our design ethos is simple: celebrate the natural form of the flower, without distraction.
                        </motion.p>

                        <motion.button
                          onClick={() => scrollTo(configuratorRef)}
                          {...hoverProps}
                          style={{
                            padding: '10px 0',
                            backgroundColor: 'transparent',
                            color: 'var(--color-text-primary)',
                            border: 'none',
                            borderBottom: '1px solid var(--color-text-primary)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                          }}
                          whileHover={{ gap: '15px' }}
                          transition={{ duration: 0.2 }}
                        >
                          Discover Customization Studio
                          <ArrowRight size={14} />
                        </motion.button>
                      </div>

                      {/* Right Column: Architectural Curation Detail Image */}
                      <div
                        style={{
                          gridColumn: 'span 5',
                          position: 'relative',
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          style={{
                            position: 'relative',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.03)',
                            border: '1px solid var(--color-border)',
                            padding: '0.75rem',
                            backgroundColor: '#FFFFFF',
                          }}
                        >
                          <img
                            src={aboutDetailImg}
                            alt="Atelier Curation Detail"
                            style={{
                              width: '100%',
                              height: '420px',
                              objectFit: 'cover',
                              display: 'block',
                            }}
                          />
                          <div
                            style={{
                              marginTop: '0.75rem',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.62rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.15em',
                              color: 'var(--color-text-muted)',
                              textAlign: 'center',
                            }}
                          >
                            Atelier Study No. 12 — Reflexed Rose Curation
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* ── SECTION 2: FEATURED COLLECTION (Bouquet Cards Grid) ── */}
                <section
                  ref={featuredRef}
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: 'var(--color-accent-pink-light)',
                  }}
                >
                  <div className="container">
                    {/* Section Header */}
                    <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
                      <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.25em',
                          color: '#C98E8E',
                          display: 'block',
                          marginBottom: '1rem',
                          fontWeight: 500,
                        }}
                      >
                        Fleur Pop Davao Signature Curations
                      </motion.span>

                      <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                          color: 'var(--color-text-primary)',
                          margin: 0,
                        }}
                      >
                        Signature Flower Designs
                      </motion.h2>

                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '40px' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{
                          height: '1px',
                          backgroundColor: '#C98E8E',
                          margin: '1.5rem auto 0 auto',
                        }}
                      />
                    </div>

                    {/* Premium Products Grid (8 Cards, 2 Rows) */}
                    <div
                      className="products-grid"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2.5rem',
                      }}
                    >
                      {PRODUCTS.slice(0, 8).map((prod, index) => {
                        const isWish = wishlistedIds.includes(prod.id);
                        const isAdding = addingIds.includes(prod.id);

                        return (
                          <motion.div
                            key={prod.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: (index % 4) * 0.12 }}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              position: 'relative',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid rgba(44, 62, 48, 0.08)',
                              borderRadius: '16px',
                              padding: '0',
                              boxShadow: '0 12px 35px rgba(28, 46, 32, 0.04), 0 2px 8px rgba(0, 0, 0, 0.01)',
                              overflow: 'hidden',
                            }}
                            whileHover={{
                              y: -12,
                              boxShadow: '0 30px 60px rgba(28, 46, 32, 0.12), 0 10px 25px rgba(201, 142, 142, 0.08)',
                              borderColor: 'var(--color-accent-rose)',
                            }}
                          >
                            {/* Category Badge on Top Left */}
                            <div
                              style={{
                                position: 'absolute',
                                top: '1rem',
                                left: '1rem',
                                zIndex: 15,
                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                backdropFilter: 'blur(4px)',
                                border: '1px solid rgba(44, 62, 48, 0.08)',
                                padding: '4px 10px',
                                borderRadius: '20px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.55rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.12em',
                                fontWeight: 600,
                                color: 'var(--color-text-secondary)',
                              }}
                            >
                              {prod.category}
                            </div>

                            {/* Wishlist Button inside card */}
                            <motion.button
                              {...hoverProps}
                              onClick={() => handleToggleWishlist(prod.id)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                zIndex: 15,
                                background: '#FFFFFF',
                                border: '1px solid rgba(44, 62, 48, 0.08)',
                                borderRadius: '50%',
                                width: '38px',
                                height: '38px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: isWish ? '#C98E8E' : 'var(--color-text-muted)',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.02)',
                              }}
                            >
                              <Heart
                                size={17}
                                strokeWidth={1.5}
                                fill={isWish ? '#C98E8E' : 'none'}
                              />
                            </motion.button>

                            {/* Image Container with Dynamic Background Color (Full Bleed) */}
                            <div
                              style={{
                                height: '280px',
                                overflow: 'hidden',
                                backgroundColor: prod.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                borderRadius: '16px 16px 0 0',
                              }}
                            >
                              {/* Image zoom effect */}
                              <motion.img
                                src={prod.image}
                                alt={prod.name}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                                whileHover={{ scale: 1.08 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                              />

                              {/* Quick View absolute trigger overlay */}
                              <motion.div
                                style={{
                                  position: 'absolute',
                                  inset: 0,
                                  backgroundColor: 'rgba(28, 46, 32, 0.08)',
                                  backdropFilter: 'blur(3px)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  opacity: 0,
                                  zIndex: 10,
                                  cursor: 'pointer',
                                }}
                                onClick={() => handleProductClick(prod)}
                                whileHover={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                              >
                                <motion.button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleProductClick(prod);
                                  }}
                                  {...hoverProps}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '12px 22px',
                                    backgroundColor: 'var(--color-text-primary)',
                                    color: '#FFFFFF',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.7rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.12em',
                                    cursor: 'pointer',
                                    borderRadius: '4px',
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                                  }}
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Eye size={13} />
                                  View Details
                                </motion.button>
                              </motion.div>
                            </div>

                            {/* Card Details Container with Padding */}
                            <div
                              style={{
                                padding: '1.25rem',
                                display: 'flex',
                                flexDirection: 'column',
                                flex: 1,
                              }}
                            >
                              {/* Name & Price */}
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'baseline',
                                  marginBottom: '1.25rem',
                                }}
                              >
                                <h3
                                  onClick={() => handleProductClick(prod)}
                                  style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.35rem',
                                    margin: 0,
                                    color: 'var(--color-text-primary)',
                                    fontWeight: 400,
                                    cursor: 'pointer',
                                  }}
                                >
                                  {prod.name}
                                </h3>
                                <span
                                  style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.2rem',
                                    color: 'var(--color-text-primary)',
                                    fontWeight: 300,
                                  }}
                                >
                                  ${prod.price}
                                </span>
                              </div>

                              {/* Actions (Add to Cart / Quick View for mobile) */}
                              <div
                                style={{
                                  display: 'flex',
                                  gap: '0.5rem',
                                  marginTop: 'auto',
                                }}
                              >
                                <motion.button
                                  onClick={() => handleAddToCart(prod)}
                                  {...hoverProps}
                                  style={{
                                    flex: 1,
                                    height: '46px',
                                    backgroundColor: isAdding ? '#2C3E30' : 'var(--color-text-primary)',
                                    color: '#FFFFFF',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.75rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.12em',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    borderRadius: '4px',
                                    transition: 'background-color 0.3s',
                                  }}
                                  whileTap={{ scale: 0.97 }}
                                >
                                  {isAdding ? (
                                    <>
                                      <Check size={14} />
                                      Added
                                    </>
                                  ) : (
                                    <>
                                      <ShoppingBag size={13} />
                                      Add to Cart
                                    </>
                                  )}
                                </motion.button>

                                <button
                                  onClick={() => setQuickViewProduct(prod)}
                                  {...hoverProps}
                                  style={{
                                    width: '46px',
                                    height: '46px',
                                    backgroundColor: 'transparent',
                                    border: '1px solid rgba(44, 62, 48, 0.15)',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-text-secondary)',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <Eye size={15} />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* ── SECTION 3: BUILD YOUR BOUQUET (Split Layout Parallax Preview) ── */}
                <section
                  ref={configuratorRef}
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: '#522B32', // Premium luxurious dark berry pink
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {/* Subtle background glow */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '500px',
                      height: '500px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(229,195,186,0.08) 0%, transparent 70%)',
                      top: '-10%',
                      right: '-10%',
                      pointerEvents: 'none',
                    }}
                  />

                  <div className="container">
                    <div className="grid-layout builder-grid">
                      {/* Left Column: Build Info */}
                      <div
                        className="builder-left"
                        style={{
                          gridColumn: 'span 6',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          paddingRight: '2rem',
                        }}
                      >
                        <motion.span
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6 }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.25em',
                            color: 'var(--color-accent-rose)',
                            display: 'block',
                            marginBottom: '1rem',
                            fontWeight: 600,
                          }}
                        >
                          Exclusive Atelier Configurator
                        </motion.span>

                        <motion.h2
                          initial={{ opacity: 0, x: -35 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.1 }}
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            lineHeight: '1.1',
                            marginBottom: '1.5rem',
                            color: '#FFFFFF',
                            fontWeight: 300,
                          }}
                        >
                          Build Your Perfect Bouquet
                        </motion.h2>

                        <motion.p
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.0, delay: 0.3 }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '1rem',
                            color: 'rgba(255, 255, 255, 0.7)',
                            lineHeight: '1.7',
                            marginBottom: '2.5rem',
                            fontWeight: 300,
                          }}
                        >
                          Redefine gifting by curating custom pairings. Select reflexed roses, choose between premium hand-dyed satin ribbons, match with unique artisanal glass vases, and personalize a calligraphed letter.
                        </motion.p>

                        {/* Interactive Customization Chips */}
                        <div style={{ marginBottom: '2.5rem' }}>
                          <p
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.65rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.15em',
                              color: 'rgba(255, 255, 255, 0.5)',
                              marginBottom: '1rem',
                              fontWeight: 600,
                            }}
                          >
                            Click to customize preview options
                          </p>

                          <div
                            className="builder-chips"
                            style={{
                              display: 'grid',
                              gridTemplateColumns: '1fr 1fr',
                              gap: '0.75rem',
                            }}
                          >
                            {[
                              { key: 'roses', label: '🌹 Premium Roses', price: '+$15', step: '01' },
                              { key: 'ribbon', label: '🎀 Satin Ribbon', price: '+$10', step: '02' },
                              { key: 'vase', label: '🏺 Glass Vase', price: '+$25', step: '03' },
                              { key: 'card', label: '📝 Greeting Card', price: '+$5', step: '04' },
                            ].map((opt) => {
                              const active = (builderOptions as any)[opt.key];
                              return (
                                <motion.button
                                  key={opt.key}
                                  onClick={() => setBuilderOptions(prev => ({ ...prev, [opt.key]: !active }))}
                                  {...hoverProps}
                                  style={{
                                    padding: '14px 18px',
                                    border: active ? '2px solid var(--color-accent-rose)' : '1px solid rgba(255, 255, 255, 0.15)',
                                    backgroundColor: active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.04)',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.78rem',
                                    color: active ? '#522B32' : '#FFFFFF',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    borderRadius: '8px',
                                    boxShadow: active ? '0 10px 25px rgba(229,195,186,0.2)' : 'none',
                                  }}
                                  whileHover={{ scale: 1.02, backgroundColor: active ? '#FFFFFF' : 'rgba(255,255,255,0.08)' }}
                                  whileTap={{ scale: 0.97 }}
                                >
                                  <span style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.55rem',
                                    fontWeight: 700,
                                    color: active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.8)',
                                    backgroundColor: active ? 'var(--color-accent-rose)' : 'rgba(255, 255, 255, 0.1)',
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'all 0.3s',
                                    flexShrink: 0,
                                  }}>{opt.step}</span>
                                  <span style={{ flex: 1, textAlign: 'left' }}>{opt.label}</span>
                                  <span style={{ fontSize: '0.65rem', color: active ? '#522B32' : 'var(--color-accent-rose)', fontWeight: 600 }}>{opt.price}</span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Animated total price & CTA */}
                        <div
                          className="builder-footer"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '2.5rem',
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            paddingTop: '2rem',
                          }}
                        >
                          <div>
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.65rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                color: 'rgba(255, 255, 255, 0.5)',
                                display: 'block',
                                marginBottom: '4px',
                              }}
                            >
                              Estimated total
                            </span>

                            <div
                              style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '2.2rem',
                                color: '#FFFFFF',
                                fontWeight: 300,
                              }}
                            >
                              ${bouquetTotalPrice}
                            </div>
                          </div>

                          <motion.button
                            onClick={() => alert('Personalization Studio coming soon in private beta!')}
                            {...hoverProps}
                            style={{
                              padding: '1.1rem 2.4rem',
                              backgroundColor: '#FFFFFF',
                              color: '#522B32',
                              border: 'none',
                              borderRadius: '4px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.78rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.15em',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                            }}
                            whileHover={{ scale: 1.04, backgroundColor: 'var(--color-accent-rose)' }}
                            whileTap={{ scale: 0.96 }}
                          >
                            Start Customizing
                            <ArrowRight size={14} />
                          </motion.button>
                        </div>
                      </div>

                      {/* Right Column: 3D Parallax Bouquet Preview Card */}
                      <div
                        style={{
                          gridColumn: 'span 6',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <motion.div
                          className="builder-preview-card"
                          onMouseMove={handleCardMouseMove}
                          onMouseLeave={handleCardMouseLeave}
                          style={{
                            width: '100%',
                            maxWidth: '440px',
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(44, 62, 48, 0.08)',
                            borderRadius: '24px',
                            padding: '2.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            boxShadow: '0 30px 70px rgba(0,0,0,0.25)',
                            position: 'relative',
                            overflow: 'visible',
                            rotateX: tilt.y * 12,
                            rotateY: tilt.x * -12,
                            transformStyle: 'preserve-3d',
                          }}
                        >
                          {/* Dynamic Floating Badges based on active state */}
                          <AnimatePresence>
                            {builderOptions.roses && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -15 }}
                                className="badge-roses"
                                style={{
                                  backgroundColor: '#E5C3BA',
                                  color: '#522B32',
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  fontSize: '0.62rem',
                                  fontWeight: 600,
                                  boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                                  fontFamily: 'var(--font-sans)',
                                  letterSpacing: '0.05em',
                                }}
                              >
                                🌹 Premium Roses Added
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {builderOptions.ribbon && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.8, x: 20 }}
                                className="badge-ribbon"
                                style={{
                                  backgroundColor: '#2C3E30',
                                  color: '#FFFFFF',
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  fontSize: '0.62rem',
                                  fontWeight: 600,
                                  boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                                  fontFamily: 'var(--font-sans)',
                                  letterSpacing: '0.05em',
                                }}
                              >
                                🎀 Silk Ribbon Wrap
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {builderOptions.vase && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                                className="badge-vase"
                                style={{
                                  backgroundColor: '#522B32',
                                  color: '#FFFFFF',
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  fontSize: '0.62rem',
                                  fontWeight: 600,
                                  boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                                  fontFamily: 'var(--font-sans)',
                                  letterSpacing: '0.05em',
                                  border: '1px solid rgba(255,255,255,0.1)',
                                }}
                              >
                                🏺 Artisanal Glass Vase
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {builderOptions.card && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: -15 }}
                                className="badge-card"
                                style={{
                                  backgroundColor: '#FAF0EE',
                                  color: '#C98E8E',
                                  padding: '6px 12px',
                                  borderRadius: '20px',
                                  fontSize: '0.62rem',
                                  fontWeight: 600,
                                  boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
                                  fontFamily: 'var(--font-sans)',
                                  letterSpacing: '0.05em',
                                }}
                              >
                                📝 Calligraphy Note
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Floating Bouquet Preview Graphic */}
                          <div
                            className="float-bouquet"
                            style={{
                              width: '100%',
                              height: '320px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginBottom: '2rem',
                              position: 'relative',
                            }}
                          >
                            {/* Dynamic background glow based on options */}
                            <motion.div
                              animate={{
                                backgroundColor: builderOptions.roses ? '#FCECE8' : 'var(--color-accent-pink)',
                                scale: builderOptions.vase ? 1.1 : 1.0,
                              }}
                              transition={{ duration: 0.5 }}
                              style={{
                                position: 'absolute',
                                width: '240px',
                                height: '240px',
                                borderRadius: '50%',
                                zIndex: 1,
                              }}
                            />

                            {/* Interactive overlay elements on top of the image */}
                            <img
                              src={bouquetPreviewImg}
                              alt="Custom Bouquet Design"
                              style={{
                                width: '90%',
                                height: '95%',
                                objectFit: 'contain',
                                position: 'relative',
                                zIndex: 5,
                                filter: builderOptions.roses ? 'drop-shadow(0 15px 25px rgba(201,142,142,0.4))' : 'none',
                              }}
                            />

                            {/* Ribbon Wrapper Visual Overlay */}
                            {builderOptions.ribbon && (
                              <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{
                                  position: 'absolute',
                                  bottom: '25%',
                                  zIndex: 6,
                                  backgroundColor: '#E5C3BA',
                                  padding: '4px 14px',
                                  borderRadius: '10px',
                                  color: '#FFFFFF',
                                  fontFamily: 'var(--font-serif)',
                                  fontSize: '0.7rem',
                                  fontStyle: 'italic',
                                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                                }}
                              >
                                🎀 Silk Ribbon Knot
                              </motion.div>
                            )}
                          </div>

                          {/* Display selected specs dynamically */}
                          <div style={{ width: '100%' }}>
                            <div
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.65rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                color: 'var(--color-text-muted)',
                                marginBottom: '0.75rem',
                                textAlign: 'center',
                                fontWeight: 600,
                              }}
                            >
                              Arrangement Formula
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                borderTop: '1px dashed var(--color-border)',
                                paddingTop: '1rem',
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>Base Curation</span>
                                <span style={{ color: 'var(--color-text-primary)' }}>$75</span>
                              </div>

                              {builderOptions.roses && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#2C3E30', fontWeight: 500 }}
                                >
                                  <span>🌹 Reflexed Roses</span>
                                  <span>+$15</span>
                                </motion.div>
                              )}

                              {builderOptions.ribbon && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#2C3E30', fontWeight: 500 }}
                                >
                                  <span>🎀 Satin Ribbon wrap</span>
                                  <span>+$10</span>
                                </motion.div>
                              )}

                              {builderOptions.vase && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#2C3E30', fontWeight: 500 }}
                                >
                                  <span>🏺 Fine Glass Vase</span>
                                  <span>+$25</span>
                                </motion.div>
                              )}

                              {builderOptions.card && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#2C3E30', fontWeight: 500 }}
                                >
                                  <span>📝 Calligraphy Card</span>
                                  <span>+$5</span>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* ── SECTION 4: WHY CHOOSE US (Numbered Rows) ── */}
                <section
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: '#FDFBF9',
                  }}
                >
                  <div className="container">
                    <div className="grid-layout why-grid" style={{ alignItems: 'flex-start', gap: '5rem' }}>
                      {/* Left sticky heading */}
                      <div className="sticky-column" style={{ gridColumn: 'span 5' }}>
                        <motion.span
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.25em',
                            color: '#C98E8E',
                            display: 'block',
                            marginBottom: '1.25rem',
                            fontWeight: 600,
                          }}
                        >
                          The Fleur Pop Promise
                        </motion.span>
                        <motion.h2
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 }}
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                            color: 'var(--color-text-primary)',
                            lineHeight: '1.2',
                            marginBottom: '2rem',
                            fontWeight: 300,
                          }}
                        >
                          Why Every Client Chooses Fleur Pop
                        </motion.h2>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '60px' }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                          style={{ height: '1px', backgroundColor: '#C98E8E' }}
                        />
                      </div>

                      {/* Right numbered rows */}
                      <div style={{ gridColumn: 'span 7', display: 'flex', flexDirection: 'column' }}>
                        {[
                          {
                            num: '01',
                            icon: <Sparkles size={30} strokeWidth={1.5} color="#C98E8E" />,
                            title: 'Farm-Fresh, Peak-Bloom Flowers',
                            desc: 'Every stem is harvested at peak bloom from our partner high-altitude farms and arrives styled within 24 hours — never a day older.'
                          },
                          {
                            num: '02',
                            icon: <Truck size={30} strokeWidth={1.5} color="#C98E8E" />,
                            title: 'Guaranteed Same-Day Delivery',
                            desc: 'Our refrigerated courier fleet ensures your arrangement reaches its destination in perfect condition, the same day you order.'
                          },
                          {
                            num: '03',
                            icon: <ShieldCheck size={30} strokeWidth={1.5} color="#C98E8E" />,
                            title: 'Certified Couturier Craftsmanship',
                            desc: 'Each bouquet is individually compiled and signed off by a certified floral couturier — never rushed, never templated.'
                          }
                        ].map((item, i) => (
                          <motion.div
                            key={item.num}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="why-row"
                            style={{
                              display: 'flex',
                              gap: '2rem',
                              padding: '2.5rem 0',
                              borderBottom: '1px solid var(--color-border)',
                              alignItems: 'flex-start',
                            }}
                            whileHover={{ x: 6 }}
                          >
                            <div
                              className="why-number"
                              style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '2.5rem',
                                color: 'var(--color-accent-pink)',
                                fontWeight: 300,
                                lineHeight: 1,
                                minWidth: '3rem',
                                userSelect: 'none',
                              }}
                            >
                              {item.num}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                                {item.icon}
                                <h3
                                  style={{
                                    fontFamily: 'var(--font-serif)',
                                    fontSize: '1.25rem',
                                    color: 'var(--color-text-primary)',
                                    fontWeight: 400,
                                    margin: 0,
                                  }}
                                >
                                  {item.title}
                                </h3>
                              </div>
                              <p
                                style={{
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.88rem',
                                  color: 'var(--color-text-secondary)',
                                  lineHeight: '1.7',
                                  fontWeight: 300,
                                  margin: 0,
                                }}
                              >
                                {item.desc}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* ── SECTION 4.5: WEDDINGS & EVENTS (Bloom Bar & Editorial Florals) ── */}
                <section
                  ref={weddingsRef}
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: '#FFFFFF',
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.25em',
                          color: '#C98E8E',
                          display: 'block',
                          marginBottom: '1rem',
                          fontWeight: 500,
                        }}
                      >
                        Bespoke Floral Experiences
                      </span>

                      <h2
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                          color: 'var(--color-text-primary)',
                          margin: 0,
                        }}
                      >
                        Weddings & Grand Events
                      </h2>
                    </div>

                    <div className="grid-layout events-grid" style={{ gap: '3rem' }}>
                      {[
                        {
                          title: 'The Bloom Bar',
                          desc: 'Bring a mobile interactive flower bar station to your Davao event. Guests can select their own blooms and have our couturiers style customized mini-bouquets live.',
                          tag: 'Most Popular Event Feature',
                          color: '#522B32',
                          textColor: '#FFFFFF',
                        },
                        {
                          title: 'Bespoke Weddings',
                          desc: 'From editorial bridal bouquets to structural church installations and table settings, we compose dream aesthetics matching your precise palette.',
                          tag: 'Bridal Packages',
                          color: '#FDFBF9',
                          textColor: 'var(--color-text-primary)',
                          border: '1px solid var(--color-border)',
                        },
                        {
                          title: 'Corporate Installations',
                          desc: 'Bespoke large-scale structural displays, reflexed rose arrangements, and staging florals curated for boutique hotels, openings, and corporate galleries.',
                          tag: 'Showrooms & Launches',
                          color: '#FAF0EE',
                          textColor: 'var(--color-text-primary)',
                        }
                      ].map((service, index) => (
                        <motion.div
                          key={service.title}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: index * 0.15 }}
                          whileHover={{ y: -8 }}
                          className="events-card"
                          style={{
                            gridColumn: 'span 4',
                            backgroundColor: service.color,
                            color: service.textColor,
                            border: service.border || 'none',
                            padding: '3rem 2.5rem',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '380px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.03)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                          }}
                        >
                          <div>
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.62rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 600,
                                color: service.textColor === '#FFFFFF' ? 'var(--color-accent-rose)' : '#C98E8E',
                                display: 'block',
                                marginBottom: '1.5rem',
                              }}
                            >
                              {service.tag}
                            </span>
                            <h3
                              style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '1.8rem',
                                color: service.textColor,
                                marginBottom: '1.5rem',
                                fontWeight: 300,
                              }}
                            >
                              {service.title}
                            </h3>
                            <p
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.92rem',
                                lineHeight: '1.7',
                                opacity: 0.85,
                                fontWeight: 300,
                              }}
                            >
                              {service.desc}
                            </p>
                          </div>

                          <motion.button
                            onClick={() => alert(`Inquire about ${service.title} bookings at fleurpopdavao@gmail.com`)}
                            {...hoverProps}
                            style={{
                              marginTop: '2.5rem',
                              padding: '0.8rem 1.8rem',
                              backgroundColor: service.textColor === '#FFFFFF' ? '#FFFFFF' : 'var(--color-text-primary)',
                              color: service.textColor === '#FFFFFF' ? '#522B32' : '#FFFFFF',
                              border: 'none',
                              borderRadius: '4px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.72rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              fontWeight: 600,
                              cursor: 'pointer',
                              alignSelf: 'flex-start',
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Book Service
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* ── SECTION 5: CUSTOMER STORIES (Horizontal Carousel) ── */}
                <section
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: 'var(--color-accent-pink)',
                    borderTop: '1px solid var(--color-border)',
                    borderBottom: '1px solid var(--color-border)',
                    overflow: 'hidden',
                  }}
                >
                  <div className="container">
                    {/* Section Header */}
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.25em',
                          color: '#C98E8E',
                          display: 'block',
                          marginBottom: '1rem',
                          fontWeight: 500,
                        }}
                      >
                        Client Journals & Feedback
                      </span>

                      <h2
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                          color: 'var(--color-text-primary)',
                          margin: 0,
                        }}
                      >
                        Customer Stories
                      </h2>
                    </div>
                  </div>

                  {/* Drag hint label */}
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.7rem',
                      color: 'var(--color-text-secondary)',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}>
                      <span>←</span> drag or swipe to explore all reviews <span>→</span>
                    </span>
                  </div>

                  {/* Mouse-Draggable Framer Motion Carousel */}
                  <motion.div
                    ref={carouselRef}
                    className="testimonials-carousel"
                    drag="x"
                    dragConstraints={{ right: 0, left: -carouselDragWidth }}
                    dragElastic={0.08}
                    style={{
                      display: 'flex',
                      gap: '1.75rem',
                      paddingLeft: 'max(2rem, calc((100vw - 1440px) / 2 + 4rem))',
                      paddingRight: '4rem',
                      paddingBottom: '1.5rem',
                      cursor: 'grab',
                      userSelect: 'none',
                    }}
                    whileTap={{ cursor: 'grabbing' }}
                  >
                    {TESTIMONIALS.map((test, index) => (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: index * 0.1 }}
                        style={{
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(44, 62, 48, 0.06)',
                          padding: '2.5rem 2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          minWidth: '290px',
                          maxWidth: '310px',
                          flexShrink: 0,
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(28, 46, 32, 0.03), 0 2px 6px rgba(0, 0, 0, 0.01)',
                          pointerEvents: 'none',
                        }}
                        className="testimonial-card"
                      >
                        {/* Stars */}
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '1.25rem' }}>
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12} fill="#C98E8E" stroke="none" />
                          ))}
                        </div>

                        {/* Quote */}
                        <p
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '0.98rem',
                            fontStyle: 'italic',
                            color: 'var(--color-text-primary)',
                            lineHeight: '1.7',
                            marginBottom: '2rem',
                            flex: 1,
                            fontWeight: 300,
                          }}
                        >
                          "{test.quote}"
                        </p>

                        {/* Author row */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            borderTop: '1px solid rgba(44, 62, 48, 0.08)',
                            paddingTop: '1.25rem',
                            marginTop: 'auto',
                          }}
                        >
                          <div
                            style={{
                              width: '38px',
                              height: '38px',
                              borderRadius: '50%',
                              border: '1px solid rgba(201, 142, 142, 0.4)',
                              backgroundColor: '#FCF5F3',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.72rem',
                              color: '#C98E8E',
                              fontWeight: 700,
                              flexShrink: 0,
                              boxShadow: 'inset 0 2px 4px rgba(201,142,142,0.1)',
                            }}
                          >
                            {test.initials}
                          </div>
                          <div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                              {test.name}
                            </div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                              {test.role}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </section>

                {/* ── CTA SECTION — Full Width Call to Action with Scroll Parallax Background ── */}
                <section
                  className="cta-section"
                  style={{
                    padding: '10rem 0',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundColor: '#112217',
                  }}
                >
                  {/* Parallax Background Image */}
                  <motion.div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `url(${heroBg2})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      y: ctaBgY,
                      scale: 1.25, // buffer space for scroll translation
                      zIndex: 1,
                    }}
                  />

                  {/* Sophisticated Dark Charcoal/Green Overlay for High Contrast */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to bottom, rgba(17, 24, 19, 0.8) 0%, rgba(17, 24, 19, 0.9) 100%)',
                      zIndex: 2,
                      pointerEvents: 'none',
                    }}
                  />

                  <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <motion.span
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.3em',
                        color: 'var(--color-accent-rose)',
                        display: 'block',
                        marginBottom: '1.25rem',
                        fontWeight: 500,
                      }}
                    >
                      Limited Seasonal Availability
                    </motion.span>

                    <motion.h2
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                        color: '#FFFFFF',
                        margin: '0 auto 1.5rem auto',
                        maxWidth: '700px',
                        lineHeight: '1.15',
                      }}
                    >
                      Ready to Experience Floral Luxury?
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.25 }}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '1rem',
                        color: 'rgba(255,255,255,0.7)',
                        maxWidth: '480px',
                        margin: '0 auto 3rem auto',
                        lineHeight: '1.6',
                        fontWeight: 300,
                      }}
                    >
                      Order your signature arrangement today and discover why tastemakers worldwide trust Fleur Pop for life's most precious moments.
                    </motion.p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1.5rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <motion.button
                        onClick={() => scrollTo(featuredRef)}
                        {...hoverProps}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35, duration: 0.5 }}
                        style={{
                          padding: '1.1rem 2.4rem',
                          backgroundColor: '#FFFFFF',
                          color: 'var(--color-text-primary)',
                          border: 'none',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                        whileHover={{ scale: 1.04, backgroundColor: 'var(--color-accent-pink)' }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Shop Collection
                      </motion.button>

                      <motion.button
                        onClick={() => scrollTo(configuratorRef)}
                        {...hoverProps}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.45, duration: 0.5 }}
                        style={{
                          padding: '1.1rem 2.4rem',
                          backgroundColor: 'transparent',
                          color: '#FFFFFF',
                          border: '1px solid rgba(255,255,255,0.3)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          fontWeight: 400,
                          cursor: 'pointer',
                        }}
                        whileHover={{ scale: 1.04, borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.06)' }}
                        whileTap={{ scale: 0.96 }}
                      >
                        Build Your Bouquet
                      </motion.button>
                    </div>
                  </div>
                </section>

                {/* ── SECTION 5.5: ATELIER HOURS & LOCATION ── */}
                <section
                  ref={locationRef}
                  style={{
                    padding: 'var(--spacing-xl) 0',
                    backgroundColor: '#FDFBF9',
                    borderTop: '1px solid var(--color-border)',
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <div className="container">
                    <div className="grid-layout location-grid" style={{ alignItems: 'center', gap: '5rem' }}>
                      {/* Left Column: Location details */}
                      <div style={{ gridColumn: 'span 6' }}>
                        <motion.span
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.25em',
                            color: '#C98E8E',
                            display: 'block',
                            marginBottom: '1.25rem',
                            fontWeight: 600,
                          }}
                        >
                          Visit Our Davao Studio
                        </motion.span>
                        <motion.h2
                          initial={{ opacity: 0, y: 25 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                            color: 'var(--color-text-primary)',
                            lineHeight: '1.2',
                            marginBottom: '2.5rem',
                            fontWeight: 300,
                          }}
                        >
                          Jacinto St., Davao City
                        </motion.h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '10px', backgroundColor: '#FAF0EE', borderRadius: '50%', color: '#C98E8E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <MapPin size={22} />
                            </div>
                            <div>
                              <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px', margin: 0 }}>Atelier Location</h4>
                              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6', fontWeight: 300, margin: '6px 0 0 0' }}>
                                Jacinto St. (directly behind Ateneo de Davao University - AdDU),<br />Davao City, 8000, Philippines
                              </p>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '10px', backgroundColor: '#FAF0EE', borderRadius: '50%', color: '#C98E8E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <Clock size={22} />
                            </div>
                            <div>
                              <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px', margin: 0 }}>Atelier Hours</h4>
                              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6', fontWeight: 300, margin: '6px 0 0 0' }}>
                                <strong>Monday to Saturday:</strong> 10:30 AM – 7:30 PM<br />
                                <strong>Sunday:</strong> 12:00 PM – 3:30 PM
                              </p>
                            </div>
                          </div>
                        </div>

                        <div style={{ marginTop: '3rem' }}>
                          <motion.a
                            href="https://maps.google.com/?q=Jacinto+St+Ateneo+de+Davao+University"
                            target="_blank"
                            rel="noopener noreferrer"
                            {...hoverProps}
                            style={{
                              padding: '1.1rem 2.4rem',
                              backgroundColor: 'var(--color-text-primary)',
                              color: '#FFFFFF',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.15em',
                              fontWeight: 500,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '10px',
                              textDecoration: 'none',
                            }}
                            whileHover={{ scale: 1.04, backgroundColor: '#522B32' }}
                            whileTap={{ scale: 0.96 }}
                          >
                            Get Directions
                            <ArrowRight size={14} />
                          </motion.a>
                        </div>
                      </div>

                      {/* Right Column: Stylized Map Mockup */}
                      <div style={{ gridColumn: 'span 6', position: 'relative' }}>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.96 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          className="location-map"
                          style={{
                            position: 'relative',
                            height: '420px',
                            backgroundColor: '#FFFFFF',
                            border: '1px solid var(--color-border)',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px rgba(0,0,0,0.04)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {/* Grid Background Mockup */}
                          <div
                            style={{
                              position: 'absolute',
                              inset: 0,
                              backgroundImage: 'radial-gradient(rgba(201,142,142,0.1) 1.5px, transparent 1.5px)',
                              backgroundSize: '24px 24px',
                              opacity: 0.8,
                            }}
                          />

                          {/* Stylized Street Lines */}
                          <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
                            <line x1="0" y1="180" x2="100%" y2="180" stroke="rgba(0,0,0,0.06)" strokeWidth="80" />
                            <line x1="0" y1="180" x2="100%" y2="180" stroke="#C98E8E" strokeWidth="2" strokeDasharray="6,6" opacity="0.3" />

                            <line x1="300" y1="0" x2="300" y2="100%" stroke="rgba(0,0,0,0.06)" strokeWidth="60" />
                            <line x1="300" y1="0" x2="300" y2="100%" stroke="#C98E8E" strokeWidth="2" strokeDasharray="6,6" opacity="0.3" />

                            {/* Ateneo de Davao representation */}
                            <rect x="30" y="40" width="220" height="100" rx="10" fill="rgba(244,239,233,0.7)" stroke="rgba(44,62,48,0.1)" strokeWidth="1" />
                          </svg>

                          {/* Ateneo label */}
                          <div
                            style={{
                              position: 'absolute',
                              left: '45px',
                              top: '75px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.72rem',
                              letterSpacing: '0.15em',
                              textTransform: 'uppercase',
                              color: 'var(--color-text-secondary)',
                              fontWeight: 600,
                            }}
                          >
                            Ateneo de Davao Campus
                          </div>

                          {/* Jacinto St Label */}
                          <div
                            style={{
                              position: 'absolute',
                              left: '20px',
                              top: '172px',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.62rem',
                              letterSpacing: '0.2em',
                              textTransform: 'uppercase',
                              color: '#C98E8E',
                              fontWeight: 700,
                              transform: 'translateY(-50%)',
                            }}
                          >
                            Jacinto Street
                          </div>

                          {/* Pin locator overlay */}
                          <motion.div
                            className="map-pin"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            style={{
                              position: 'absolute',
                              left: '300px',
                              top: '180px',
                              transform: 'translate(-50%, -50%)',
                              zIndex: 10,
                            }}
                          >
                            {/* Outer pulse */}
                            <div
                              style={{
                                position: 'absolute',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(82,43,50,0.15)',
                                transform: 'translate(-30%, -30%)',
                              }}
                            />
                            {/* Inner pin */}
                            <div
                              style={{
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                backgroundColor: '#522B32',
                                border: '3px solid #FFFFFF',
                                boxShadow: '0 8px 20px rgba(82,43,50,0.4)',
                              }}
                            />
                          </motion.div>

                          {/* Fleur Pop Label */}
                          <div
                            className="map-label-fleurpop"
                            style={{
                              position: 'absolute',
                              left: '330px',
                              top: '165px',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid var(--color-border)',
                              borderRadius: '8px',
                              padding: '10px 16px',
                              boxShadow: '0 10px 25px rgba(0,0,0,0.06)',
                              zIndex: 12,
                            }}
                          >
                            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '2px' }}>
                              Fleur Pop Davao
                            </div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.58rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
                              Jacinto St. Back of AdDU
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {currentView === 'product-detail' && selectedProductForDetail && (
              <section
                style={{
                  paddingTop: 'calc(var(--header-height) + 4rem)',
                  paddingBottom: '8rem',
                  backgroundColor: 'var(--color-bg-primary)',
                  minHeight: '80vh',
                }}
              >
                <div className="container">
                  {/* Breadcrumbs */}
                  <div style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    color: 'var(--color-text-muted)',
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'center',
                    marginBottom: '2.5rem',
                  }}>
                    <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('home')}>Home</span>
                    <span>/</span>
                    <span style={{ cursor: 'pointer' }} onClick={() => setCurrentView('shop')}>Flowers Collection</span>
                    <span>/</span>
                    <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{selectedProductForDetail.name}</span>
                  </div>

                  {/* Main Grid: Left Image / Right Details */}
                  <div
                    className="pdp-layout-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.1fr 1fr',
                      gap: '4.5rem',
                      alignItems: 'flex-start',
                    }}
                  >
                    {/* LEFT COLUMN: Media Showcase */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="pdp-main-image"
                        style={{
                          backgroundColor: selectedProductForDetail.color,
                          borderRadius: '16px',
                          overflow: 'hidden',
                          height: '520px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(0,0,0,0.05)',
                          boxShadow: '0 20px 45px rgba(0,0,0,0.03)',
                        }}
                      >
                        <img
                          src={selectedProductForDetail.image}
                          alt={selectedProductForDetail.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      </motion.div>

                      {/* Small trust badges under image */}
                      <div className="pdp-trust-badges" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '1rem',
                        marginTop: '0.5rem',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                          <ShieldCheck size={18} color="#C98E8E" />
                          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>Freshness Guarantee</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                          <Truck size={18} color="#C98E8E" />
                          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>Same-Day Delivery</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: '#FFFFFF', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                          <Sparkles size={18} color="#C98E8E" />
                          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>Luxury Gift Wrap</span>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: Details + Interactive Add-ons */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      {/* Name, Category and Price */}
                      <div>
                        <span style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          color: '#C98E8E',
                          fontWeight: 600,
                          display: 'block',
                          marginBottom: '0.5rem',
                        }}>
                          {selectedProductForDetail.category}
                        </span>

                        <h1 className="pdp-product-title" style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '3rem',
                          color: 'var(--color-text-primary)',
                          fontWeight: 400,
                          margin: '0 0 1rem 0',
                          lineHeight: '1.1',
                        }}>
                          {selectedProductForDetail.name}
                        </h1>

                        <div className="pdp-rating-row" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                          <div style={{ display: 'flex', gap: '3px', color: '#111111' }}>
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={15}
                                fill={i < selectedProductForDetail.rating ? 'currentColor' : 'none'}
                                strokeWidth={1.5}
                                color={i < selectedProductForDetail.rating ? 'currentColor' : 'var(--color-text-muted)'}
                              />
                            ))}
                            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginLeft: '6px' }}>(4.8 Rating)</span>
                          </div>
                          <span style={{ display: 'inline-block', width: '1px', height: '12px', backgroundColor: 'var(--color-border)' }} />
                          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'green', fontWeight: 500 }}>In stock (Jacinto St. Atelier)</span>
                        </div>

                        {/* Price badge */}
                        <div className="pdp-price-row" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span className="pdp-price-text" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '2rem',
                            fontWeight: 600,
                            color: 'var(--color-text-primary)',
                          }}>
                            ${(selectedProductForDetail.price + GIFT_OPTIONS.filter(g => selectedGifts.includes(g.id)).reduce((sum, g) => sum + g.price, 0)).toFixed(2)}
                          </span>

                          {selectedProductForDetail.discount && (
                            <span style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.78rem',
                              backgroundColor: '#E5D0D0',
                              color: '#522B32',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontWeight: 600,
                            }}>
                              Save {selectedProductForDetail.discount}%
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Description */}
                      <div style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '1.5rem 0' }}>
                        <p style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.98rem',
                          color: 'var(--color-text-secondary)',
                          lineHeight: '1.8',
                          fontWeight: 300,
                          margin: 0,
                        }}>
                          {selectedProductForDetail.description}
                        </p>
                      </div>

                      {/* ── BESPOKE COMPLEMENTARY GIFTS SECTION (Before Add to Cart) ── */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.25rem' }}>
                          <h3 style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.92rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 600,
                            color: 'var(--color-text-primary)',
                            margin: 0,
                          }}>
                            Make it Extra Special
                          </h3>
                          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                            Add optional gift items
                          </span>
                        </div>

                        {/* Gifts options selection grid */}
                        <div className="pdp-gifts-grid" style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(2, 1fr)',
                          gap: '1rem',
                        }}>
                          {GIFT_OPTIONS.map(gift => {
                            const isSelected = selectedGifts.includes(gift.id);
                            return (
                              <div
                                key={gift.id}
                                onClick={() => {
                                  setSelectedGifts(prev =>
                                    prev.includes(gift.id)
                                      ? prev.filter(id => id !== gift.id)
                                      : [...prev, gift.id]
                                  );
                                }}
                                style={{
                                  border: isSelected ? '2px solid #522B32' : '1px solid var(--color-border)',
                                  borderRadius: '10px',
                                  padding: '1rem',
                                  backgroundColor: isSelected ? '#FAF5F5' : '#FFFFFF',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  gap: '12px',
                                  alignItems: 'flex-start',
                                  transition: 'all 0.25s ease',
                                  position: 'relative',
                                }}
                              >
                                {/* Gift Icon/Emoji */}
                                <div style={{ fontSize: '1.6rem', lineHeight: '1', marginTop: '2px' }}>
                                  {gift.icon}
                                </div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3px' }}>
                                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                                    {gift.name}
                                  </span>
                                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', color: 'var(--color-text-muted)', lineHeight: '1.3', fontWeight: 300 }}>
                                    {gift.description}
                                  </span>
                                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 600, color: '#C98E8E', marginTop: '4px' }}>
                                    +${gift.price.toFixed(2)}
                                  </span>
                                </div>

                                {/* Selection indicator circle */}
                                <div style={{
                                  width: '16px',
                                  height: '16px',
                                  borderRadius: '50%',
                                  border: isSelected ? '5px solid #522B32' : '1px solid var(--color-border)',
                                  backgroundColor: '#FFFFFF',
                                  position: 'absolute',
                                  top: '12px',
                                  right: '12px',
                                  transition: 'border 0.2s',
                                }} />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Add to Cart Actions Row */}
                      <div className="pdp-actions-row" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', marginTop: '1rem' }}>
                        {/* PDP Qty selector */}
                        <div className="pdp-qty-selector" style={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '1px solid var(--color-border)',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          height: '48px',
                        }}>
                          <button
                            onClick={() => setDetailQty(prev => Math.max(1, prev - 1))}
                            style={{ width: '40px', height: '100%', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-primary)' }}
                          >
                            <Minus size={13} strokeWidth={2} />
                          </button>
                          <span style={{ minWidth: '32px', textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 500 }}>
                            {detailQty}
                          </span>
                          <button
                            onClick={() => setDetailQty(prev => prev + 1)}
                            style={{ width: '40px', height: '100%', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-primary)' }}
                          >
                            <Plus size={13} strokeWidth={2} />
                          </button>
                        </div>

                        {/* PDP Add to Cart Trigger */}
                        <motion.button
                          className="pdp-add-to-cart-btn"
                          onClick={() => handleAddToCart(selectedProductForDetail, detailQty, selectedGifts)}
                          whileTap={{ scale: 0.98 }}
                          style={{
                            flex: 1,
                            height: '48px',
                            backgroundColor: addingIds.includes(selectedProductForDetail.id) ? '#2C3E30' : 'var(--color-text-primary)',
                            color: '#FFFFFF',
                            border: 'none',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 500,
                            cursor: 'pointer',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                          }}
                        >
                          {addingIds.includes(selectedProductForDetail.id) ? (
                            <>
                              <Check size={16} />
                              Added to Cart
                            </>
                          ) : (
                            <>
                              <ShoppingBag size={15} />
                              Add Arrangement to Cart
                            </>
                          )}
                        </motion.button>
                      </div>

                      {/* Back links */}
                      <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
                        <button
                          onClick={() => setCurrentView('shop')}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-text-secondary)',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            textDecoration: 'underline',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          ← Back to Flowers Collection
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {currentView === 'contact' && (
              <>
                {/* ── CONTACT HERO BANNER (Top) ── */}
                <section
                  className="contact-hero"
                  style={{
                    padding: '9rem 0 9rem 0',
                    backgroundImage: `linear-gradient(rgba(82, 43, 50, 0.62), rgba(82, 43, 50, 0.82)), url(${pinkFloralShowcaseImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: '#FFFFFF',
                    textAlign: 'center',
                    marginBottom: '4rem',
                  }}
                >
                  <div className="container">
                    <span style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.25em',
                      color: 'var(--color-accent-rose)',
                      display: 'block',
                      marginBottom: '0.5rem',
                      fontWeight: 600,
                    }}>
                      Get in Touch
                    </span>
                    <h1 style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                      color: '#FFFFFF',
                      margin: 0,
                      fontWeight: 300,
                      letterSpacing: '0.02em',
                    }}>
                      Contact Us
                    </h1>
                  </div>
                </section>

                <section
                  style={{
                    paddingBottom: '8rem',
                    backgroundColor: 'var(--color-bg-primary)',
                    minHeight: '60vh',
                  }}
                >
                  <div className="container">
                    {/* Split Layout Grid */}
                    <div
                      className="contact-layout-grid"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1.1fr 0.9fr',
                        gap: '4.5rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      {/* LEFT COLUMN: Interactive Form */}
                      <div
                        className="contact-form-card"
                        style={{
                          backgroundColor: '#FFFFFF',
                          padding: '2.5rem',
                          borderRadius: '16px',
                          border: '1px solid rgba(0, 0, 0, 0.05)',
                          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.02)',
                        }}
                      >
                        <h2 style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.8rem',
                          fontWeight: 400,
                          color: 'var(--color-text-primary)',
                          marginBottom: '1.5rem',
                          margin: 0,
                        }}>
                          Send a Message
                        </h2>
                        <p style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.9rem',
                          color: 'var(--color-text-secondary)',
                          marginBottom: '2rem',
                          lineHeight: '1.5',
                          fontWeight: 300,
                        }}>
                          Whether you are planning custom designs for a Davao event, custom wedding bouquets, or have a simple inquiry, we are here to craft your vision.
                        </p>

                        {contactSubmitted ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={{
                              textAlign: 'center',
                              padding: '3rem 1.5rem',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '1.25rem',
                            }}
                          >
                            <div style={{
                              width: '64px',
                              height: '64px',
                              borderRadius: '50%',
                              backgroundColor: '#FAF5F5',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#522B32',
                              fontSize: '1.5rem',
                            }}>
                              <Check size={28} />
                            </div>
                            <h3 style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: '1.5rem',
                              color: 'var(--color-text-primary)',
                              margin: 0,
                            }}>
                              Message Sent Successfully
                            </h3>
                            <p style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.92rem',
                              color: 'var(--color-text-muted)',
                              lineHeight: '1.6',
                              maxWidth: '380px',
                              margin: 0,
                            }}>
                              Thank you for reaching out to Fleur Pop. Our Davao florists will review your request and get back to you within 24 hours.
                            </p>
                            <motion.button
                              onClick={() => {
                                setContactName('');
                                setContactEmail('');
                                setContactSubject('');
                                setContactMessage('');
                                setContactSubmitted(false);
                              }}
                              whileTap={{ scale: 0.95 }}
                              style={{
                                padding: '10px 24px',
                                backgroundColor: 'var(--color-text-primary)',
                                color: '#FFFFFF',
                                border: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                marginTop: '1rem',
                              }}
                            >
                              Send Another Message
                            </motion.button>
                          </motion.div>
                        ) : (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (contactName && contactEmail && contactMessage) {
                                setContactSubmitted(true);
                              }
                            }}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '1.5rem',
                            }}
                          >
                            {/* Name Input */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Your Name *</label>
                              <input
                                type="text"
                                required
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                placeholder="Juan Dela Cruz"
                                style={{
                                  padding: '12px 16px',
                                  border: '1px solid var(--color-border)',
                                  borderRadius: '4px',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.9rem',
                                  color: 'var(--color-text-primary)',
                                  outline: 'none',
                                  transition: 'border-color 0.25s',
                                }}
                                className="contact-input"
                              />
                            </div>

                            {/* Email Input */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Email Address *</label>
                              <input
                                type="email"
                                required
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                placeholder="juan@example.com"
                                style={{
                                  padding: '12px 16px',
                                  border: '1px solid var(--color-border)',
                                  borderRadius: '4px',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.9rem',
                                  color: 'var(--color-text-primary)',
                                  outline: 'none',
                                  transition: 'border-color 0.25s',
                                }}
                                className="contact-input"
                              />
                            </div>

                            {/* Subject Input */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Subject</label>
                              <input
                                type="text"
                                value={contactSubject}
                                onChange={(e) => setContactSubject(e.target.value)}
                                placeholder="Custom Bouquet Consultation"
                                style={{
                                  padding: '12px 16px',
                                  border: '1px solid var(--color-border)',
                                  borderRadius: '4px',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.9rem',
                                  color: 'var(--color-text-primary)',
                                  outline: 'none',
                                  transition: 'border-color 0.25s',
                                }}
                                className="contact-input"
                              />
                            </div>

                            {/* Message Textarea */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-secondary)', fontWeight: 600 }}>Your Message *</label>
                              <textarea
                                required
                                rows={5}
                                value={contactMessage}
                                onChange={(e) => setContactMessage(e.target.value)}
                                placeholder="Tell us about the arrangement or custom designs you would like to order..."
                                style={{
                                  padding: '12px 16px',
                                  border: '1px solid var(--color-border)',
                                  borderRadius: '4px',
                                  fontFamily: 'var(--font-sans)',
                                  fontSize: '0.9rem',
                                  color: 'var(--color-text-primary)',
                                  outline: 'none',
                                  resize: 'vertical',
                                  transition: 'border-color 0.25s',
                                }}
                                className="contact-input"
                              />
                            </div>

                            {/* Submit button */}
                            <motion.button
                              type="submit"
                              whileTap={{ scale: 0.98 }}
                              style={{
                                padding: '14px',
                                backgroundColor: 'var(--color-text-primary)',
                                color: '#FFFFFF',
                                border: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.8rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                fontWeight: 500,
                                cursor: 'pointer',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                marginTop: '0.5rem',
                              }}
                            >
                              <Send size={14} />
                              Send Message
                            </motion.button>
                          </form>
                        )}
                      </div>

                      {/* RIGHT COLUMN: Details & Google Map Embed */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        {/* Contact Info Card */}
                        <div
                          className="contact-info-card"
                          style={{
                            backgroundColor: '#FFFFFF',
                            padding: '2.5rem',
                            borderRadius: '16px',
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.02)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1.5rem',
                          }}
                        >
                          <h2 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.8rem',
                            fontWeight: 400,
                            color: 'var(--color-text-primary)',
                            margin: 0,
                          }}>
                            Atelier Info
                          </h2>

                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ color: '#C98E8E', marginTop: '3px' }}><MapPin size={18} /></div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', fontWeight: 600 }}>Location</span>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--color-text-primary)', fontWeight: 400 }}>
                                Jacinto St., Davao City (Directly behind Ateneo de Davao)
                              </span>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ color: '#C98E8E', marginTop: '3px' }}><Clock size={18} /></div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', fontWeight: 600 }}>Studio Hours</span>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--color-text-primary)', fontWeight: 400, lineHeight: '1.4' }}>
                                Monday - Saturday: 10:30 AM – 7:30 PM<br />
                                Sunday: 12:00 PM – 3:30 PM
                              </span>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ color: '#C98E8E', marginTop: '3px' }}><Send size={18} /></div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', fontWeight: 600 }}>Direct Contact</span>
                              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--color-text-primary)', fontWeight: 400 }}>
                                Phone: +63 912 345 6789<br />
                                Email: hello@fleurpop.com
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Custom Mockup Map Container */}
                        <div style={{ position: 'relative' }}>
                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="location-map contact-map-container"
                            style={{
                              position: 'relative',
                              height: '420px',
                              backgroundColor: '#FFFFFF',
                              border: '1px solid var(--color-border)',
                              borderRadius: '24px',
                              overflow: 'hidden',
                              boxShadow: '0 25px 50px rgba(0,0,0,0.04)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {/* Grid Background Mockup */}
                            <div
                              style={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'radial-gradient(rgba(201,142,142,0.1) 1.5px, transparent 1.5px)',
                                backgroundSize: '24px 24px',
                                opacity: 0.8,
                              }}
                            />

                            {/* Stylized Street Lines */}
                            <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
                              <line x1="0" y1="180" x2="100%" y2="180" stroke="rgba(0,0,0,0.06)" strokeWidth="80" />
                              <line x1="0" y1="180" x2="100%" y2="180" stroke="#C98E8E" strokeWidth="2" strokeDasharray="6,6" opacity="0.3" />

                              <line x1="300" y1="0" x2="300" y2="100%" stroke="rgba(0,0,0,0.06)" strokeWidth="60" />
                              <line x1="300" y1="0" x2="300" y2="100%" stroke="#C98E8E" strokeWidth="2" strokeDasharray="6,6" opacity="0.3" />

                              {/* Ateneo de Davao representation */}
                              <rect x="30" y="40" width="220" height="100" rx="10" fill="rgba(244,239,233,0.7)" stroke="rgba(44,62,48,0.1)" strokeWidth="1" />
                            </svg>

                            {/* Ateneo label */}
                            <div
                              className="contact-map-ateneo-label"
                              style={{
                                position: 'absolute',
                                left: '45px',
                                top: '75px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.72rem',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                color: 'var(--color-text-secondary)',
                                fontWeight: 600,
                              }}
                            >
                              Ateneo de Davao Campus
                            </div>

                            {/* Jacinto St Label */}
                            <div
                              className="contact-map-street-label"
                              style={{
                                position: 'absolute',
                                left: '20px',
                                top: '172px',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.62rem',
                                letterSpacing: '0.2em',
                                textTransform: 'uppercase',
                                color: '#C98E8E',
                                fontWeight: 700,
                                transform: 'translateY(-50%)',
                              }}
                            >
                              Jacinto Street
                            </div>

                            {/* Pin locator overlay */}
                            <motion.div
                              className="map-pin"
                              animate={{ scale: [1, 1.15, 1] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                              style={{
                                position: 'absolute',
                                left: '300px',
                                top: '180px',
                                transform: 'translate(-50%, -50%)',
                                zIndex: 10,
                              }}
                            >
                              {/* Outer pulse */}
                              <div
                                style={{
                                  position: 'absolute',
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '50%',
                                  backgroundColor: 'rgba(82,43,50,0.15)',
                                  transform: 'translate(-30%, -30%)',
                                }}
                              />
                              {/* Inner pin */}
                              <div
                                style={{
                                  width: '16px',
                                  height: '16px',
                                  borderRadius: '50%',
                                  backgroundColor: '#522B32',
                                  border: '3px solid #FFFFFF',
                                  boxShadow: '0 2px 10px rgba(82,43,50,0.3)',
                                  position: 'relative',
                                  zIndex: 2,
                                }}
                              />
                            </motion.div>

                            {/* Davao Atelier Marker text */}
                            <div
                              className="contact-map-marker-text"
                              style={{
                                position: 'absolute',
                                left: '320px',
                                top: '165px',
                                fontFamily: 'var(--font-serif)',
                                fontSize: '0.8rem',
                                fontStyle: 'italic',
                                color: '#522B32',
                                fontWeight: 600,
                                backgroundColor: '#FFFFFF',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
                                border: '1px solid rgba(82,43,50,0.1)',
                                pointerEvents: 'none',
                                zIndex: 11,
                              }}
                            >
                              Fleur Pop Atelier
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {currentView === 'shop' && (
              <>
                {/* ── SHOP HERO BANNER (Top) ── */}
                <section
                  style={{
                    padding: '8rem 0 6rem 0',
                    backgroundImage: `linear-gradient(rgba(82, 43, 50, 0.62), rgba(82, 43, 50, 0.82)), url(${flowerImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: '#FFFFFF',
                    textAlign: 'center',
                    position: 'relative',
                    marginTop: 'var(--header-height)',
                  }}
                >
                  <div className="container">
                    <span style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3em',
                      color: 'var(--color-accent-rose)',
                      display: 'block',
                      marginBottom: '1.25rem',
                      fontWeight: 500,
                    }}>
                      Fleur Pop Davao Collection
                    </span>
                    <h1 style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                      color: '#FFFFFF',
                      marginBottom: '1.5rem',
                      lineHeight: 1.1,
                      fontWeight: 300,
                      letterSpacing: '0.02em',
                    }}>
                      Our Flowers Collection
                    </h1>
                    <p style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.98rem',
                      color: '#E4EDE7',
                      maxWidth: '560px',
                      margin: '0 auto',
                      lineHeight: '1.7',
                      fontWeight: 300,
                      letterSpacing: '0.02em',
                    }}>
                      Discover our range of editorial arrangements, curated with fresh stems hand-picked daily at Jacinto St. back of AdDU.
                    </p>
                  </div>
                </section>

                {/* ── SHOP SPLIT LAYOUT (Sidebar + Products) ── */}
                <section
                  style={{
                    paddingTop: '4rem',
                    paddingBottom: '8rem',
                    backgroundColor: 'var(--color-bg-primary)',
                  }}
                >
                  <div className="container">
                    <div
                      className="shop-main-layout"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '260px 1fr',
                        gap: '3.5rem',
                        alignItems: 'flex-start',
                      }}
                    >
                      {/* LEFT SIDEBAR: Accordion Filters */}
                      <aside className="shop-sidebar" style={{ position: 'sticky', top: '100px' }}>
                        {/* Title & Clear Filters link */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                          <span style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 600,
                            color: 'var(--color-text-primary)'
                          }}>
                            Filters
                          </span>
                          {(shopCategory !== 'All' || shopPriceFilter !== 'all' || shopColorFilter !== 'all' || shopRatingFilter !== null || shopSearch !== '') && (
                            <button
                              onClick={() => {
                                setShopCategory('All');
                                setShopPriceFilter('all');
                                setShopColorFilter('all');
                                setShopRatingFilter(null);
                                setShopSearch('');
                              }}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#C98E8E',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.75rem',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                                padding: 0,
                                fontWeight: 500,
                              }}
                            >
                              Clear all
                            </button>
                          )}
                        </div>

                        {/* ACCORDION 1: CATEGORY */}
                        <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
                          <button
                            onClick={() => setCategoryAccordionOpen(!categoryAccordionOpen)}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              width: '100%',
                              background: 'none',
                              border: 'none',
                              padding: '8px 0',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              cursor: 'pointer',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <span>Category</span>
                            <span style={{ transform: categoryAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</span>
                          </button>
                          {categoryAccordionOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.75rem', paddingLeft: '4px' }}>
                              {['All', 'Signature Collection', 'Classic Curation', 'Exotic Minimalist', 'Seasonal Focus', 'Preserved Blooms'].map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => setShopCategory(cat)}
                                  style={{
                                    textAlign: 'left',
                                    background: 'none',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.85rem',
                                    color: shopCategory === cat ? '#C98E8E' : 'var(--color-text-secondary)',
                                    fontWeight: shopCategory === cat ? 500 : 300,
                                    cursor: 'pointer',
                                    padding: '2px 0',
                                    transition: 'color 0.2s',
                                  }}
                                >
                                  {cat}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ACCORDION 2: PRICE RANGE */}
                        <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
                          <button
                            onClick={() => setPriceAccordionOpen(!priceAccordionOpen)}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              width: '100%',
                              background: 'none',
                              border: 'none',
                              padding: '8px 0',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              cursor: 'pointer',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <span>Price Range</span>
                            <span style={{ transform: priceAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</span>
                          </button>
                          {priceAccordionOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.75rem', paddingLeft: '4px' }}>
                              {[
                                { label: 'All Prices', value: 'all' },
                                { label: 'Under $90', value: 'under-90' },
                                { label: '$90 - $120', value: '90-120' },
                                { label: 'Above $120', value: 'above-120' },
                              ].map((opt) => (
                                <button
                                  key={opt.value}
                                  onClick={() => setShopPriceFilter(opt.value)}
                                  style={{
                                    textAlign: 'left',
                                    background: 'none',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.85rem',
                                    color: shopPriceFilter === opt.value ? '#C98E8E' : 'var(--color-text-secondary)',
                                    fontWeight: shopPriceFilter === opt.value ? 500 : 300,
                                    cursor: 'pointer',
                                    padding: '2px 0',
                                    transition: 'color 0.2s',
                                  }}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ACCORDION 3: COLOR */}
                        <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
                          <button
                            onClick={() => setColorAccordionOpen(!colorAccordionOpen)}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              width: '100%',
                              background: 'none',
                              border: 'none',
                              padding: '8px 0',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              cursor: 'pointer',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <span>Color</span>
                            <span style={{ transform: colorAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</span>
                          </button>
                          {colorAccordionOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.75rem', paddingLeft: '4px' }}>
                              {['all', 'Blush', 'Cream', 'Pink', 'Lilac', 'Crimson', 'Orange'].map((col) => (
                                <button
                                  key={col}
                                  onClick={() => setShopColorFilter(col)}
                                  style={{
                                    textAlign: 'left',
                                    background: 'none',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.85rem',
                                    color: shopColorFilter === col ? '#C98E8E' : 'var(--color-text-secondary)',
                                    fontWeight: shopColorFilter === col ? 500 : 300,
                                    cursor: 'pointer',
                                    padding: '2px 0',
                                    transition: 'color 0.2s',
                                    textTransform: col === 'all' ? 'capitalize' : 'none'
                                  }}
                                >
                                  {col === 'all' ? 'All Colors' : col}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ACCORDION 4: CUSTOMER RATING */}
                        <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.25rem' }}>
                          <button
                            onClick={() => setRatingAccordionOpen(!ratingAccordionOpen)}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              width: '100%',
                              background: 'none',
                              border: 'none',
                              padding: '8px 0',
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.1em',
                              cursor: 'pointer',
                              color: 'var(--color-text-primary)',
                            }}
                          >
                            <span>Customer Rating</span>
                            <span style={{ transform: ratingAccordionOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}>▼</span>
                          </button>
                          {ratingAccordionOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.75rem', paddingLeft: '4px' }}>
                              {[
                                { label: 'All Ratings', value: null },
                                { label: '5 Stars Only', value: 5 },
                                { label: '4 Stars & Above', value: 4 },
                                { label: '3 Stars & Above', value: 3 },
                              ].map((opt) => (
                                <button
                                  key={opt.label}
                                  onClick={() => setShopRatingFilter(opt.value)}
                                  style={{
                                    textAlign: 'left',
                                    background: 'none',
                                    border: 'none',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '0.85rem',
                                    color: shopRatingFilter === opt.value ? '#C98E8E' : 'var(--color-text-secondary)',
                                    fontWeight: shopRatingFilter === opt.value ? 500 : 300,
                                    cursor: 'pointer',
                                    padding: '2px 0',
                                    transition: 'color 0.2s',
                                  }}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </aside>

                      {/* RIGHT SIDE: Breadcrumbs + Count/Sort + Product Grid */}
                      <main className="shop-content-area" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {/* Breadcrumbs */}
                        <div style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.78rem',
                          color: 'var(--color-text-muted)',
                          display: 'flex',
                          gap: '6px',
                          alignItems: 'center',
                          marginBottom: '0.25rem',
                        }}>
                          <span style={{ cursor: 'pointer' }} onClick={() => handleNavClick('Home', null)}>Home</span>
                          <span>/</span>
                          <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>Flowers</span>
                        </div>

                        {/* Title Header */}
                        <h2 className="shop-content-title" style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '2.8rem',
                          color: 'var(--color-text-primary)',
                          margin: '0 0 1.5rem 0',
                          fontWeight: 400,
                          lineHeight: '1',
                        }}>
                          Find Your Perfect Bouquet
                        </h2>

                        {/* Count & Sort Selector Row */}
                        <div className="shop-toolbar" style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          borderTop: '1px solid var(--color-border)',
                          paddingTop: '1.25rem',
                          marginBottom: '2rem',
                          gap: '1rem',
                        }}>
                          {/* Search bar inside header actions */}
                          <div className="shop-toolbar-left" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
                            <span style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.82rem',
                              color: 'var(--color-text-secondary)',
                              fontWeight: 300,
                            }}>
                              Showing {
                                (() => {
                                  const filtered = PRODUCTS.filter(prod => {
                                    const matchesCategory = shopCategory === 'All' || prod.category === shopCategory;
                                    const matchesSearch = prod.name.toLowerCase().includes(shopSearch.toLowerCase()) ||
                                      prod.category.toLowerCase().includes(shopSearch.toLowerCase()) ||
                                      prod.description.toLowerCase().includes(shopSearch.toLowerCase());
                                    const matchesColor = shopColorFilter === 'all' || prod.colorTag === shopColorFilter;
                                    const matchesRating = shopRatingFilter === null || prod.rating >= shopRatingFilter;

                                    let matchesPrice = true;
                                    if (shopPriceFilter === 'under-90') matchesPrice = prod.price < 90;
                                    else if (shopPriceFilter === '90-120') matchesPrice = prod.price >= 90 && prod.price <= 120;
                                    else if (shopPriceFilter === 'above-120') matchesPrice = prod.price > 120;

                                    return matchesCategory && matchesSearch && matchesColor && matchesRating && matchesPrice;
                                  });
                                  return filtered.length;
                                })()
                              } of {PRODUCTS.length} results
                            </span>

                            {/* Small search filter input */}
                            <div style={{ position: 'relative', maxWidth: '200px' }}>
                              <input
                                type="text"
                                placeholder="Search products..."
                                value={shopSearch}
                                onChange={(e) => setShopSearch(e.target.value)}
                                style={{
                                  padding: '8px 12px 8px 32px',
                                  borderRadius: '4px',
                                  border: '1px solid var(--color-border)',
                                  fontSize: '0.8rem',
                                  fontFamily: 'var(--font-sans)',
                                  outline: 'none',
                                  width: '100%',
                                }}
                              />
                              <Search size={13} style={{ position: 'absolute', left: '10px', top: '11px', color: 'var(--color-text-muted)' }} />
                            </div>
                          </div>

                          {/* Sorting select menu */}
                          <div className="shop-sort-select" style={{ position: 'relative' }}>
                            <select
                              value={shopSort}
                              onChange={(e) => setShopSort(e.target.value)}
                              style={{
                                padding: '10px 36px 10px 16px',
                                borderRadius: '4px',
                                border: '1px solid var(--color-border)',
                                fontSize: '0.85rem',
                                fontFamily: 'var(--font-sans)',
                                outline: 'none',
                                backgroundColor: '#FFFFFF',
                                cursor: 'pointer',
                                appearance: 'none',
                                minWidth: '150px',
                                color: 'var(--color-text-primary)',
                              }}
                            >
                              <option value="default">Default</option>
                              <option value="price-low">Price: Low to High</option>
                              <option value="price-high">Price: High to Low</option>
                              <option value="name-asc">Name: A to Z</option>
                            </select>
                            <span style={{ position: 'absolute', right: '14px', top: '14px', pointerEvents: 'none', fontSize: '0.6rem', color: 'var(--color-text-secondary)' }}>▼</span>
                          </div>
                        </div>

                        {/* Empty results template */}
                        {(() => {
                          const filtered = PRODUCTS.filter(prod => {
                            const matchesCategory = shopCategory === 'All' || prod.category === shopCategory;
                            const matchesSearch = prod.name.toLowerCase().includes(shopSearch.toLowerCase()) ||
                              prod.category.toLowerCase().includes(shopSearch.toLowerCase()) ||
                              prod.description.toLowerCase().includes(shopSearch.toLowerCase());
                            const matchesColor = shopColorFilter === 'all' || prod.colorTag === shopColorFilter;
                            const matchesRating = shopRatingFilter === null || prod.rating >= shopRatingFilter;

                            let matchesPrice = true;
                            if (shopPriceFilter === 'under-90') matchesPrice = prod.price < 90;
                            else if (shopPriceFilter === '90-120') matchesPrice = prod.price >= 90 && prod.price <= 120;
                            else if (shopPriceFilter === 'above-120') matchesPrice = prod.price > 120;

                            return matchesCategory && matchesSearch && matchesColor && matchesRating && matchesPrice;
                          });
                          return filtered.length === 0;
                        })() && (
                            <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--color-text-muted)' }}>
                              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', marginBottom: '0.75rem', color: 'var(--color-text-primary)' }}>
                                No results found
                              </h3>
                              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                                Try clearing filters or refining your search query.
                              </p>
                              <button
                                onClick={() => {
                                  setShopCategory('All');
                                  setShopPriceFilter('all');
                                  setShopColorFilter('all');
                                  setShopRatingFilter(null);
                                  setShopSearch('');
                                }}
                                className="btn-editorial"
                              >
                                Reset filters
                              </button>
                            </div>
                          )}

                        {/* 3-Column Products Grid */}
                        <motion.div
                          layout
                          className="shop-products-grid"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '2rem',
                          }}
                        >
                          {(() => {
                            const filtered = PRODUCTS.filter(prod => {
                              const matchesCategory = shopCategory === 'All' || prod.category === shopCategory;
                              const matchesSearch = prod.name.toLowerCase().includes(shopSearch.toLowerCase()) ||
                                prod.category.toLowerCase().includes(shopSearch.toLowerCase()) ||
                                prod.description.toLowerCase().includes(shopSearch.toLowerCase());
                              const matchesColor = shopColorFilter === 'all' || prod.colorTag === shopColorFilter;
                              const matchesRating = shopRatingFilter === null || prod.rating >= shopRatingFilter;

                              let matchesPrice = true;
                              if (shopPriceFilter === 'under-90') matchesPrice = prod.price < 90;
                              else if (shopPriceFilter === '90-120') matchesPrice = prod.price >= 90 && prod.price <= 120;
                              else if (shopPriceFilter === 'above-120') matchesPrice = prod.price > 120;

                              return matchesCategory && matchesSearch && matchesColor && matchesRating && matchesPrice;
                            });

                            const sorted = [...filtered].sort((a, b) => {
                              if (shopSort === 'price-low') return a.price - b.price;
                              if (shopSort === 'price-high') return b.price - a.price;
                              if (shopSort === 'name-asc') return a.name.localeCompare(b.name);
                              return 0;
                            });

                            return sorted.map((prod) => {
                              const isWish = wishlistedIds.includes(prod.id);
                              const isAdding = addingIds.includes(prod.id);

                              return (
                                <motion.div
                                  layout
                                  key={prod.id}
                                  initial={{ opacity: 0, y: 15 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.5 }}
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid rgba(0, 0, 0, 0.06)',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                                  }}
                                  whileHover={{
                                    boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
                                  }}
                                >
                                  {/* Discount Pill Badge */}
                                  {prod.discount !== null && (
                                    <div
                                      style={{
                                        position: 'absolute',
                                        top: '12px',
                                        left: '12px',
                                        backgroundColor: '#2C3E30',
                                        color: '#FFFFFF',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.62rem',
                                        fontWeight: 600,
                                        fontFamily: 'var(--font-sans)',
                                        zIndex: 10,
                                      }}
                                    >
                                      -{prod.discount}%
                                    </div>
                                  )}

                                  {/* Wishlist Icon */}
                                  <motion.button
                                    onClick={() => handleToggleWishlist(prod.id)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    style={{
                                      position: 'absolute',
                                      top: '12px',
                                      right: '12px',
                                      background: '#FFFFFF',
                                      border: '1px solid rgba(0, 0, 0, 0.06)',
                                      width: '32px',
                                      height: '32px',
                                      borderRadius: '50%',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: isWish ? '#C98E8E' : 'var(--color-text-muted)',
                                      cursor: 'pointer',
                                      zIndex: 10,
                                    }}
                                  >
                                    <Heart size={14} fill={isWish ? '#C98E8E' : 'none'} />
                                  </motion.button>

                                  {/* Product Card Image */}
                                  <div style={{
                                    height: '240px',
                                    backgroundColor: prod.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    cursor: 'pointer',
                                  }}
                                    onClick={() => handleProductClick(prod)}
                                  >
                                    <img
                                      src={prod.image}
                                      alt={prod.name}
                                      style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                      }}
                                    />
                                    {/* Hover Details Overlay */}
                                    <motion.div
                                      style={{
                                        position: 'absolute',
                                        inset: 0,
                                        backgroundColor: 'rgba(28, 46, 32, 0.05)',
                                        opacity: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                      }}
                                      whileHover={{ opacity: 1 }}
                                    >
                                      <span style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                        color: 'var(--color-text-primary)',
                                        padding: '8px 16px',
                                        borderRadius: '4px',
                                        fontSize: '0.72rem',
                                        fontFamily: 'var(--font-sans)',
                                        fontWeight: 500,
                                        letterSpacing: '0.05em',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                        textTransform: 'uppercase',
                                      }}>View Details</span>
                                    </motion.div>
                                  </div>

                                  {/* Details */}
                                  <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '6px' }}>
                                    {/* Title */}
                                    <h4
                                      onClick={() => handleProductClick(prod)}
                                      style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.92rem',
                                        color: 'var(--color-text-primary)',
                                        fontWeight: 500,
                                        margin: 0,
                                        cursor: 'pointer',
                                      }}
                                    >
                                      {prod.name}
                                    </h4>

                                    {/* Stars based on rating property */}
                                    <div style={{ display: 'flex', gap: '3px', color: '#111111' }}>
                                      {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                          key={i}
                                          size={12}
                                          fill={i < prod.rating ? 'currentColor' : 'none'}
                                          strokeWidth={1.5}
                                          color={i < prod.rating ? 'currentColor' : 'var(--color-text-muted)'}
                                        />
                                      ))}
                                    </div>

                                    {/* Price and Cart button Row */}
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                      <span style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '0.98rem',
                                        fontWeight: 600,
                                        color: 'var(--color-text-primary)',
                                      }}>
                                        ${prod.price.toFixed(2)}
                                      </span>

                                      <motion.button
                                        onClick={() => handleAddToCart(prod)}
                                        whileTap={{ scale: 0.92 }}
                                        style={{
                                          background: 'none',
                                          border: 'none',
                                          color: 'var(--color-text-primary)',
                                          cursor: 'pointer',
                                          padding: '6px',
                                          display: 'flex',
                                          alignItems: 'center',
                                        }}
                                      >
                                        {isAdding ? <Check size={16} color="#2c3e50" /> : <ShoppingBag size={16} />}
                                      </motion.button>
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            });
                          })()}
                        </motion.div>
                      </main>
                    </div>
                  </div>
                </section>
              </>
            )}
          </main>

          {/* ── SECTION 6: PREMIUM FOOTER ── */}
          <footer
            style={{
              padding: '5rem 0 3rem 0',
              backgroundColor: '#FFFFFF',
              position: 'relative',
              zIndex: 10,
            }}
          >
            <div className="container" style={{ paddingTop: '3rem' }}>
              <div
                className="footer-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(12, 1fr)',
                  gap: '3rem',
                  marginBottom: '4rem',
                }}
              >
                {/* Large Brand description column */}
                <div className="footer-brand" style={{ gridColumn: 'span 4' }}>
                  <img
                    src={logoImg}
                    alt="Fleur Pop"
                    style={{
                      height: '76px',
                      width: 'auto',
                      marginBottom: '1.5rem',
                      filter: 'brightness(0) invert(1)',
                    }}
                  />

                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: '1.6',
                      fontWeight: 300,
                      maxWidth: '280px',
                    }}
                  >
                    Fleur Pop Davao designs premium, high-end bouquets and event installations based out of Jacinto St., Davao City.
                  </p>
                </div>

                {/* Navigation Links Column */}
                <div style={{ gridColumn: 'span 3', paddingLeft: '1.5rem' }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: 'var(--color-text-primary)',
                      marginBottom: '1.5rem',
                      fontWeight: 600,
                    }}
                  >
                    Atelier Pages
                  </h4>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.85rem',
                    }}
                  >
                    {[
                      { label: 'Shop Collection', ref: featuredRef },
                      { label: 'Bloom Bar Studio', ref: configuratorRef },
                      { label: 'Weddings & Events', ref: weddingsRef },
                      { label: 'Atelier Hours & Location', ref: locationRef },
                    ].map(item => (
                      <a
                        key={item.label}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.label, item.ref);
                        }}
                        {...hoverProps}
                        style={{ color: 'var(--color-text-secondary)', transition: 'color 0.2s', cursor: 'pointer' }}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Customer Support Column */}
                <div style={{ gridColumn: 'span 2' }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: 'var(--color-text-primary)',
                      marginBottom: '1.5rem',
                      fontWeight: 600,
                    }}
                  >
                    Support
                  </h4>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.85rem',
                    }}
                  >
                    {['Delivery Map', 'Floral Care Guide', 'Corporate Inquiries', 'Privacy Policy', 'Contact Atelier'].map(link => (
                      <a
                        key={link}
                        href="#"
                        {...hoverProps}
                        style={{ color: 'var(--color-text-secondary)', transition: 'color 0.2s' }}
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Newsletter signup column */}
                <div className="footer-newsletter" style={{ gridColumn: 'span 3' }}>
                  <h4
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      color: 'var(--color-text-primary)',
                      marginBottom: '1.5rem',
                      fontWeight: 600,
                    }}
                  >
                    Subscribe to Journal
                  </h4>

                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-secondary)',
                      marginBottom: '1.25rem',
                      lineHeight: '1.5',
                      fontWeight: 300,
                    }}
                  >
                    Subscribe to receive seasonal drop notifications and care guides.
                  </p>

                  <AnimatePresence mode="wait">
                    {newsletterSubscribed ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        style={{
                          fontSize: '0.85rem',
                          color: '#3E5F49',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontFamily: 'var(--font-sans)',
                          fontWeight: 500,
                        }}
                      >
                        <Check size={16} />
                        Welcome to Fleur Pop Club
                      </motion.div>
                    ) : (
                      <motion.form
                        onSubmit={handleNewsletterSubmit}
                        style={{ position: 'relative' }}
                      >
                        <input
                          type="email"
                          required
                          placeholder="Your email address"
                          value={newsletterEmail}
                          onChange={e => setNewsletterEmail(e.target.value)}
                          className="newsletter-input"
                        />

                        <motion.button
                          type="submit"
                          {...hoverProps}
                          whileHover={{ x: 3 }}
                          style={{
                            position: 'absolute',
                            right: 0,
                            bottom: '8px',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-text-primary)',
                            display: 'flex',
                          }}
                        >
                          <Send size={15} />
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Copyright and Social Row */}
              <div
                className="footer-bottom"
                style={{
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '2.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.78rem',
                    color: 'rgba(255, 255, 255, 0.7)',
                  }}
                >
                  © {new Date().getFullYear()} FLEUR POP. THIS IS A DEMO SITE FOR FLEUR POP BY{' '}
                  <a
                    href="https://wizztechh.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    {...hoverProps}
                    style={{
                      fontWeight: 'bold',
                      color: '#FFFFFF',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    WIZZTECH
                  </a>
                  . ALL RIGHTS RESERVED.
                </div>

                {/* Social media links */}
                <div className="footer-social" style={{ display: 'flex', gap: '2rem' }}>
                  <a
                    href="https://www.instagram.com/fleurpopdavao/"
                    target="_blank"
                    rel="noopener noreferrer"
                    {...hoverProps}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--color-text-muted)',
                      textDecoration: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Instagram
                  </a>
                  {['Pinterest', 'Facebook'].map(social => (
                    <a
                      key={social}
                      href="#"
                      {...hoverProps}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--color-text-muted)',
                        cursor: 'pointer',
                      }}
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  );
}

export default App;
