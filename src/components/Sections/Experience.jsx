import React, { useMemo } from "react";
import { FiBriefcase, FiMapPin, FiBookOpen } from "react-icons/fi";
import AnimatedSection from "../UI/AnimatedSection";
import { useLanguage } from "../../contexts/LanguageContext";

const Experience = () => {
  const { t, language } = useLanguage();

  const experiences = useMemo(
    () => [
      {
        title:
          language === "fr"
            ? "Développeur Mobile React Native (Full Stack)"
            : "Mobile Developer React Native (Full Stack)",
        company: "Simplon Maghreb",
        location: language === "fr" ? "Maroc" : "Morocco",
        period: "Sept 2025 - Jan 2026",
        description:
          language === "fr"
            ? [
                "Formation avancée en React Native",
                "Création d’applications mobiles performantes",
                "Interfaces modernes et responsives",
                "Intégration d’API REST",
                "Gestion d’état (Context / Zustand)",
                "Authentification et sécurité",
              ]
            : [
                "Advanced React Native training",
                "Building high-performance mobile apps",
                "Modern responsive UI",
                "REST API integration",
                "State management (Context / Zustand)",
                "Authentication and security",
              ],
      },
      {
        title:
          language === "fr"
            ? "Full Stack Junior (React & Laravel)"
            : "Junior Full Stack (React & Laravel)",
        company: "Green Solutions",
        location: "Agadir, Morocco",
        period: "Nov 2024 - Apr 2025",
        description:
          language === "fr"
            ? [
                "Création d’API sécurisées avec Laravel",
                "Interfaces dynamiques en React",
                "Gestion d’état avec Redux Toolkit",
                "Optimisation des performances",
              ]
            : [
                "Secure API development with Laravel",
                "Dynamic React interfaces",
                "State management with Redux Toolkit",
                "Performance optimization",
              ],
      },
      {
        title:
          language === "fr"
            ? "Formation Développement Web MERN"
            : "MERN Stack Training",
        company: "Orange Digital Center",
        location: language === "fr" ? "Maroc" : "Morocco",
        period: "Oct 2022 - Nov 2022",
        description:
          language === "fr"
            ? [
                "Formation Full Stack MERN",
                "MongoDB, Express, React, Node",
                "Applications web complètes",
                "Travail en équipe",
              ]
            : [
                "Full Stack MERN training",
                "MongoDB, Express, React, Node",
                "Full web applications",
                "Team collaboration",
              ],
      },
    ],
    [language],
  );

  const education = useMemo(
    () => [
      {
        degree: language === "fr" ? "Développeur Mobile" : "Mobile Developer",
        school: "Simplon Maghreb",
        location: "Agadir",
        period: "2025 - 2026",
      },
      {
        degree: language === "fr" ? "Développeur Web" : "Web Developer",
        school: "Orange Digital Center",
        location: "Agadir",
        period: "2022",
      },
      {
        degree: language === "fr" ? "DEUG en Physique" : "DEUG in Physics",
        school: "Ibn Zohr University",
        location: "Agadir",
        period: "2020 - 2021",
      },
    ],
    [language],
  );

  return (
    <section id="experience" className="py-20">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">{t("experience.title")}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <FiBriefcase className="mr-2 text-primary" />
              {t("experience.experience")}
            </h3>

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <AnimatedSection key={index}>
                  <div className="card">
                    <div className="flex justify-between mb-3">
                      <div>
                        <h4 className="font-bold">{exp.title}</h4>
                        <p className="text-primary">{exp.company}</p>
                      </div>
                      <span className="text-sm text-gray-text">
                        {exp.period}
                      </span>
                    </div>

                    <div className="text-sm text-gray-text mb-2 flex items-center">
                      <FiMapPin className="mr-1" size={14} />
                      {exp.location}
                    </div>

                    <ul className="space-y-1">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-sm flex">
                          <span className="text-primary mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <FiBookOpen className="mr-2 text-primary" />
              {t("experience.education")}
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <AnimatedSection key={index}>
                  <div className="card">
                    <div className="flex justify-between mb-2">
                      <h4 className="font-bold">{edu.degree}</h4>
                      <span className="text-sm text-gray-text">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-gray-text">{edu.school}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection>
              <h3 className="text-2xl font-bold mt-8 mb-4">
                {t("experience.certifications")}
              </h3>

              <div className="card space-y-3">
                <div className="flex justify-between">
                  <span>
                    {language === "fr"
                      ? "Formation Web Complète (Udemy)"
                      : "Complete Web Dev Course (Udemy)"}
                  </span>
                  <span className="text-primary">2022</span>
                </div>

                <div className="flex justify-between">
                  <span>JavaScript ES6+</span>
                  <span className="text-primary">2022</span>
                </div>

                <div className="flex justify-between">
                  <span>
                    {language === "fr"
                      ? "HTML & CSS Bases"
                      : "HTML & CSS Fundamentals"}
                  </span>
                  <span className="text-primary">2022</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
