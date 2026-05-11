import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import emailjs from "emailjs-com";
import AnimatedSection from "../UI/AnimatedSection";
import { useLanguage } from "../../contexts/LanguageContext";

const Contact = () => {
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: FiMail,
      text: "ahfa.youness@gmail.com",
      link: "mailto:ahfa.youness@gmail.com",
    },
    {
      icon: FiPhone,
      text: "+212 6 08 74 96 99",
      link: "tel:+212608749699",
    },
    {
      icon: FiMapPin,
      text: language === "fr" ? "Agadir, Maroc" : "Agadir, Morocco",
      link: "#",
    },
  ];
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      console.log("✅ Succès:", result); // ← voir la réponse
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    } catch (error) {
      console.error("❌ Erreur complète:", error); // ← erreur complète
      console.error("Status:", error.status); // ← code HTTP
      console.error("Message:", error.text); // ← message EmailJS
      setStatus("error");
      setTimeout(() => setStatus(""), 3000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-light-gray">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">{t("contact.title")}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="section-subtitle">{t("contact.subtitle")}</p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatedSection>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">{t("contact.info")}</h3>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center space-x-4 p-4 bg-white rounded-xl hover:shadow-md"
                  >
                    <div className="w-10 h-10 bg-light-gray rounded-full flex items-center justify-center text-primary">
                      <info.icon size={20} />
                    </div>
                    <span>{info.text}</span>
                  </a>
                ))}
              </div>

              <div className="bg-white p-6 rounded-xl">
                <h4 className="font-bold mb-2">{t("contact.availability")}</h4>
                <p className="text-gray-text">
                  {t("contact.availabilityText")}
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-2">{t("contact.name")}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t("contact.placeholderName")}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2">{t("contact.email")}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("contact.placeholderEmail")}
                  required
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2">{t("contact.message")}</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("contact.placeholderMessage")}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend />
                    <span>{t("contact.send")}</span>
                  </>
                )}
              </button>

              {status === "success" && (
                <div className="text-green-600 text-center text-sm">
                  {t("contact.success")}
                </div>
              )}

              {status === "error" && (
                <div className="text-red-600 text-center text-sm">
                  {t("contact.error")}
                </div>
              )}
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
