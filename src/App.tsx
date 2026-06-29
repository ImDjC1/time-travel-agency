import { useState, useEffect, useRef } from 'react';
import { Menu, X, Clock, Star, Shield, Users, MapPin, Calendar, Send, ChevronDown, MessageCircle, Sparkles, Globe, Heart, ArrowRight, Compass, Crown, Quote, Map, History, Info } from 'lucide-react';

// Destinations data
const destinations = [
  {
    id: 1,
    title: 'Paris 1889',
    subtitle: 'La Belle Époque',
    era: 'XIXe Siècle',
    location: 'Paris, France',
    year: '1889',
    description: 'Plongez dans l\'effervescence de l\'Exposition Universelle. Contemplez la Tour Eiffel nouvellement érigée, flânez dans les cafés de Montmartre.',
    fullDescription: 'Vivez l\'apogée de la Belle Époque parisienne lors de l\'Exposition Universelle de 1889. Admirez la Tour Eiffel tout juste achevée, savourez l\'ambiance des grands boulevards, et imprégnez-vous de l\'atmosphère artistique de Montmartre.',
    highlights: ['Tour Eiffel - Inauguration officielle', 'Moulin Rouge - Soirée privée', 'Exposition Universelle - Accès VIP', 'Rencontre avec des artistes'],
    image: '/images/Paris_1889.png',
    tags: ['Art', 'Culture', 'Monument'],
    price: 25000,
    duration: '7 jours',
    rating: 4.9,
    reviews: 127,
    travelers: 24,
  },
  {
    id: 2,
    title: 'Crétacé -65M',
    subtitle: 'L\'Ère des Dinosaures',
    era: 'Crétacé Supérieur',
    location: 'Amérique du Nord',
    year: '-65 000 000',
    description: 'Retournez à la fin du Crétacé. Observez les derniers dinosaures dans leur habitat naturel, des Tyrannosaures aux Tricératops.',
    fullDescription: 'Aventurez-vous dans une ère où régnaient les plus impressionnantes créatures terrestres. Observez des Tyrannosaures Rex à la chasse, des Tricératops en troupeau.',
    highlights: ['Observation de Tyrannosaures Rex', 'Exploration de nids de dinosaures', 'Excursion nocturne encadrée', 'Collection de fossiles authentiques'],
    image: '/images/Cretace_-65M.png',
    tags: ['Nature', 'Aventure', 'Science'],
    price: 75000,
    duration: '5 jours',
    rating: 4.8,
    reviews: 89,
    travelers: 12,
  },
  {
    id: 3,
    title: 'Florence 1504',
    subtitle: 'La Renaissance Italienne',
    era: 'XVIe Siècle',
    location: 'Florence, Italie',
    year: '1504',
    description: 'Entrez dans l\'atelier de Michel-Ange et assistez à la création du David. Découvrez Florence sous les Médicis.',
    fullDescription: 'Plongez au cœur de la Renaissance florentine à son apogée. Visitez l\'atelier de Michel-Ange, rencontrez Léonard de Vinci dans ses recherches.',
    highlights: ['Atelier de Michel-Ange - Session privée', 'Palais Médicis - Dîner de gala', 'Baptistère - Visite exclusive', 'Rencontre avec des humanistes'],
    image: '/images/Florence_1504.png',
    tags: ['Art', 'Histoire', 'Architecture'],
    price: 45000,
    duration: '6 jours',
    rating: 4.95,
    reviews: 156,
    travelers: 18,
  },
];

