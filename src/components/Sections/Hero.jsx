import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiArrowDown,
  FiDownload,
} from "react-icons/fi";
import { useLanguage } from "../../contexts/LanguageContext";

const Particle = ({ x, y, size, delay, color }) => (
  <motion.div
    className="pointer-events-none absolute rounded-full opacity-0"
    style={{
      left: `${x}%`,
      top: `${y}%`,
      width: size,
      height: size,
      background: color,
    }}
    animate={{ opacity: [0, 0.6, 0], y: [0, -40, -80], scale: [0, 1, 0] }}
    transition={{
      duration: 3 + Math.random() * 2,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

const TypingText = ({ text, className }) => {
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    let timeout;
    if (phase === "typing") {
      if (displayed.length < text.length) {
        timeout = setTimeout(
          () => setDisplayed(text.slice(0, displayed.length + 1)),
          80,
        );
      } else {
        timeout = setTimeout(() => setPhase("waiting"), 2000);
      }
    } else if (phase === "waiting") {
      setPhase("erasing");
    } else if (phase === "erasing") {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setPhase("typing");
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, text]);

  return (
    <span className={className}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="inline-block w-0.5 h-7 ml-1 bg-primary align-middle"
      />
    </span>
  );
};

const MagneticButton = ({ children, className, onClick, href, download }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 12 });
  const sy = useSpring(y, { stiffness: 150, damping: 12 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.35);
    y.set((e.clientY - cy) * 0.35);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Tag
        href={href}
        download={download}
        onClick={onClick}
        className={className}
      >
        {children}
      </Tag>
    </motion.div>
  );
};

const GlitchName = ({ text }) => (
  <span className="relative inline-block glitch-wrap">
    <span className="glitch-main">{text}</span>
    <span className="glitch-copy glitch-a" aria-hidden="true">
      {text}
    </span>
    <span className="glitch-copy glitch-b" aria-hidden="true">
      {text}
    </span>
    <style>{`
      .glitch-wrap { display: inline-block; }
      .glitch-main, .glitch-copy { display: inline-block; }
      .glitch-copy { position: absolute; top: 0; left: 0; pointer-events: none; }
      .glitch-a {
        clip-path: polygon(0 0, 100% 0, 100% 40%, 0 40%);
        animation: glitch-a 4s infinite steps(1);
        color: #3b82f6;
        opacity: 0;
      }
      .glitch-b {
        clip-path: polygon(0 60%, 100% 60%, 100% 100%, 0 100%);
        animation: glitch-b 4s infinite steps(1);
        color: #f43f5e;
        opacity: 0;
      }
      @keyframes glitch-a {
        0%,90%,100% { opacity: 0; transform: translate(0); }
        92% { opacity: 1; transform: translate(-3px, 1px); }
        94% { opacity: 1; transform: translate(3px, -1px); }
        96% { opacity: 0; }
      }
      @keyframes glitch-b {
        0%,90%,100% { opacity: 0; transform: translate(0); }
        93% { opacity: 1; transform: translate(3px, 2px); }
        95% { opacity: 1; transform: translate(-3px, -2px); }
        97% { opacity: 0; }
      }
    `}</style>
  </span>
);

const OrbitRing = ({ radius, duration, icons, clockwise = true }) => (
  <motion.div
    className="absolute rounded-full border border-dashed border-primary/20"
    style={{
      width: radius * 2,
      height: radius * 2,
      top: "50%",
      left: "50%",
      marginTop: -radius,
      marginLeft: -radius,
    }}
    animate={{ rotate: clockwise ? 360 : -360 }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  >
    {icons.map((Icon, i) => {
      const angle = (i / icons.length) * 2 * Math.PI;
      const px = radius + radius * Math.cos(angle) - 16;
      const py = radius + radius * Math.sin(angle) - 16;
      return (
        <motion.div
          key={i}
          className="absolute w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-primary border border-primary/10"
          style={{ left: px, top: py }}
          animate={{ rotate: clockwise ? -360 : 360 }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
        >
          <Icon size={14} />
        </motion.div>
      );
    })}
  </motion.div>
);

const CV_FILE = "/cv.pdf";

const Hero = () => {
  const { t } = useLanguage();

  const particles = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 4 + Math.random() * 6,
    delay: (i / 18) * 4,
    color: i % 2 === 0 ? "var(--color-primary)" : "var(--color-accent)",
  }));

  const socialLinks = [
    { icon: FiGithub, href: "https://github.com/hafayouness", label: "GitHub" },
    {
      icon: FiLinkedin,
      href: "https://www.linkedin.com/in/youness-hafa-551881396/",
      label: "LinkedIn",
    },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FiMail, href: "mailto:contact@example.com", label: "Email" },
  ];

  const roles = ["Full-Stack Developer"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}

        <motion.div
          className="absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: "10%", left: "5%" }}
        />
        <motion.div
          className="absolute w-80 h-80 rounded-full bg-accent/5 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: "10%", right: "5%" }}
        />

        <div className="container-custom text-center relative z-10">
          <motion.div
            className="relative inline-block mb-8"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
          >
            <div className="relative w-36 h-36 mx-auto">
              <OrbitRing
                radius={70}
                duration={14}
                icons={[FiGithub, FiLinkedin]}
                clockwise={true}
              />

              <OrbitRing
                radius={50}
                duration={8}
                icons={[FiMail]}
                clockwise={false}
              />

              <motion.div
                className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-primary to-accent p-1 mx-auto mt-4"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <span className="text-5xl">👨‍💻</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-dark-text mb-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlitchName text={t("hero.title")} />
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-3xl text-primary font-semibold mb-6 h-10 flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <TypingText text={roles[roleIndex]} className="font-mono" />
          </motion.h2>

          <motion.p
            className="text-lg text-gray-text max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            className="flex justify-center space-x-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-11 h-11 rounded-full bg-light-gray flex items-center justify-center text-gray-text hover:bg-primary hover:text-white transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + index * 0.08 }}
                whileHover={{ scale: 1.15, y: -4, rotate: 8 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <MagneticButton
              className="btn-primary inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold relative overflow-hidden group"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.4 }}
              />
              <FiMail size={16} />
              {t("hero.cta")}
            </MagneticButton>

            <MagneticButton
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
              href={CV_FILE}
              download="Youness_Hafa_CV.pdf"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <FiDownload size={16} />
              </motion.div>
              Télécharger CV
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
