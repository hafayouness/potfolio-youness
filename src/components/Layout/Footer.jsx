import React from "react";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiHeart,
} from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const links = [
    { key: "home", href: "#home" },
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
    { key: "projects", href: "#projects" },
    { key: "experience", href: "#experience" },
    { key: "contact", href: "#contact" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 py-12">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* ABOUT */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-3">
              Youness Hafa
            </h3>

            <p className="text-gray-text text-sm">{t("footer.description")}</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-dark-text mb-3">
              {t("footer.navigation")}
            </h4>

            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-gray-text hover:text-primary text-sm transition"
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-dark-text mb-3">
              {t("footer.follow")}
            </h4>

            <div className="flex space-x-3">
              <a href="https://github.com" target="_blank" className="icon-btn">
                <FiGithub size={18} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                className="icon-btn"
              >
                <FiLinkedin size={18} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                className="icon-btn"
              >
                <FiTwitter size={18} />
              </a>

              <a href="mailto:contact@example.com" className="icon-btn">
                <FiMail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t text-center">
          <p className="text-gray-text text-sm">
            © {currentYear} Youness.dev · {t("footer.rights")} |{" "}
            {t("footer.made")}{" "}
            <FiHeart className="inline text-red-500" size={14} />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
