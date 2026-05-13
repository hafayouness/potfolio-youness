import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import AnimatedSection from "../UI/AnimatedSection";
import { useLanguage } from "../../contexts/LanguageContext";
import imageCAN from "../../assets/canmaroc.png";
import imageTaxi from "../../assets/taxiapp.png";
import imagePhysic from "../../assets/physiclearn.png";

const Projects = () => {
  const { t, language } = useLanguage();

  const githubBase = "https://github.com/hafayouness";

  const projects = useMemo(
    () => [
      {
        title:
          language === "fr"
            ? "API-CanMaroc – Backend (Express)"
            : "API-CanMaroc – Backend (Express)",
        period: "24/11/25",
        image: imageCAN,
        missions:
          language === "fr"
            ? [
                "API REST robuste avec Express.js en architecture MVC",
                "Authentification JWT sécurisée",
                "Gestion utilisateurs (inscription, login, rôles, sécurité)",
                "CRUD testé avec Postman",
              ]
            : [
                "Robust REST API using Express.js (MVC architecture)",
                "Secure JWT authentication",
                "User management (auth, roles, validation)",
                "CRUD tested with Postman",
              ],
        result:
          language === "fr"
            ? "API stable avec gestion complète des utilisateurs et rôles"
            : "Stable API with full user and role management",
        github: githubBase,
      },
      {
        title:
          language === "fr"
            ? "Taxi-App – Frontend (React Native)"
            : "Taxi App – Frontend (React Native)",
        period: "09/11/25",
        image: imageTaxi,
        missions:
          language === "fr"
            ? [
                "Interface mobile avec 4 écrans",
                "Intégration géolocalisation",
                "Calcul automatique du trajet",
                "Simulation avec animations",
              ]
            : [
                "Mobile UI with 4 screens",
                "Geolocation integration",
                "Automatic route calculation",
                "Ride simulation with animations",
              ],
        result:
          language === "fr"
            ? "Application fluide avec calcul automatique et animations"
            : "Smooth app with automatic calculations and animations",
        github: githubBase,
      },
      {
        title:
          language === "fr"
            ? "PhysicLearn – Application éducative"
            : "PhysicLearn – Educational App",
        period: "12/12/25",
        image: imagePhysic,
        missions:
          language === "fr"
            ? [
                "App pour élèves Bac",
                "Backend Express + React Native",
                "Quiz interactifs et contenu pédagogique",
              ]
            : [
                "App for high school students",
                "Express backend + React Native",
                "Interactive quizzes and lessons",
              ],
        result:
          language === "fr"
            ? "Application intuitive pour apprendre facilement"
            : "Intuitive learning application",
        github: githubBase,
      },
    ],
    [language],
  );

  return (
    <section id="projects" className="py-20 bg-light-gray">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">{t("projects.title")}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="section-subtitle">{t("projects.subtitle")}</p>
        </AnimatedSection>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={index}>
              <motion.div
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
                whileHover={{ y: -5 }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark-text mb-1">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-400 mb-3">{project.period}</p>

                  <ul className="text-sm text-gray-text mb-4 list-disc pl-5 space-y-1">
                    {project.missions.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>

                  <p className="text-sm font-medium text-primary mb-4">
                    {project.result}
                  </p>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-text hover:text-primary text-sm transition-colors"
                  >
                    <FiGithub size={16} />
                    <span>{t("projects.github")}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* ── Bouton voir tous les projets GitHub ── */}
        <AnimatedSection className="text-center mt-12">
          <motion.a
            href="https://github.com/hafayouness?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-dark-text text-dark-text font-semibold text-base hover:bg-dark-text hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* icône GitHub qui tourne lentement */}
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <FiGithub size={20} />
            </motion.span>

            {language === "fr"
              ? "Voir tous mes projets sur GitHub"
              : "View all my projects on GitHub"}

            {/* flèche qui rebondit */}
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block"
            >
              →
            </motion.span>
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
