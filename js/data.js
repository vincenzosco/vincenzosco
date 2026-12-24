/* =========================================
   Portfolio data — Vincenzo Scozzari
   Bilingue IT / EN
   ========================================= */

const I18N = {
  it: {
    nav: { home: 'Home', about: 'Chi sono', skills: 'Competenze', projects: 'Progetti', experience: 'Esperienza', contact: 'Contatti' },
    cta: { contact: 'Contattami' },
    hero: {
      badge: 'Disponibile per nuovi progetti',
      sub: { it: 'Sviluppo app mobile e prodotti full stack. Creo esperienze digitali belle, veloci e che funzionano davvero.', en: 'I build mobile apps and full-stack products. Beautiful, fast digital experiences that actually work.' },
      cta1: 'Vedi i progetti', cta2: 'Scrivimi', scroll: 'Scorri per scoprire di più'
    },
    about: {
      label: 'Sviluppatore mobile', where: 'Italia · Remote friendly',
      title: 'Chi sono',
      text1: { it: 'Ciao! Sono Vincenzo, sviluppatore mobile e full stack con base in Italia. La mia passione è creare app mobili che siano belle da vedere, fluide da usare e solide sotto il cofano.', en: 'Hi! I\'m Vincenzo, a mobile and full stack developer based in Italy. My passion is creating mobile apps that look great, feel smooth, and are solid under the hood.' },
      text2: { it: 'Oltre allo sviluppo mobile, lavoro su prodotti web completi: backend, API, database e interfacce moderne. Amo curare ogni dettaglio, dall\'animazione di un bottone all\'architettura dell\'applicazione.', en: 'Beyond mobile, I build complete web products: backend, APIs, databases, and modern interfaces. I love taking care of every detail, from a button animation to the application architecture.' },
      years: '5+', yearsLabel: 'anni di esperienza', apps: '50+', appsLabel: 'app pubblicate'
    },
    skills: { title: 'Competenze', sub: { it: 'Gli strumenti che uso ogni giorno per costruire prodotti digitali.', en: 'The tools I use every day to build digital products.' },
      mobile: 'Mobile App', fullstack: 'Full Stack', tools: 'Tool & DevOps' },
    skill: { flutter: 'Flutter / Dart', reactnative: 'React Native', swift: 'Swift / SwiftUI', kotlin: 'Kotlin / Android', dart: 'Dart', node: 'Node.js', react: 'React', typescript: 'TypeScript', python: 'Python', postgres: 'PostgreSQL' },
    tool: { git: 'Git', docker: 'Docker', github: 'GitHub Actions', figma: 'Figma', vscode: 'VS Code', linux: 'Linux', firebase: 'Firebase', blender: 'Blender' },
    projects: { title: 'Progetti', sub: { it: 'Alcune delle app mobile e dei prodotti web che ho realizzato.', en: 'Some of the mobile apps and web products I have built.' }, cta: { it: 'Vedi progetto', en: 'See project' } },
    filter: { all: 'Tutti', mobile: 'Mobile', web: 'Web' },
    exp: { title: 'Esperienza', sub: { it: 'Il mio percorso professionale.', en: 'My professional journey.' } },
    contact: { title: 'Contattami', text: { it: 'Hai un\'idea per un\'app mobile o un prodotto web? Scrivimi, parliamone insieme.', en: 'Have an idea for a mobile app or a web product? Write to me, let\'s talk about it.' },
      email: 'Email', emailVal: 'vincenzo@example.com', github: 'GitHub', linkedin: 'LinkedIn', phone: 'Mobile', phoneVal: '+39 3XX XXX XXXX' },
    form: { name: 'Nome', email: 'Email', subject: 'Oggetto', message: 'Messaggio', send: 'Invia messaggio' },
    footer: { text: 'Sviluppatore mobile e full stack. Realizzato con passione.', lang: 'Italiano · English' }
  },
  en: {
    nav: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    cta: { contact: 'Contact me' },
    hero: {
      badge: 'Available for new projects',
      sub: { it: 'Sviluppo app mobile e prodotti full stack. Creo esperienze digitali belle, veloci e che funzionano davvero.', en: 'I build mobile apps and full-stack products. Beautiful, fast digital experiences that actually work.' },
      cta1: 'See projects', cta2: 'Write me', scroll: 'Scroll to discover more'
    },
    about: {
      label: 'Mobile Developer', where: 'Italy · Remote friendly',
      title: 'About me',
      text1: { it: 'Ciao! Sono Vincenzo, sviluppatore mobile e full stack con base in Italia. La mia passione è creare app mobili che siano belle da vedere, fluide da usare e solide sotto il cofano.', en: 'Hi! I\'m Vincenzo, a mobile and full stack developer based in Italy. My passion is creating mobile apps that look great, feel smooth, and are solid under the hood.' },
      text2: { it: 'Oltre allo sviluppo mobile, lavoro su prodotti web completi: backend, API, database e interfacce moderne. Amo curare ogni dettaglio, dall\'animazione di un bottone all\'architettura dell\'applicazione.', en: 'Beyond mobile, I build complete web products: backend, APIs, databases, and modern interfaces. I love taking care of every detail, from a button animation to the application architecture.' },
      years: '5+', yearsLabel: 'years of experience', apps: '50+', appsLabel: 'apps published'
    },
    skills: { title: 'Skills', sub: { it: 'Gli strumenti che uso ogni giorno per costruire prodotti digitali.', en: 'The tools I use every day to build digital products.' },
      mobile: 'Mobile Apps', fullstack: 'Full Stack', tools: 'Tools & DevOps' },
    skill: { flutter: 'Flutter / Dart', reactnative: 'React Native', swift: 'Swift / SwiftUI', kotlin: 'Kotlin / Android', dart: 'Dart', node: 'Node.js', react: 'React', typescript: 'TypeScript', python: 'Python', postgres: 'PostgreSQL' },
    tool: { git: 'Git', docker: 'Docker', github: 'GitHub Actions', figma: 'Figma', vscode: 'VS Code', linux: 'Linux', firebase: 'Firebase', blender: 'Blender' },
    projects: { title: 'Projects', sub: { it: 'Alcune delle app mobile e dei prodotti web che ho realizzato.', en: 'Some of the mobile apps and web products I have built.' }, cta: { it: 'Vedi progetto', en: 'See project' } },
    filter: { all: 'All', mobile: 'Mobile', web: 'Web' },
    exp: { title: 'Experience', sub: { it: 'Il mio percorso professionale.', en: 'My professional journey.' } },
    contact: { title: 'Contact me', text: { it: 'Hai un\'idea per un\'app mobile o un prodotto web? Scrivimi, parliamone insieme.', en: 'Have an idea for a mobile app or a web product? Write to me, let\'s talk about it.' },
      email: 'Email', emailVal: 'vincenzo@example.com', github: 'GitHub', linkedin: 'LinkedIn', phone: 'Mobile', phoneVal: '+39 3XX XXX XXXX' },
    form: { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send message' },
    footer: { text: 'Mobile and full stack developer. Built with passion.', lang: 'Italiano · English' }
  }
};

const PROJECTS = [
  {
    id: 'chat-app',
    category: 'mobile',
    featured: true,
    title: { it: 'ChattaNow', en: 'ChattaNow' },
    desc: { it: 'App di messaggistica in tempo reale con chat crittografate, notifiche push e profili utente. Costruita con Flutter e Firebase.', en: 'Real-time messaging app with encrypted chats, push notifications and user profiles. Built with Flutter and Firebase.' },
    tech: ['Flutter', 'Firebase', 'Dart'],
    image: null, // CSS phone mockup
    link: '#'
  },
  {
    id: 'fitness-app',
    category: 'mobile',
    featured: true,
    title: { it: 'FitTrack', en: 'FitTrack' },
    desc: { it: 'Tracker di allenamento e nutrizione con grafici interattivi, obiettivi personalizzati e integrazione indossabili.', en: 'Workout and nutrition tracker with interactive charts, custom goals and wearable integration.' },
    tech: ['React Native', 'TypeScript', 'Expo'],
    image: null,
    link: '#'
  },
  {
    id: 'ecommerce-mobile',
    category: 'mobile',
    title: { it: 'ShopSwift', en: 'ShopSwift' },
    desc: { it: 'E-commerce nativo per iOS e Android con carrello, pagamenti integrati e catalogo prodotti sincronizzato in cloud.', en: 'Native e-commerce for iOS and Android with cart, integrated payments and cloud-synced product catalog.' },
    tech: ['Swift', 'SwiftUI', 'SwiftUI'],
    image: null,
    link: '#'
  },
  {
    id: 'travel-web',
    category: 'web',
    title: { it: 'Wanderlust', en: 'Wanderlust' },
    desc: { it: 'Piattaforma di viaggio full stack per scoprire destinazioni, prenotare alloggi e creare itinerari personalizzati.', en: 'Full-stack travel platform to discover destinations, book stays and create custom itineraries.' },
    tech: ['React', 'Node.js', 'PostgreSQL'],
    image: null,
    link: '#'
  },
  {
    id: 'dashboard',
    category: 'web',
    title: { it: 'Analytics Dashboard', en: 'Analytics Dashboard' },
    desc: { it: 'Dashboard di analisi dati in tempo reale con visualizzazioni interattive, export report e autenticazione multi-ruolo.', en: 'Real-time data analytics dashboard with interactive visualizations, report export and multi-role auth.' },
    tech: ['TypeScript', 'React', 'Python'],
    image: null,
    link: '#'
  },
  {
    id: 'habit-app',
    category: 'mobile',
    title: { it: 'Habitly', en: 'Habitly' },
    desc: { it: 'App per costruire buone abitudini con streak, promemoria intelligenti e statistiche settimanali.', en: 'Habit-building app with streaks, smart reminders and weekly statistics.' },
    tech: ['Kotlin', 'Android', 'Jetpack Compose'],
    image: null,
    link: '#'
  }
];

const TIMELINE = [
  {
    date: '2022 → Oggi',
    title: { it: 'Senior Mobile Developer', en: 'Senior Mobile Developer' },
    company: { it: 'TechStudio Italia', en: 'TechStudio Italia' },
    desc: { it: 'Sviluppo e manutenzione di app mobile per clienti enterprise, architettura Flutter e React Native.', en: 'Development and maintenance of mobile apps for enterprise clients, Flutter and React Native architecture.' },
    tech: ['Flutter', 'Firebase', 'CI/CD']
  },
  {
    date: '2020 → 2022',
    title: { it: 'Full Stack Developer', en: 'Full Stack Developer' },
    company: { it: 'WebCraft Agency', en: 'WebCraft Agency' },
    desc: { it: 'Realizzazione di piattaforme web complete, backend in Node.js e interfacce React responsive.', en: 'Complete web platforms, Node.js backend and responsive React interfaces.' },
    tech: ['Node.js', 'React', 'PostgreSQL']
  },
  {
    date: '2018 → 2020',
    title: { it: 'Junior Mobile Developer', en: 'Junior Mobile Developer' },
    company: { it: 'AppLab', en: 'AppLab' },
    desc: { it: 'Primi progetti mobile nativi per iOS (Swift) e Android (Kotlin), pubblicazione su App Store e Play Store.', en: 'First native mobile projects for iOS (Swift) and Android (Kotlin), published on App Store and Play Store.' },
    tech: ['Swift', 'Kotlin', 'Xcode']
  }
];