const faqData = [
  {
    question: 'Comment fonctionne le voyage temporel ?',
    answer: 'Notre technologie brevetée de téléportation quantique permet de plier l\'espace-temps, créant des portails vers n\'importe quelle époque. Chaque voyage est supervisé par notre équipe d\'ingénieurs temporels.',
  },
  {
    question: 'Y a-t-il des risques de paradoxe temporel ?',
    answer: 'Nos protocoles de sécurité évitent toute altération du continuum espace-temps. Un système de bulle de réalité vous permet d\'observer de manière sécurisée.',
  },
  {
    question: 'Combien de personnes peuvent voyager ensemble ?',
    answer: 'Nos expéditions sont limitées à 12 à 24 voyageurs maximum selon la destination, garantissant une expérience intime et personnalisée.',
  },
  {
    question: 'Quels sont les équipements fournis ?',
    answer: 'Nous fournissons des combinaisons de protection temporelle, des traducteurs universels, des dispositifs d\'enregistrement et un guide expert.',
  },
  {
    question: 'Peut-on ramener des souvenirs du passé ?',
    answer: 'De petits objets authentiques peuvent être ramenés, et nos équipes vous aident à constituer une collection de souvenirs certifiés.',
  },
];

// Chatbot configuration
const quickActions = [
  { label: 'Destinations', icon: Map, query: 'Quelles destinations proposez-vous ?' },
  { label: 'Tarifs', icon: Star, query: 'Quels sont vos tarifs ?' },
  { label: 'Sécurité', icon: Shield, query: 'Est-ce sécurisé ?' },
  { label: 'Conseil', icon: Info, query: 'Quel voyage me conseillez-vous ?' },
];

const chatResponses: Record<string, string> = {
  greeting: 'Bonjour ! Je suis Augustin, votre conseiller en voyages temporels. Chaque époque a ses merveilles et ses secrets. Quelle période de l\'Histoire vous fait rêver ?',

  destinations: `Nous proposons trois expériences extraordinaires :\n\n🏛️ Paris 1889 - La Belle Époque, l'Exposition Universelle, la Tour Eiffel naissante (25 000€)\n\n🦖 Crétacé -65M - L'ère des dinosaures, la nature originelle (75 000€)\n\n🎨 Florence 1504 - La Renaissance, Michel-Ange, les Médicis (45 000€)\n\nChaque voyage inclut guides experts, hébergement d'époque et équipement complet. Laquelle vous tente ?`,

  paris: `Ah, Paris 1889 ! L'une de mes époques préférées. Imaginez-vous flâner sur les Champs-Élysées au moment de l'Exposition Universelle.\n\nVous contemplerez la Tour Eiffel nouvellement érigée - l'émotion est indescriptible. Vous rencontrerez peut-être Toulouse-Lautrec au Moulin Rouge, assisterez aux débuts du cinéma...\n\n7 jours de pur bonheur historique. 25 000€ par personne, groupe limité à 24 voyageurs pour une expérience intimiste. Les places pour 1889 partent très vite !`,

  cretace: `Le Crétacé, 65 millions d'années avant notre ère... C'est notre voyage le plus spectaculaire et le plus demandé.\n\nVoir un Tyrannosaure Rex à la chasse, sentir l'air ancestral, observer des Tricératops en troupeau... C'est l'aventure d'une vie. La technologie de protection quantique vous garantit une sécurité totale.\n\n5 jours intensifs, 75 000€, groupe limité à 12 courageux. Cette expérience transforme profondément ceux qui la vivent.`,

  florence: `Florence 1504, le cœur de la Renaissance italienne... Un moment où l'art, la science et l'humanisme fleurissent ensemble.\n\nVous visiterez l'atelier de Michel-Ange pendant la création du David, participerez à des discussions avec les humanistes, dînerez au Palais Médicis. L'ambiance électrique d'une époque qui change le monde.\n\n6 jours, 45 000€, maximum 18 voyageurs. Pour les passionnés d'art et d'histoire, c'est un pèlerinage.`,

  prix: `Nos tarifs reflètent l'exclusivité et la sécurité de chaque expérience :\n\n🏛️ Paris 1889 : 25 000€ / personne (7 jours)\n🦖 Crétacé -65M : 75 000€ / personne (5 jours)\n🎨 Florence 1504 : 45 000€ / personne (6 jours)\n\nTout est inclus : voyage temporel, hébergement d'époque authentique, gastronomie historique, guides experts, équipement, assurance temporelle.\n\nUn acompte de 30% sécurise votre place. Souhaitez-vous un devis personnalisé ?`,

  securite: `Notre priorité absolue est votre sécurité. Voici nos garanties :\n\n✓ Bulle de réalité quantique - Vous observez sans altérer l'histoire\n✓ Technologie brevetée sans aucun incident depuis 2089\n✓ Équipe d'ingénieurs temporels en surveillance 24h/24\n✓ Dispositifs de protection individuelle dernière génération\n✓ Retour garanti au moment exact du départ\n\n2 400+ voyageurs nous ont fait confiance, avec un bilan parfait. Votre sécurité est notre fierté.`,

  reservation: `Réserver avec nous est simple :\n\n1. Choisissez votre destination et date\n2. Remplissez notre formulaire avec vos coordonnées\n3. Un conseiller vous contacte sous 24h\n4. Acompte de 30% à la réservation\n5. Solde 30 jours avant le départ\n\nJe peux vous orienter vers notre formulaire de réservation, ou répondre à vos questions spécifiques. Que préférez-vous ?`,

  conseil: `Pour vous conseiller au mieux, permettez-moi de vous poser quelques questions :\n\n• Êtes-vous plutôt attiré par l'art et la culture, l'aventure et la nature, ou les moments historiques majeurs ?\n\n• Voyagez-vous seul, en couple, ou en famille ?\n\n• Avez-vous déjà voyagé dans le temps auparavant ?\n\nSelon vos réponses, je pourrai vous orienter vers l'expérience qui vous correspond parfaitement. Chaque époque a une âme unique à offrir.`,

  duree: `La durée varie selon l'intensité de chaque expérience :\n\n🏛️ Paris 1889 : 7 jours - Pour s'imprégner de la Belle Époque\n🦖 Crétacé -65M : 5 jours - Une aventure intense et époustouflante\n🎨 Florence 1504 : 6 jours - Le temps de s'enrichir des trésors de la Renaissance\n\nDans tous les cas, vous revenez au moment exact de votre départ. Le temps s'écoule normalement pendant le voyage. Vous ne perdrez aucune seconde de votre vie présente !`,

  default: `Je suis Augustin, passionné d'histoire depuis toujours. Chaque voyage que nous proposons est une porte vers l'extraordinaire.\n\nVous pouvez me demander nos destinations, nos tarifs, la sécurité, ou simplement me dire ce qui vous passionne dans l'histoire. Quelle époque vous fait rêver ?`,
};

