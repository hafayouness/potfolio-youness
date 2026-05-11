import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPostgresql,
  DiGit,
  DiDocker,
} from "react-icons/di";
import {
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiNextdotjs,
} from "react-icons/si";

import AnimatedSection from "../UI/AnimatedSection";
import { useLanguage } from "../../contexts/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = useMemo(
    () => [
      {
        title: t("skills.frontend"),
        skills: [
          { name: "React.js", icon: DiReact, level: 90 },

          { name: "TypeScript", icon: SiTypescript, level: 50 },
          { name: "Tailwind CSS", icon: SiTailwindcss, level: 88 },
        ],
      },
      {
        title: t("skills.backend"),
        skills: [
          { name: "Node.js", icon: DiNodejs, level: 88 },
          { name: "Express.js", icon: SiExpress, level: 85 },
          { name: "MongoDB", icon: DiMongodb, level: 80 },
          { name: "PostgreSQL", icon: DiPostgresql, level: 75 },
        ],
      },
      {
        title: t("skills.mobile"),
        skills: [{ name: "React Native", icon: DiReact, level: 85 }],
      },
      {
        title: t("skills.tools"),
        skills: [
          { name: "Git & GitHub", icon: DiGit, level: 90 },
          { name: "Docker", icon: DiDocker, level: 75 },
        ],
      },
    ],
    [t],
  );

  return (
    <section id="skills" className="py-20">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">{t("skills.title")}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="section-subtitle">{t("skills.subtitle")}</p>
        </AnimatedSection>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <AnimatedSection key={idx}>
              <div className="card hover:shadow-xl transition">
                <h3 className="text-xl font-bold text-dark-text mb-6">
                  {category.title}
                </h3>

                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <skill.icon className="text-2xl text-primary" />
                          <span className="text-dark-text font-medium">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm text-gray-text">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-2 bg-light-gray rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{
                            duration: 1,
                            delay: index * 0.1,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
