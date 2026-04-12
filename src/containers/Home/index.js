import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRightOutlined } from "@ant-design/icons";
import { PROJECTS } from "../../data";
import { Footer } from "../../components";

// Intersection observer hook for scroll animations
const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    const elements = node.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);
  return ref;
};

// Hero Section
const HeroSection = ({ t, navigate }) => (
  <section className="relative h-screen w-full overflow-hidden">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
        alt="Luxury property"
        className="w-full h-full object-cover"
      />
      <div className="hero-overlay absolute inset-0" />
    </div>

    <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
      <div className="animate-fade-in" style={{ animationDelay: "0.3s", opacity: 0 }}>
        <span className="text-subtitle !text-primary/90 mb-6 block">
          {t("hero.subtitle")}
        </span>
      </div>

      <h1 className="animate-fade-up" style={{ animationDelay: "0.5s", opacity: 0 }}>
        <span className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-white leading-tight block">
          {t("hero.title1")}
        </span>
        <span className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-white leading-tight block mt-2">
          {t("hero.title2")}
        </span>
      </h1>

      <p className="max-w-xl text-white/70 text-sm md:text-base leading-relaxed mt-8 animate-fade-up" style={{ animationDelay: "0.8s", opacity: 0 }}>
        {t("hero.description")}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-up" style={{ animationDelay: "1.1s", opacity: 0 }}>
        <button onClick={() => navigate("/project")} className="btn-primary">
          {t("hero.cta")}
        </button>
        <button onClick={() => navigate("/about")} className="btn-outline-white">
          {t("hero.cta2")}
        </button>
      </div>
    </div>

    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: "1.5s", opacity: 0 }}>
      <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-white/50" />
    </div>
  </section>
);

// Featured Projects Section
const FeaturedSection = ({ t, navigate }) => {
  const featured = PROJECTS.slice(0, 3);
  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-subtitle block mb-4">{t("featured.subtitle")}</span>
          <h2 className="heading-section text-dark">{t("featured.title")}</h2>
          <p className="text-text-light mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            {t("featured.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((project, i) => (
            <div
              key={project.id}
              className="project-card bg-white reveal cursor-pointer group"
              style={{ transitionDelay: `${i * 0.15}s` }}
              onClick={() => navigate("/project")}
            >
              <div className="img-zoom aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-display text-xl text-dark font-medium">{project.title}</h3>
                    <p className="text-text-light text-xs mt-1 tracking-wide">{project.location}</p>
                  </div>
                  <span className="text-primary text-xs font-medium tracking-wide uppercase">
                    {project.status === "completed" ? t("projects.completed") :
                     project.status === "inProgress" ? t("projects.inProgress") : t("projects.upcoming")}
                  </span>
                </div>
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                  <span className="text-dark text-sm font-medium">{project.price}</span>
                  <span className="text-text-light text-xs">{project.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14 reveal">
          <button onClick={() => navigate("/project")} className="btn-outline group">
            {t("featured.viewAll")}
            <ArrowRightOutlined className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

// About Preview Section
const AboutSection = ({ t, navigate }) => (
  <section className="section-padding bg-dark">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="reveal">
          <div className="relative">
            <div className="img-zoom">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Luxury interior"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 -z-10 hidden lg:block" />
          </div>
        </div>

        {/* Content */}
        <div className="reveal">
          <span className="text-subtitle block mb-4">{t("about.subtitle")}</span>
          <h2 className="heading-section text-white mb-6">{t("about.title")}</h2>
          <div className="gold-line mb-8" />
          <p className="text-white/60 leading-relaxed mb-4 text-sm">
            {t("about.p1")}
          </p>
          <p className="text-white/60 leading-relaxed mb-10 text-sm">
            {t("about.p2")}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[
              { num: t("about.stat1.number"), label: t("about.stat1.label") },
              { num: t("about.stat2.number"), label: t("about.stat2.label") },
              { num: t("about.stat3.number"), label: t("about.stat3.label") },
            ].map((stat, i) => (
              <div key={i} className="text-center lg:text-left">
                <div className="font-display text-3xl md:text-4xl text-primary font-medium">{stat.num}</div>
                <div className="text-white/40 text-xs uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          <button onClick={() => navigate("/about")} className="btn-outline-white">
            {t("about.cta")}
            <ArrowRightOutlined className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

// Services Section
const ServicesSection = ({ t }) => {
  const services = [
    { key: "s1", icon: "🏢" },
    { key: "s2", icon: "📐" },
    { key: "s3", icon: "📊" },
    { key: "s4", icon: "🔑" },
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="text-subtitle block mb-4">{t("services.subtitle")}</span>
          <h2 className="heading-section text-dark">{t("services.title")}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <div
              key={service.key}
              className="reveal text-center p-8 group hover:bg-white transition-all duration-500 cursor-default"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="font-display text-lg text-dark font-medium mb-3">
                {t(`services.${service.key}.title`)}
              </h3>
              <p className="text-text-light text-sm leading-relaxed">
                {t(`services.${service.key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CtaSection = ({ t, navigate }) => (
  <section className="relative py-28 overflow-hidden">
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&q=80"
        alt="Property"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-dark/70" />
    </div>

    <div className="relative z-10 max-w-3xl mx-auto text-center px-4 reveal">
      <h2 className="font-display text-3xl md:text-4xl text-white font-medium mb-6">
        {t("cta.title")}
      </h2>
      <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto">
        {t("cta.description")}
      </p>
      <button onClick={() => navigate("/contact")} className="btn-primary">
        {t("cta.button")}
      </button>
    </div>
  </section>
);

// Main Home Page
const Index = (props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const revealRef = useReveal();

  return (
    <div ref={revealRef} className="w-full">
      <HeroSection t={t} navigate={navigate} />
      <FeaturedSection t={t} navigate={navigate} />
      <AboutSection t={t} navigate={navigate} />
      <ServicesSection t={t} />
      <CtaSection t={t} navigate={navigate} />
      <Footer />
    </div>
  );
};

export default Index;