function handleChatQuestion(message: string): string {
  const msg = message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Destinations
  if (msg.includes('paris') || msg.includes('1889') || msg.includes('eiffel') || msg.includes('belle epoque')) {
    return chatResponses.paris;
  }
  if (msg.includes('cretace') || msg.includes('dinosaure') || msg.includes('prehisto') || msg.includes('-65')) {
    return chatResponses.cretace;
  }
  if (msg.includes('florence') || msg.includes('1504') || msg.includes('renaissance') || msg.includes('medicis') || msg.includes('michel')) {
    return chatResponses.florence;
  }
  if (msg.includes('destination') || msg.includes('voyage') || msg.includes('aller')) {
    return chatResponses.destinations;
  }

  // Prices
  if (msg.includes('prix') || msg.includes('tarif') || msg.includes('combien') || msg.includes('coute') || msg.includes('budget')) {
    return chatResponses.prix;
  }

  // Security
  if (msg.includes('secur') || msg.includes('risque') || msg.includes('danger') || msg.includes('paradoxe') || msg.includes('sur')) {
    return chatResponses.securite;
  }

  // Booking
  if (msg.includes('reserv') || msg.includes('book') || msg.includes('inscri') || msg.includes('partir')) {
    return chatResponses.reservation;
  }

  // Advice
  if (msg.includes('conseil') || msg.includes('recommand') || msg.includes('choisir') || msg.includes('meilleur')) {
    return chatResponses.conseil;
  }

  // Duration
  if (msg.includes('duree') || msg.includes('temps') || msg.includes('jour') || msg.includes('long')) {
    return chatResponses.duree;
  }

  // Greeting
  if (msg.includes('bonjour') || msg.includes('salut') || msg.includes('hello') || msg.includes('bonsoir')) {
    return chatResponses.greeting;
  }

  return chatResponses.default;
}

