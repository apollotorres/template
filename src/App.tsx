import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ShoppingBag, Heart, Search, Menu, Instagram, Facebook, Twitter, ArrowRight, Star, CheckCircle2, X, Plus } from "lucide-react";
import { useState, useEffect, memo } from "react";
import Lenis from "lenis";
import Mascot from "./components/Mascot";
import VideoPlayer from "./components/VideoPlayer";
import { cn } from "./lib/utils";

const categories = [
  { name: "Maquiagem", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800" },
  { name: "Skincare", image: "https://i.imgur.com/sQQX89f.jpeg" },
  { name: "Perfumes", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800" },
  { name: "Acessórios", image: "https://i.imgur.com/NBVWZTl.jpeg" },
  { name: "Lançamentos", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800" },
  { name: "Ofertas", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" },
];

const products = [
  { 
    id: 1, 
    name: "Batom Matte Elegance", 
    rating: 5, 
    price: "R$ 29,90",
    image: "https://i.imgur.com/qKb9ZcZ.jpeg",
    tag: "Novo",
    comment: "Esse batom é simplesmente divino! A textura matte é super confortável e a cor dura o dia todo sem craquelar."
  },
  { 
    id: 2, 
    name: "Sérum Facial Glow", 
    rating: 4, 
    price: "R$ 45,00",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400",
    tag: "Pop",
    comment: "Minha pele nunca esteve tão radiante. O efeito glow é imediato e a hidratação é profunda."
  },
  { 
    id: 3, 
    name: "Paleta Tiffany", 
    rating: 5, 
    price: "R$ 62,90",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=400",
    tag: "Exclusivo",
    comment: "As cores são super pigmentadas e fáceis de esfumar. Vale cada centavo!"
  },
  { 
    id: 4, 
    name: "Iluminador Pérola", 
    rating: 5, 
    price: "R$ 38,50",
    image: "https://i.imgur.com/FJpdliH.jpeg",
    tag: "Favorito",
    comment: "O brilho desse iluminador é surreal! Ele deixam um aspecto de pele rica e bem cuidada."
  },
  { 
    id: 5, 
    name: "Rímel Volume Máximo", 
    rating: 5, 
    price: "R$ 19,90",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=400",
    tag: "Baratinha",
    comment: "Cílios enormes por um preço inacreditável. O queridinho da loja!"
  },
  { 
    id: 6, 
    name: "Base Hidratante HD", 
    rating: 4, 
    price: "R$ 54,90",
    image: "https://i.imgur.com/FJpdliH.jpeg",
    tag: "Trend",
    comment: "Cobertura perfeita com aspecto natural. Não marca as linhas de expressão."
  },
  { 
    id: 7, 
    name: "Lip Oil Morango", 
    rating: 5, 
    price: "R$ 15,00",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400",
    tag: "Mimo",
    comment: "Brilho espelhado com hidratação intensa. Tem um cheirinho delicioso!"
  },
  { 
    id: 8, 
    name: "Pó Translúcido Soft", 
    rating: 5, 
    price: "R$ 25,00",
    image: "https://i.imgur.com/qKb9ZcZ.jpeg",
    tag: "Essencial",
    comment: "Sela a maquiagem sem pesar. Deixa um toque aveludado maravilhoso."
  },
];

const logos = [
  "MAKE BARATINHA", "Pure Glow", "MAKE BARATINHA", "Aura Essentials", "Silk Road", "MAKE BARATINHA", "Nova Cosmetics", "Belle Voda"
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const targetPosition = elementPosition - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
      setIsMenuOpen(false);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white selection:bg-tiffany selection:text-white relative font-sans overflow-x-hidden">
      
      {/* Navbar */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 py-4 px-6 md:px-12",
          isScrolled 
            ? "bg-black/40 backdrop-blur-xl border-b border-white/10 py-3" 
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Mascot className="w-8 h-8 text-tiffany" />
            <span className="text-xl font-medium tracking-tight whitespace-nowrap">
              Make <span className="text-tiffany italic">Baratinha</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            {[
              { label: 'Categorias', id: 'categories' },
              { label: 'Indispensáveis', id: 'products', active: true },
              { label: 'Nosso Ritual', id: 'about' },
              { label: 'Contato', id: 'contact' }
            ].map((link) => (
              <a
                key={link.label}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.id); }}
                className={cn(
                  "text-sm font-medium transition-all hover:text-tiffany px-3 py-1 rounded-full",
                  link.active && "relative before:absolute before:inset-0 before:p-[1px] before:rounded-full before:bg-gradient-to-r before:from-tiffany before:to-babypink before:-z-10 bg-black/50 text-tiffany",
                  link.strikethrough && "text-white/40 line-through decoration-white/20",
                  !link.active && !link.strikethrough && "text-white/70"
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button className="hidden sm:block text-sm font-medium bg-white text-black px-6 py-2.5 rounded-full hover:bg-tiffany hover:text-white transition-all">
              Começar Agora
            </button>
            <button className="lg:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] bg-black pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-medium">
              <a href="#categories" onClick={() => scrollToSection('categories')}>Categorias</a>
              <a href="#products" onClick={() => scrollToSection('products')}>Produtos</a>
              <a href="#about" onClick={() => scrollToSection('about')}>Sobre</a>
              <button className="bg-white text-black py-4 rounded-xl mt-4">Começar Agora</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-x-0 bottom-[35vh] h-[80vh] z-0 overflow-hidden">
          <VideoPlayer 
            src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8" 
            className="w-full h-full object-cover opacity-100" 
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <motion.div 
            variants={stagger}
            initial="initial"
            animate="animate"
            className="flex flex-col items-center"
          >
            {/* Badges */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-3 mb-12">
              {[
                { label: 'Efeito Tiffany', color: 'border-tiffany/20 text-tiffany' },
                { label: 'Cruelty Free', color: 'border-white/10 text-white/60' },
                { label: 'Glow Natural', color: 'border-babypink/20 text-babypink' }
              ].map((badge) => (
                <div key={badge.label} className={cn(
                  "flex items-center gap-2 px-4 py-1.5 rounded-full border bg-white/5 backdrop-blur-md text-[11px] font-semibold uppercase tracking-widest",
                  badge.color
                )}>
                  <Plus className="w-3 h-3" />
                  {badge.label}
                </div>
              ))}
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={fadeInUp}
              className="text-6xl md:text-[90px] font-sans font-medium tracking-tight leading-[0.9] mb-8"
            >
              Onde a Inovação <br />
              <span className="text-white">Encontra a <span className="text-tiffany">Beleza</span>.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 font-medium leading-relaxed"
            >
              Curadoria inteligente focada em alta performance e custo acessível. <br />
              A beleza que se adapta ao seu ritmo, sem complicações.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-black border border-white/20 text-white rounded-full font-semibold hover:bg-white hover:text-black transition-all">
                Começar agora grátis
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-full font-semibold hover:bg-white/10 transition-all">
                Conecte-se conosco
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Logo Marquee */}
        <div className="absolute bottom-12 left-0 right-0 z-10">
          <div className="flex overflow-hidden whitespace-nowrap opacity-40 select-none">
            <div className="animate-marquee flex items-center gap-16 px-16">
              {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
                <span key={i} className={cn(
                  "text-3xl font-display uppercase tracking-wider",
                  logo === "MAKE BARATINHA" ? "text-tiffany opacity-100" : "text-white opacity-40 grayscale"
                )}>
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid (Adapted to Dark Theme) */}
      <section id="categories" className="py-24 bg-black relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <span className="text-tiffany text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Explorar</span>
              <h2 className="text-5xl font-sans font-medium tracking-tight">Categorias <span className="text-white/30 italic">premium</span></h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.name}
                whileHover={{ y: -10 }}
                className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden cursor-pointer"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-sans font-medium">{cat.name}</h3>
                  <button className="mt-4 text-[10px] font-bold uppercase tracking-widest text-tiffany group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
                    Ver Coleção <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-24 bg-black relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-sans font-medium tracking-tight mb-8 leading-[0.8]">
              Essenciais do dia a <span className="text-tiffany">dia</span>.
            </h2>
            <div className="w-24 h-1 bg-tiffany mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group bg-white/5 border border-white/10 rounded-[2.5rem] p-6 hover:border-tiffany/50 transition-all cursor-pointer flex flex-col"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-black relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  {product.tag && (
                    <span className="absolute top-4 left-4 bg-tiffany text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                      {product.tag}
                    </span>
                  )}
                </div>
                <div className="flex-grow">
                  <h3 className="text-lg font-medium mb-1">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-tiffany font-bold uppercase tracking-widest text-[10px]">Ver Detalhes</span>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-auto">
                  <div className="flex gap-1">
                    {[...Array(product.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-tiffany text-tiffany" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="about" className="py-32 bg-black overflow-hidden relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 rotate-2">
                <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-tiffany/40 blur-[120px]" />
            </div>
            <div>
              <h2 className="text-5xl md:text-7xl font-sans font-medium tracking-tight mb-10 leading-[0.9]">
                Beleza que <br />
                <span className="text-tiffany italic">não pesa</span> no seu bolso.
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Alta Tecnologia", desc: "Fórmulas desenvolvidas em laboratórios de ponta para resultados reais." },
                  { title: "Acessibilidade", desc: "Democratizando o luxo com preços que fazem sentido para você." },
                  { title: "Sustentabilidade", desc: "Embalagens recicláveis e processos que respeitam o meio ambiente." }
                ].map((item) => (
                  <div key={item.title} className="group border-l border-white/10 pl-8 hover:border-tiffany transition-all">
                    <h4 className="text-xl font-medium mb-2 group-hover:text-tiffany transition-all">{item.title}</h4>
                    <p className="text-white/50 text-base leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black pt-32 pb-12 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <Mascot className="w-8 h-8 text-tiffany" />
                <span className="text-2xl font-medium tracking-tight whitespace-nowrap">
                  Make <span className="text-tiffany italic">Baratinha</span>
                </span>
              </div>
              <div className="flex gap-6 opacity-40">
                <Instagram className="w-5 h-5 cursor-pointer hover:text-tiffany hover:opacity-100 transition-all" />
                <Twitter className="w-5 h-5 cursor-pointer hover:text-tiffany hover:opacity-100 transition-all" />
                <Facebook className="w-5 h-5 cursor-pointer hover:text-tiffany hover:opacity-100 transition-all" />
              </div>
            </div>
            
            {['Menu', 'Coleção', 'Suporte'].map((title, i) => (
              <div key={title}>
                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 mb-8">{title}</h4>
                <ul className="space-y-4 text-white/50 text-sm font-medium">
                  {i === 0 && ['Home', 'Categorias', 'Inéditos', 'Reviews'].map(item => <li key={item} className="hover:text-tiffany cursor-pointer transition-all">{item}</li>)}
                  {i === 1 && ['Skincare', 'Makeup', 'Tools', 'Fragrances'].map(item => <li key={item} className="hover:text-tiffany cursor-pointer transition-all">{item}</li>)}
                  {i === 2 && ['FAQs', 'Shipping', 'Returns', 'Privacy'].map(item => <li key={item} className="hover:text-tiffany cursor-pointer transition-all">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">
            <p>&copy; 2026 Make Baratinha. Made for beauty.</p>
            <div className="flex gap-12">
              <span className="hover:text-white cursor-pointer transition-all">Terms</span>
              <span className="hover:text-white cursor-pointer transition-all">Privacy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-[#111111] border border-white/10 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 z-10 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-black border-r border-white/5">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
                <div className="flex gap-1 mb-8">
                  {[...Array(selectedProduct.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-tiffany text-tiffany" />)}
                </div>
                <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight mb-8 leading-none uppercase">{selectedProduct.name}</h2>
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl mb-12">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-tiffany mb-4">Comentário da Baratinha</h4>
                  <p className="text-white/70 italic font-serif leading-relaxed text-xl">"{selectedProduct.comment}"</p>
                </div>
                <button className="w-full py-5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-tiffany hover:text-white transition-all">
                  Adicionar à Wishlist
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
