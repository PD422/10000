import { useApp } from '../contexts/AppContext';

// Simple translation system - can be expanded later
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.portfolio': 'Portfolio',
    'nav.market': 'Market Data',
    'nav.founders': 'Founders',
    'nav.vcradar': 'VC Radar',
    'nav.demoday': 'Demo Day',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.invest': 'Invest',
    'common.learn_more': 'Learn More',
    
    // Home page
    'home.title': 'Discover the Next Unicorns',
    'home.subtitle': 'Invest in promising startups and join the journey to billion-dollar valuations',
    'home.featured_projects': 'Featured Projects',
    'home.market_overview': 'Market Overview',
    'home.recent_activity': 'Recent Activity',
    
    // Home features
    'home.features.aiMatching': 'AI-Powered Matching',
    'home.features.dataAnalytics': 'Advanced Analytics',
    'home.features.networking': 'Expert Network',
    'home.features.demoDay': 'Demo Day Events',
    'home.features.portfolio': 'Portfolio Management',
    'home.features.security': 'Enterprise Security',
    
    // Projects
    'projects.title': 'Investment Opportunities',
    'projects.filter': 'Filter Projects',
    'projects.category': 'Category',
    'projects.stage': 'Stage',
    'projects.funding_goal': 'Funding Goal',
    'projects.current_funding': 'Current Funding',
    'projects.investors': 'Investors',
    'projects.days_left': 'Days Left',
    
    // Portfolio
    'portfolio.title': 'My Portfolio',
    'portfolio.total_value': 'Total Value',
    'portfolio.total_invested': 'Total Invested',
    'portfolio.roi': 'ROI',
    'portfolio.active_investments': 'Active Investments',
    
    // Authentication
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.logout': 'Logout',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.forgot_password': 'Forgot Password?',
    
    // Market Data
    'market.indices': 'Market Indices',
    'market.crypto': 'Cryptocurrency',
    'market.commodities': 'Commodities',
    'market.change': 'Change',
    'market.price': 'Price',
    
    // Founders
    'founders.title': 'Meet the Founders',
    'founders.expertise': 'Expertise',
    'founders.achievements': 'Achievements',
    'founders.seeking': 'Seeking',
    
    // VC Radar
    'vc.title': 'VC Radar',
    'vc.match_score': 'Match Score',
    'vc.focus_areas': 'Focus Areas',
    'vc.investment_stage': 'Investment Stage',
    'vc.check_size': 'Check Size',
    'vc.portfolio': 'Portfolio Companies',
    
    // Demo Day
    'demo.title': 'Demo Day Events',
    'demo.upcoming': 'Upcoming Events',
    'demo.register': 'Register',
    'demo.presenters': 'Presenters',
    'demo.attendees': 'Expected Attendees',
    'demo.categories': 'Categories'
  },
  es: {
    // Basic Spanish translations - can be expanded
    'nav.home': 'Inicio',
    'nav.projects': 'Proyectos',
    'nav.portfolio': 'Portafolio',
    'nav.market': 'Datos de Mercado',
    'nav.founders': 'Fundadores',
    'nav.vcradar': 'Radar VC',
    'nav.demoday': 'Día de Demo',
    
    'common.loading': 'Cargando...',
    'common.error': 'Error',
    'common.success': 'Éxito',
    'common.cancel': 'Cancelar',
    'common.save': 'Guardar',
    'common.invest': 'Invertir',
    'common.learn_more': 'Saber Más',
    
    'home.title': 'Descubre los Próximos Unicornios',
    'home.subtitle': 'Invierte en startups prometedoras y únete al viaje hacia valoraciones de mil millones',
    'home.featured_projects': 'Proyectos Destacados',
    
    'auth.login': 'Iniciar Sesión',
    'auth.register': 'Registrarse',
    'auth.logout': 'Cerrar Sesión',
    'auth.email': 'Correo Electrónico',
    'auth.password': 'Contraseña'
  }
};

export const useTranslation = () => {
  const { state } = useApp();
  const { language } = state;
  
  const t = (key, fallback = key) => {
    const currentTranslations = translations[language] || translations.en;
    return currentTranslations[key] || fallback;
  };
  
  return { t, language };
};
