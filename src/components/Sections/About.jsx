import React from "react";
import { motion, useInView } from "framer-motion";
import { FiAward, FiUsers, FiCode, FiSmile } from "react-icons/fi";
import AnimatedSection from "../UI/AnimatedSection";
import { useLanguage } from "../../contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const stats = [
    { icon: FiCode, value: "50+", label: "Projets réalisés" },
    { icon: FiUsers, value: "30+", label: "Clients satisfaits" },
    { icon: FiAward, value: "5+", label: "Années d'expérience" },
    { icon: FiSmile, value: "100%", label: "Dévouement" },
  ];

  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section id="about" className="py-20 bg-light-gray">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <h2 className="section-title">{t("about.title")}</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <div className="space-y-6">
                <p className="text-gray-text leading-relaxed">
                  {t("about.description1")}
                </p>
                <p className="text-gray-text leading-relaxed">
                  {t("about.description2")}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="text-center p-4 bg-white rounded-xl"
                    >
                      <stat.icon className="text-3xl text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold text-dark-text">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-text">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-2xl font-bold text-dark-text mb-4">
                  {t("about.likes.title")}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-dark-text">
                        {t("about.likes.cleanCode")}
                      </h4>
                      <p className="text-gray-text text-sm">
                        {t("about.likes.cleanCodeDesc")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-dark-text">
                        {t("about.likes.ux")}
                      </h4>
                      <p className="text-gray-text text-sm">
                        {t("about.likes.uxDesc")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-dark-text">
                        {t("about.likes.innovation")}
                      </h4>
                      <p className="text-gray-text text-sm">
                        {t("about.likes.innovationDesc")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
