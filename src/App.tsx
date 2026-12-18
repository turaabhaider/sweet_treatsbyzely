import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Heart,
  Sparkles,
  Gift,
  MapPin,
  ArrowRight,
  Award,
  CheckCircle2,
  MessageCircleHeart,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/sweet_treatsbyzely/";
const ZELY_IG_URL = "https://www.instagram.com/zelenny_hdz/";

// Custom delicate strawberry emblem
const StrawberryIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 6.5c-4.5 0-7.5 3-6.5 7.5C6.5 18 10 21 12 21s5.5-3 6.5-7c1-4.5-2-7.5-6.5-7.5Z" />
    <path d="M9.5 6.5c0-1.5 1-3 2.5-3s2.5 1.5 2.5 3" />
    <path d="M8.5 5.5c1 .5 2.2 1 3.5 1s2.5-.5 3.5-1" />
    <circle cx="9.5" cy="11.5" r="0.6" fill="currentColor" />
    <circle cx="14.5" cy="11.5" r="0.6" fill="currentColor" />
    <circle cx="12" cy="14" r="0.6" fill="currentColor" />
    <circle cx="10.2" cy="16.5" r="0.6" fill="currentColor" />
    <circle cx="13.8" cy="16.5" r="0.6" fill="currentColor" />
  </svg>
);

