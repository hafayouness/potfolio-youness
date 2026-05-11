// src/contexts/LanguageContext.jsx
import React, { createContext, useState, useContext } from "react";

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      experience: "Expérience",
      contact: "Contact",
    },
    // Hero
    hero: {
      title: "Youness Hafa",
      subtitle: "Full Stack Developer",
      description:
        "Je crée des applications web et mobiles modernes, performantes et élégantes. Passionné par les nouvelles technologies et l'innovation.",
      cta: "Me contacter",
      scroll: "Découvrir",
    },

    about: {
      title: "À propos de moi",
      description1:
        "Développeur Full Stack passionné avec plus de 5 ans d'expérience dans la création d'applications web et mobiles robustes. J'ai eu l'opportunité de travailler avec des startups innovantes et des entreprises établies.",
      description2:
        "Spécialisé dans l'écosystème JavaScript/TypeScript, je maîtrise aussi bien le frontend (React, Next.js) que le backend (Node.js, Python) et le mobile (React Native, Flutter).",
      stats: {
        projects: "Projets réalisés",
        clients: "Clients satisfaits",
        experience: "Années d'expérience",
        dedication: "Dévouement",
      },
      likes: {
        title: "Ce que j'aime",
        cleanCode: "Code propre & maintenable",
        cleanCodeDesc: "Je suis fan de code lisible, testé et bien documenté.",
        ux: "UX/UI Design",
        uxDesc: "L'expérience utilisateur est au cœur de mes préoccupations.",
        innovation: "Innovation continue",
        innovationDesc: "Je me forme constamment aux nouvelles technologies.",
      },
    },

    skills: {
      title: "Compétences techniques",
      subtitle: "Technologies et outils que j'utilise au quotidien",

      frontend: "Frontend",
      backend: "Backend",
      mobile: "Mobile",
      tools: "Outils & DevOps",

      levels: {
        beginner: "Débutant",
        intermediate: "Intermédiaire",
        advanced: "Avancé",
        expert: "Expert",
      },
    },

    projects: {
      title: "Projets récents",
      subtitle: "Découvrez mes dernières réalisations",
      github: "Voir GitHub",
    },

    experience: {
      title: "Parcours & formation",
      experience: "Expérience",
      education: "Formation",
      certifications: "Certifications",
    },

    contact: {
      title: "Me contacter",
      subtitle: "Une question ? Un projet ? Discutons-en !",

      info: "Informations",
      availability: "Disponibilité",
      availabilityText:
        "Actuellement disponible pour des missions freelance et collaborations. Réponse garantie sous 24h.",

      name: "Nom complet",
      email: "Email",
      message: "Message",
      send: "Envoyer",

      placeholderName: "Votre nom",
      placeholderEmail: "votre@email.com",
      placeholderMessage: "Votre message...",

      success: "Message envoyé avec succès !",
      error: "Erreur lors de l'envoi. Veuillez réessayer.",
    },

    footer: {
      description:
        "Développeur Full Stack passionné par la création d'applications web et mobiles innovantes.",

      navigation: "Navigation",
      follow: "Suivez-moi",

      rights: "Tous droits réservés.",
      made: "Fait avec ❤️ pour le code",

      links: {
        home: "Accueil",
        about: "À propos",
        skills: "Compétences",
        projects: "Projets",
        experience: "Expérience",
        contact: "Contact",
      },
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },

    hero: {
      title: "Youness Hafa",
      subtitle: "Full Stack Developer",
      description:
        "I create modern, performant, and elegant web and mobile applications. Passionate about new technologies and innovation.",
      cta: "Contact me",
      scroll: "Discover",
    },

    about: {
      title: "About me",
      description1:
        "Passionate Full Stack Developer with over 5 years of experience building robust web and mobile applications. I've had the opportunity to work with innovative startups and established companies.",
      description2:
        "Specialized in the JavaScript/TypeScript ecosystem, I master both frontend (React, Next.js) and backend (Node.js, Python) as well as mobile (React Native, Flutter).",
      stats: {
        projects: "Projects done",
        clients: "Happy clients",
        experience: "Years exp.",
        dedication: "Dedication",
      },
      likes: {
        title: "What I like",
        cleanCode: "Clean & Maintainable Code",
        cleanCodeDesc:
          "I'm a fan of readable, tested, and well-documented code.",
        ux: "UX/UI Design",
        uxDesc: "User experience is at the heart of my concerns.",
        innovation: "Continuous Innovation",
        innovationDesc: "I constantly train myself in new technologies.",
      },
    },

    skills: {
      title: "Technical Skills",
      subtitle: "Technologies and tools I use daily",

      frontend: "Frontend",
      backend: "Backend",
      mobile: "Mobile",
      tools: "Tools & DevOps",

      levels: {
        beginner: "Beginner",
        intermediate: "Intermediate",
        advanced: "Advanced",
        expert: "Expert",
      },
    },

    projects: {
      title: "Recent Projects",
      subtitle: "Check out my latest work",
      github: "View GitHub",
    },

    experience: {
      title: "Journey & Education",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications",
    },

    contact: {
      title: "Contact Me",
      subtitle: "A question? A project? Let's talk!",

      info: "Information",
      availability: "Availability",
      availabilityText:
        "Currently available for freelance work and collaborations. Reply within 24h guaranteed.",

      name: "Full Name",
      email: "Email",
      message: "Message",
      send: "Send",

      placeholderName: "Your name",
      placeholderEmail: "your@email.com",
      placeholderMessage: "Your message...",

      success: "Message sent successfully!",
      error: "Error sending message. Please try again.",
    },
    footer: {
      description:
        "Full Stack Developer passionate about building modern web and mobile applications.",

      navigation: "Navigation",
      follow: "Follow me",

      rights: "All rights reserved.",
      made: "Made with ❤️ for code",

      links: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact",
      },
    },
  },
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("fr");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"));
  };

  const t = (path) => {
    return (
      path
        .split(".")
        .reduce((obj, key) => obj?.[key], translations[language]) || path
    );
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