// Header Component
function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Assistant IA', href: '#faq' },
    { name: 'Réserver', href: '#booking' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? 'bg-dark-500/80 backdrop-blur-2xl border-b border-white/5 py-4'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-4 group">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-transparent rounded-2xl group-hover:from-primary-400/30 transition-all duration-500" />
              <div className="absolute inset-0 rounded-2xl border border-primary-500/20 group-hover:border-primary-500/40 transition-colors" />
              <Clock className="w-6 h-6 text-primary-400 relative z-10 group-hover:rotate-12 transition-transform duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl font-semibold gradient-gold-subtle tracking-tight">TimeTravel</span>
              <span className="text-white/40 text-xs tracking-[0.2em] uppercase -mt-0.5">Agency</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-white/60 hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-primary-400 to-primary-600 group-hover:w-full transition-all duration-500" />
              </a>
            ))}
            <a href="#booking" className="btn-gold text-sm py-3 px-6">Réserver</a>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white/60 hover:text-white transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="lg:hidden mt-6 pb-6 border-t border-white/10 pt-6 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/70 hover:text-primary-400 transition-colors py-2 text-lg"
                >
                  {link.name}
                </a>
              ))}
              <a href="#booking" onClick={() => setIsMobileMenuOpen(false)} className="btn-gold text-center mt-4">Réserver</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

// Hero Section
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-dark-500 to-dark-600" />

        {/* Top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[600px] bg-radial-glow opacity-80" />

        {/* Animated orbs */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-primary-400/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '3s' }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-transparent to-dark-500/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-500/30 via-transparent to-dark-500/30" />

        {/* Central timeline */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/20 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-primary-500/20 bg-primary-500/5 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
            <span className="text-sm text-primary-300 font-medium tracking-wide">Voyages Temporels de Luxe</span>
          </div>
        </div>

        {/* Headline */}
        <div className="mt-12 mb-8 animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.3s' }}>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight">
            <span className="text-white text-shadow-hero">Voyagez dans les</span>
            <br />
            <span className="gradient-gold text-glow">plus grandes époques</span>
            <br />
            <span className="text-white text-shadow-hero">de l'Histoire</span>
          </h1>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-12 animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.5s' }}>
          Découvrez des expériences exclusives à travers le temps. De la Renaissance à l'ère des dinosaures,
          plongez dans l'histoire avec un luxe inégalé et une sécurité absolue.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.7s' }}>
          <a href="#destinations" className="btn-gold text-base inline-flex items-center justify-center gap-3">
            <Compass className="w-5 h-5" />
            Explorer nos destinations
          </a>
          <a href="#agency" className="btn-outline text-base inline-flex items-center justify-center gap-3">
            Découvrir l'agence
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up" style={{ opacity: 0, animationDelay: '0.9s' }}>
          {[
            { value: '127', label: 'Années explorées' },
            { value: '2.4K+', label: 'Voyageurs' },
            { value: '100%', label: 'Sécurité' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold gradient-gold-subtle">{stat.value}</div>
              <div className="text-xs text-white/40 mt-1 tracking-widest uppercase mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-5 h-9 border border-white/10 rounded-full flex justify-center pt-2">
            <div className="w-1 h-1.5 bg-primary-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Agency Section
function Agency() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Sécurité Absolue',
      description: 'Technologie quantique de pointe avec bulle de réalité protectrice. Retour garanti au moment exact du départ.',
    },
    {
      icon: Crown,
      title: 'Luxe Incomparable',
      description: 'Hébergements d\'époque authentiques, guides privés experts, gastronomie historique. L\'excellence à chaque instant.',
    },
    {
      icon: Users,
      title: 'Guidance Personnalisée',
      description: 'Chaque voyage est encadré par nos experts temporels et des historiens spécialisés.',
    },
  ];

  return (
    <section id="agency" ref={sectionRef} className="py-32 md:py-40 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-600 via-dark-500 to-dark-600" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-radial-glow opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 animate-on-scroll">
          <span className="text-primary-400/80 text-xs font-semibold tracking-[0.25em] uppercase">Notre Excellence</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 tracking-tight">
            Une agence <span className="gradient-gold-subtle">d'exception</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-xl mx-auto leading-relaxed">
            Depuis 2089, nous créons des expériences temporelles uniques. Notre expertise et notre technologie
            font de chaque voyage une aventure inoubliable.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="animate-on-scroll glass glass-hover rounded-3xl p-10 lg:p-12 text-center group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary-500/10 to-primary-600/5 border border-primary-500/10 flex items-center justify-center mb-8 group-hover:border-primary-500/30 transition-colors duration-500">
                <feature.icon className="w-8 h-8 text-primary-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-white/50 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="mt-24 animate-on-scroll">
          <div className="glass-gold rounded-3xl p-10 md:p-14 max-w-4xl mx-auto text-center relative">
            <Quote className="absolute top-8 left-8 w-8 h-8 text-primary-500/20" />
            <div className="flex justify-center mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary-400 fill-primary-400" />
              ))}
            </div>
            <blockquote className="text-xl md:text-2xl text-white/90 font-display italic mb-8 leading-relaxed">
              "Voir la Tour Eiffel s'illuminer en 1889 restera le plus beau moment de ma vie.
              TimeTravel Agency a dépassé toutes mes attentes."
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400/20 to-primary-600/10 flex items-center justify-center">
                <span className="text-primary-400 font-display font-semibold">M</span>
              </div>
              <div className="text-left">
                <span className="text-primary-400 font-medium block">Marie Dupont</span>
                <span className="text-white/40 text-sm">Voyageuse - Paris 1889</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Destination Card