// Custom Instagram icon (avoids lucide-react brand icon deprecation errors)
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TREAT_CATEGORIES = [
  {
    title: "Chocolate-Covered Strawberries",
    description:
      "Hand-dipped fresh strawberries finished with delicate drizzles, shimmer, and thoughtful detail.",
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Custom Treat Boxes",
    description:
      "Curated boxes designed for gifting, celebrations, and sweet surprises tailored to your occasion.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dessert Cups",
    description:
      "Layered, spoonable creations styled in clear individual cups for effortless enjoyment.",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Chocolate Treats",
    description:
      "Rich, handcrafted chocolate bites and dipped favorites created with a refined touch.",
    image:
      "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Party & Celebration Treats",
    description:
      "Elegant sweet spreads crafted to complement birthdays, showers, and special gatherings.",
    image:
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Seasonal Specials",
    description:
      "Limited-time creations inspired by the seasons, holidays, and fresh strawberry flavors.",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80",
    alt: "Berry-topped handcrafted dessert",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    alt: "Chocolate luxury cake detail",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
    alt: "Delicate pink pastry arrangement",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    alt: "Artisan pink dessert presentation",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80",
    alt: "Strawberry cream celebration treat",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=800&q=80",
    alt: "Handcrafted bakery assortment",
    tall: false,
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Treats", href: "#treats" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Zely", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-chocolate font-sans selection:bg-strawberry/40">
      {/* A. Announcement Bar */}
      <div className="bg-blush text-berry text-center py-2.5 px-4 text-xs sm:text-sm tracking-wide font-medium border-b border-strawberry/30">
        Handcrafted Sweet Treats in Pasadena, TX ♡ DM to Order
      </div>

      {/* B. Sticky Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream/90 backdrop-blur-md shadow-sm border-b border-strawberry/20"
            : "bg-cream border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Sweet Treats by Zely Home"
          >
            <span className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-berry group-hover:bg-strawberry/40 transition-colors shadow-sm">
              <StrawberryIcon className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <span className="font-serif text-xl sm:text-2xl font-semibold text-chocolate tracking-tight block">
                Sweet Treats
              </span>
              <span className="font-serif italic text-xs text-berry tracking-wider block -mt-1">
                by Zely
              </span>
            </div>
          </a>

          {/* Center Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-chocolate/80 hover:text-berry transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-berry hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Sweet Treats by Zely on Instagram"
              className="p-2 rounded-full text-chocolate/80 hover:text-berry hover:bg-blush/60 transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-berry text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-berry/90 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-chocolate hover:text-berry transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-cream border-b border-strawberry/30 overflow-hidden"
            >
              <nav className="px-6 py-6 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-medium text-chocolate hover:text-berry py-1 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 mt-2 border-t border-strawberry/30 flex items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-berry text-white text-sm font-medium px-5 py-3 rounded-full shadow-sm"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    Order on Instagram
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* C. Hero Section */}
        <section id="home" className="relative overflow-hidden py-12 sm:py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-berry font-semibold bg-blush/70 px-4 py-1.5 rounded-full border border-strawberry/30">
                Handcrafted With Love in Pasadena, TX
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-chocolate tracking-tight">
                Sweet Moments,
                <br />
                <span className="italic text-berry font-normal">Made Beautiful.</span>
              </h1>

              <p className="text-base sm:text-lg text-chocolate/80 leading-relaxed max-w-lg">
                From irresistible desserts to beautifully crafted treats, every creation is
                made with love and a little extra sweetness.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#treats"
                  className="inline-flex items-center gap-2 bg-berry text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-berry/90 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                >
                  Explore Our Treats
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-berry border border-strawberry px-7 py-3.5 rounded-full text-sm font-medium hover:bg-blush/60 transition-all shadow-sm"
                >
                  <InstagramIcon className="w-4 h-4" />
                  Order on Instagram
                </a>
              </div>

              <p className="text-xs sm:text-sm text-chocolate/65 pt-2 tracking-wide">
                Homemade <span className="text-berry mx-1.5">♡</span> Made With Love{" "}
                <span className="text-berry mx-1.5">♡</span> Pasadena, Texas
              </p>
            </motion.div>

            {/* Right Editorial Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="absolute -inset-4 bg-blush/70 rounded-[2.5rem] -rotate-2 -z-10" />
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-berry/10 aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] bg-white border border-white">
                <img
                  src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=85"
                  alt="Handcrafted chocolate-covered strawberries and pink-themed custom dessert box"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating Signature Badge */}
              <div className="absolute -bottom-5 left-6 sm:left-8 bg-white/95 backdrop-blur-sm px-5 py-3.5 rounded-2xl shadow-lg shadow-berry/10 border border-strawberry/30 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-berry">
                  <StrawberryIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-serif italic text-sm text-berry leading-tight">
                    A Little Sweetness,
                  </p>
                  <p className="text-xs font-medium text-chocolate">Made With Love.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* D. Featured Treats */}
        <section id="treats" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-berry font-semibold">
                Curated Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-chocolate">
                A Little Taste of Happiness
              </h2>
              <p className="text-chocolate/75 text-base sm:text-lg">
                Sweet creations made to make every moment special.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {TREAT_CATEGORIES.map((category, idx) => (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group bg-cream rounded-3xl overflow-hidden border border-strawberry/20 shadow-sm hover:shadow-xl hover:shadow-berry/10 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="overflow-hidden aspect-[4/3] bg-blush/40">
                    <img
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-serif text-2xl text-chocolate mb-2.5">
                      {category.title}
                    </h3>
                    <p className="text-sm text-chocolate/75 leading-relaxed mb-6 flex-1">
                      {category.description}
                    </p>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-berry group-hover:gap-3 transition-all"
                    >
                      Explore
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* E. Signature Gallery */}
        <section id="gallery" className="py-20 lg:py-28 bg-blush/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs tracking-[0.22em] uppercase text-berry font-semibold">
                  @sweet_treatsbyzely
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-chocolate leading-tight">
                  Made With Love,{" "}
                  <span className="italic text-berry font-normal">
                    Served With Sweetness.
                  </span>
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-berry border border-strawberry px-6 py-3 rounded-full text-sm font-medium hover:bg-berry hover:text-white hover:border-berry transition-all self-start md:self-auto shadow-sm"
              >
                <InstagramIcon className="w-4 h-4" />
                Follow Along on Instagram
              </a>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_IMAGES.map((img, i) => (
                <motion.a
                  key={i}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`block relative group overflow-hidden rounded-3xl shadow-sm bg-white border border-white/60 ${
                    img.tall ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-berry/25 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/95 text-berry px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-md">
                      <InstagramIcon className="w-3.5 h-3.5" />
                      View on Instagram
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* F. About the Baker */}
        <section id="about" className="py-20 lg:py-28 bg-cream">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <div className="relative">
                <div className="absolute -inset-3 bg-blush rounded-[2.5rem] rotate-2 -z-10" />
                <div className="overflow-hidden rounded-[2rem] shadow-xl shadow-berry/10 aspect-[4/4.5] bg-white border border-white">
                  <img
                    src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                    alt="Handcrafting sweet treats in a warm home kitchen"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs tracking-[0.22em] uppercase text-berry font-semibold">
                Meet the Hands Behind the Treats
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-chocolate leading-tight">
                Made With Love, <br />
                <span className="italic text-berry font-normal">From Zely ♡</span>
              </h2>
              <p className="text-base sm:text-lg text-chocolate/80 leading-relaxed">
                Hi, I&apos;m Zely! I&apos;m the treat maker behind Sweet Treats by Zely. I love
                creating sweet moments through beautiful, handcrafted treats. Every order is
                prepared with care, creativity, and a passion for making life&apos;s little
                celebrations even sweeter.
              </p>

              <ul className="space-y-3 pt-2">
                {[
                  "Cottage Food Baker",
                  "Texas Food Handlers Certified",
                  "Proudly Based in Pasadena, TX",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-chocolate/90 font-medium text-sm sm:text-base"
                  >
                    <CheckCircle2 className="w-5 h-5 text-berry shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap items-center gap-5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-berry text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-berry/90 transition-all shadow-sm"
                >
                  Let&apos;s Make Something Sweet
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={ZELY_IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-berry underline underline-offset-4 hover:text-chocolate transition-colors"
                >
                  Treat Maker: @zelenny_hdz
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* G. Why Choose Sweet Treats by Zely? */}
        <section className="py-20 bg-white border-y border-strawberry/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
              <p className="text-xs tracking-[0.22em] uppercase text-berry font-semibold">
                Our Promise
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-chocolate">
                Why Choose Sweet Treats by Zely?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Made With Love",
                  text: "Every treat is thoughtfully prepared with care and attention.",
                },
                {
                  icon: Sparkles,
                  title: "Beautifully Crafted",
                  text: "Desserts designed to look just as wonderful as they taste.",
                },
                {
                  icon: Gift,
                  title: "Made for Your Moments",
                  text: "Sweet creations for celebrations, surprises, and everyday happiness.",
                },
              ].map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-cream rounded-3xl p-8 text-center border border-strawberry/20 hover:shadow-lg hover:shadow-berry/5 transition-all"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-blush flex items-center justify-center text-berry mb-5">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl text-chocolate mb-3">{feature.title}</h3>
                  <p className="text-sm text-chocolate/75 leading-relaxed">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* H. How to Order */}
        <section id="order" className="py-20 lg:py-28 bg-cream">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
              <p className="text-xs tracking-[0.22em] uppercase text-berry font-semibold">
                Simple &amp; Personal
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-chocolate">
                How to Order
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10 mb-16">
              {[
                {
                  step: "01",
                  title: "Explore",
                  desc: "Browse the dessert gallery and discover your favorite treats.",
                },
                {
                  step: "02",
                  title: "Connect",
                  desc: "Send a direct message through Instagram to discuss your order.",
                },
                {
                  step: "03",
                  title: "Enjoy",
                  desc: "Coordinate your order details directly with Zely and enjoy your sweet treats.",
                },
              ].map((item) => (
                <div key={item.step} className="relative pl-6 md:pl-0 md:text-center">
                  <span className="font-serif italic text-4xl text-strawberry block mb-3">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-2xl text-chocolate mb-2">{item.title}</h3>
                  <p className="text-sm text-chocolate/75 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Large Pink CTA Card */}
            <div className="bg-blush rounded-[2.5rem] px-8 py-14 text-center border border-strawberry/40 shadow-sm">
              <p className="font-serif italic text-xl text-berry mb-2">
                Ready for Something Sweet?
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-chocolate mb-7">
                Let&apos;s create something beautiful for your next moment.
              </h3>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-berry text-white px-8 py-4 rounded-full text-sm sm:text-base font-medium hover:bg-berry/90 transition-all shadow-md hover:shadow-lg"
              >
                <MessageCircleHeart className="w-5 h-5" />
                DM to Order on Instagram
              </a>
            </div>
          </div>
        </section>

        {/* I. Location Section */}
        <section id="contact" className="py-16 lg:py-24 bg-white border-t border-strawberry/20">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-full bg-blush flex items-center justify-center text-berry">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-chocolate">
              Sweetness Made in Pasadena
            </h2>
            <p className="text-xl font-serif italic text-berry">Pasadena, Texas 77503</p>
            <p className="text-chocolate/75 max-w-md mx-auto">
              Your local treat maker, creating homemade sweets with love.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-chocolate/65 bg-cream px-4 py-2 rounded-full border border-strawberry/25">
              <Award className="w-4 h-4 text-berry" />
              Cottage Food Baker · Texas Food Handlers Certified
            </div>
          </div>
        </section>

        {/* J. Instagram CTA */}
        <section className="py-20 lg:py-24 bg-blush/60 border-t border-strawberry/25">
          <div className="max-w-3xl mx-auto px-6 text-center space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl text-chocolate">
              Let&apos;s Stay Sweet{" "}
              <span className="italic text-berry font-normal">Together ♡</span>
            </h2>
            <p className="text-base sm:text-lg text-chocolate/80 max-w-xl mx-auto">
              Follow along for delicious creations, new treats, and a little sweetness on
              your feed.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-berry text-white px-8 py-4 rounded-full text-sm sm:text-base font-medium hover:bg-berry/90 transition-all shadow-md"
            >
              <InstagramIcon className="w-5 h-5" />
              Follow @sweet_treatsbyzely
            </a>
          </div>
        </section>
      </main>

      {/* K. Footer */}
      <footer className="bg-chocolate text-cream/90 py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-10 pb-10 border-b border-cream/15">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <StrawberryIcon className="w-5 h-5 text-strawberry" />
              <span className="font-serif text-2xl text-white">Sweet Treats by Zely</span>
            </div>
            <p className="text-sm text-cream/70 leading-relaxed max-w-xs">
              A Little Sweetness, Made With Love. Handcrafted desserts prepared with care
              in Pasadena, TX.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-lg text-white">Explore</h4>
            <ul className="space-y-2 text-sm text-cream/75">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-strawberry transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-lg text-white">Connect</h4>
            <p className="text-sm text-cream/75">Pasadena, TX 77503</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-strawberry hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              @sweet_treatsbyzely
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <p>Copyright © 2026 Sweet Treats by Zely. All rights reserved.</p>
          <p>Made with ♡ and a little sweetness.</p>
        </div>
      </footer>
    </div>
  );
}