function DestinationCard({
  destination,
  onClick,
  index
}: {
  destination: typeof destinations[0];
  onClick: () => void;
  index: number;
}) {
  return (
    <div
      className="animate-on-scroll card-premium rounded-3xl cursor-pointer group"
      style={{ animationDelay: `${index * 0.15}s` }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden rounded-t-3xl">
        <img
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/30 to-transparent" />

        {/* Rating */}
        <div className="absolute top-5 right-5">
          <div className="flex items-center gap-1.5 bg-dark-500/90 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/10">
            <Star className="w-4 h-4 text-primary-400 fill-primary-400" />
            <span className="text-sm font-semibold text-white">{destination.rating}</span>
          </div>
        </div>

        {/* Era tag */}
        <div className="absolute bottom-5 left-5">
          <span className="tag">{destination.era}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="mb-4">
          <h3 className="font-display text-2xl font-semibold text-white group-hover:text-primary-400 transition-colors duration-300">
            {destination.title}
          </h3>
          <p className="text-primary-400/80 mt-1">{destination.subtitle}</p>
        </div>

        <p className="text-white/50 text-sm leading-relaxed mb-5 line-clamp-3">
          {destination.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {destination.tags.map((tag) => (
            <span key={tag} className="text-xs px-3 py-1 bg-white/5 rounded-full text-white/40 border border-white/5">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div>
            <span className="text-2xl font-display font-bold gradient-gold-subtle">
              {destination.price.toLocaleString()}€
            </span>
            <span className="text-white/30 text-sm ml-1">/ pers.</span>
          </div>
          <div className="flex items-center gap-2 text-primary-400 text-sm font-medium group-hover:gap-3 transition-all duration-300">
            <span>Découvrir</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Destination Modal
function DestinationModal({
  destination,
  onClose,
}: {
  destination: typeof destinations[0] | null;
  onClose: () => void;
}) {
  if (!destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-500/95 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative glass rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-dark-500/80 backdrop-blur-sm rounded-full text-white/60 hover:text-white transition-colors border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative h-72 md:h-80">
          <img
            src={destination.image}
            alt={destination.title}
            className="w-full h-full object-cover rounded-t-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-300/50 to-transparent rounded-t-3xl" />
          <div className="absolute bottom-8 left-8">
            <span className="tag mb-3 inline-block">{destination.era}</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-2">
              {destination.title}
            </h2>
            <p className="text-primary-400 mt-1">{destination.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          {/* Quick info grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { icon: MapPin, label: 'Localisation', value: destination.location },
              { icon: Calendar, label: 'Année', value: destination.year },
              { icon: Clock, label: 'Durée', value: destination.duration },
              { icon: Users, label: 'Groupe max', value: `${destination.travelers} pers.` },
            ].map((item) => (
              <div key={item.label} className="glass rounded-2xl p-4 text-center">
                <item.icon className="w-5 h-5 text-primary-400 mx-auto mb-2" />
                <span className="text-white/40 text-xs block">{item.label}</span>
                <span className="text-white text-sm font-medium mt-1 block">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mb-10">
            <h3 className="font-display text-lg font-semibold text-white mb-4">À propos</h3>
            <p className="text-white/60 leading-relaxed">{destination.fullDescription}</p>
          </div>

          <div className="mb-10">
            <h3 className="font-display text-lg font-semibold text-white mb-4">Points forts inclus</h3>
            <div className="grid gap-3">
              {destination.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-4 glass rounded-xl p-4">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500/20 to-primary-600/10 flex items-center justify-center flex-shrink-0 border border-primary-500/20">
                    <span className="text-primary-400 text-xs font-bold">{i + 1}</span>
                  </div>
                  <span className="text-white/70">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
            <div>
              <span className="text-3xl font-display font-bold gradient-gold-subtle">
                {destination.price.toLocaleString()}€
              </span>
              <span className="text-white/40 ml-2">par personne</span>
            </div>
            <a
              href="#booking"
              onClick={onClose}
              className="btn-gold text-base inline-flex items-center gap-3 w-full md:w-auto justify-center"
            >
              Réserver ce voyage
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Destinations Section
function Destinations() {
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="destinations" ref={sectionRef} className="py-32 md:py-40 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-600 via-navy-900/20 to-dark-600" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 animate-on-scroll">
          <span className="text-primary-400/80 text-xs font-semibold tracking-[0.25em] uppercase">Nos Destinations</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 tracking-tight">
            Explorez <span className="gradient-gold-subtle">l'Histoire</span>
          </h2>
          <p className="text-white/40 mt-6 max-w-xl mx-auto leading-relaxed">
            Chaque destination est une porte vers une époque fascinante. Choisissez votre aventure.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onClick={() => setSelectedDestination(destination)}
              index={index}
            />
          ))}
        </div>
      </div>

      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
      />
    </section>
  );
}

// FAQ Section
function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-32 md:py-40 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-600 via-dark-500 to-dark-600" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-primary-400/80 text-xs font-semibold tracking-[0.25em] uppercase">FAQ</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-6 tracking-tight">
            Questions <span className="gradient-gold-subtle">Fréquentes</span>
          </h2>
        </div>

        {/* Items */}
        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="animate-on-scroll glass glass-hover rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left group"
              >
                <span className="font-medium text-white/90 pr-8 group-hover:text-white transition-colors">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary-400 flex-shrink-0 transition-transform duration-500 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? 'max-h-40' : 'max-h-0'
                }`}
              >
                <p className="px-6 pb-6 text-white/50 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Booking Form
function BookingForm() {
  const [formData, setFormData] = useState({
    destination: '',
    date: '',
    travelers: '1',
    email: '',
    name: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.destination) newErrors.destination = 'Sélectionnez une destination';
    if (!formData.date) newErrors.date = 'Sélectionnez une date';
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    if (!formData.name) newErrors.name = 'Entrez votre nom';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
      setFormData({ destination: '', date: '', travelers: '1', email: '', name: '' });
    }
  };

  return (
    <section id="booking" ref={sectionRef} className="py-32 md:py-40 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-600 to-dark-600" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-radial-glow opacity-20" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-primary-400/80 text-xs font-semibold tracking-[0.25em] uppercase">Réservation</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-6 tracking-tight">
            Réservez Votre <span className="gradient-gold-subtle">Voyage</span>
          </h2>
          <p className="text-white/40 mt-6">
            Complétez le formulaire pour commencer votre aventure
          </p>
        </div>

        {/* Form */}
        <div className="animate-on-scroll glass rounded-3xl p-8 md:p-12">
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-full flex items-center justify-center border border-primary-500/20 mb-6">
                <Shield className="w-10 h-10 text-primary-400" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-3">Demande envoyée !</h3>
              <p className="text-white/50">Notre équipe vous contactera dans les 24h.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/60 text-sm mb-3">Nom complet</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:border-primary-500/50 focus:bg-white/8 focus:outline-none transition-all"
                    placeholder="Jean Dupont"
                  />
                  {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-3">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:border-primary-500/50 focus:bg-white/8 focus:outline-none transition-all"
                    placeholder="jean@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-3">Destination</label>
                  <select
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary-500/50 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-dark-500">Sélectionner</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.id.toString()} className="bg-dark-500">
                        {d.title} - {d.price.toLocaleString()}€
                      </option>
                    ))}
                  </select>
                  {errors.destination && <p className="text-red-400 text-sm mt-2">{errors.destination}</p>}
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-3">Voyageurs</label>
                  <select
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary-500/50 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n.toString()} className="bg-dark-500">
                        {n} voyageur{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white/60 text-sm mb-3">Date de départ</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-primary-500/50 focus:outline-none transition-all"
                  />
                  {errors.date && <p className="text-red-400 text-sm mt-2">{errors.date}</p>}
                </div>
              </div>

              <button type="submit" className="btn-gold w-full py-5 text-base flex items-center justify-center gap-3">
                <Send className="w-5 h-5" />
                Envoyer ma demande
              </button>

              <p className="text-white/30 text-sm text-center">
                En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// Chatbot Widget
function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<{ type: 'user' | 'bot'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([{ type: 'bot', text: chatResponses.greeting }]);
      }, 500);
    }
    setShowBubble(!isOpen);
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (message?: string) => {
    const text = message || input.trim();
    if (!text) return;
    setIsTyping(true);
    setMessages((prev) => [...prev, { type: 'user', text }]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [...prev, { type: 'bot', text: handleChatQuestion(text) }]);
      setIsTyping(false);
    }, 800 + Math.random() * 400);
  };

  return (
    <>
      {/* Floating bubble */}
      {showBubble && !isOpen && (
        <div
          className="fixed bottom-28 right-8 z-40 animate-fade-in-up"
          style={{ animationDuration: '0.5s' }}
        >
          <div className="relative">
            <div className="glass-gold rounded-2xl px-5 py-3 max-w-[260px] shadow-2xl shadow-primary-500/10">
              <p className="text-sm text-white/90 leading-relaxed">
                Bonjour ! Je suis Augustin. Que diriez-vous de découvrir l'Histoire autrement ? ✨
              </p>
              <button
                onClick={() => setIsOpen(true)}
                className="mt-3 text-xs text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                Démarrer une conversation →
              </button>
            </div>
            <div className="absolute -bottom-2 right-6 w-4 h-4 glass-gold transform rotate-45" />
          </div>
        </div>
      )}

      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 z-40 w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group ${
          isOpen ? 'bg-dark-400 scale-100' : 'bg-gradient-to-br from-primary-400 to-primary-600 scale-100 hover:scale-110'
        } shadow-2xl shadow-primary-500/20 border border-primary-500/20`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" />
        ) : (
          <MessageCircle className="w-7 h-7 text-dark-500 group-hover:rotate-12 transition-transform" />
        )}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dark-500 animate-pulse" />
        )}
      </button>

      {/* Window */}
      <div
        className={`fixed bottom-8 right-8 z-40 w-[380px] max-w-[calc(100vw-2rem)] rounded-3xl overflow-hidden transition-all duration-500 origin-bottom-right ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-95 translate-y-8 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 p-6 flex items-center justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.3), transparent 50%)'
          }} />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-dark-500/20 backdrop-blur-sm flex items-center justify-center border border-white/10 shadow-inner">
              <History className="w-7 h-7 text-dark-500" />
            </div>
            <div>
              <span className="font-display font-semibold text-dark-500 block">Augustin</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                <span className="text-dark-500/80 text-xs">Conseiller en voyages temporels</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-80 bg-gradient-to-b from-dark-400 to-dark-500 p-5 overflow-y-auto space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto bg-primary-500/10 rounded-2xl flex items-center justify-center mb-4 border border-primary-500/20">
                <Sparkles className="w-8 h-8 text-primary-400 animate-pulse" />
              </div>
              <p className="text-white/40 text-sm">Connexion en cours...</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              style={{ animationDuration: '0.3s' }}
            >
              {msg.type === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center mr-2 flex-shrink-0 border border-primary-500/20">
                  <History className="w-4 h-4 text-primary-400" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-dark-500'
                    : 'glass border border-white/5 text-white/90'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center mr-2 border border-primary-500/20">
                <History className="w-4 h-4 text-primary-400" />
              </div>
              <div className="glass rounded-2xl px-4 py-3 border border-white/5">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-primary-400/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-primary-400/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-primary-400/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && !isTyping && (
          <div className="bg-dark-300 px-4 py-3 border-t border-white/5">
            <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2 font-medium">Questions fréquentes</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleSend(action.query)}
                  className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-white/70 hover:text-white transition-colors border border-white/5"
                >
                  <action.icon className="w-3.5 h-3.5 text-primary-400" />
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="bg-dark-300 p-4 border-t border-white/5">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Votre question..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/40 focus:border-primary-500/40 focus:bg-white/8 focus:outline-none transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center hover:shadow-lg hover:shadow-primary-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 text-dark-500" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Footer
function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/5 bg-dark-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Clock className="w-6 h-6 text-primary-400" />
              <span className="font-display text-xl font-semibold gradient-gold-subtle">TimeTravel Agency</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              L'expérience temporelle ultime depuis 2089. Voyagez à travers l'Histoire avec luxe et sécurité.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium mb-6 text-sm">Navigation</h4>
            <div className="space-y-3">
              <a href="#destinations" className="block text-white/40 hover:text-primary-400 text-sm transition-colors">Destinations</a>
              <a href="#agency" className="block text-white/40 hover:text-primary-400 text-sm transition-colors">Notre Agence</a>
              <a href="#faq" className="block text-white/40 hover:text-primary-400 text-sm transition-colors">FAQ</a>
              <a href="#booking" className="block text-white/40 hover:text-primary-400 text-sm transition-colors">Réservation</a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium mb-6 text-sm">Contact</h4>
            <div className="space-y-3 text-white/40 text-sm">
              <p className="flex items-center gap-3"><Globe className="w-4 h-4 text-primary-400/60" /> contact@timetravel.agency</p>
              <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary-400/60" /> Paris, France - 2089</p>
              <p className="flex items-center gap-3"><Heart className="w-4 h-4 text-primary-400/60" /> 2.4k+ voyageurs satisfaits</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2024 TimeTravel Agency. Tous droits réservés.</p>
          <p className="text-white/20 text-sm">Projet fictif créé pour démonstration</p>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-dark-500">
      <Header />
      <main>
        <Hero />
        <Agency />
        <Destinations />
        <FAQ />
        <BookingForm />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
