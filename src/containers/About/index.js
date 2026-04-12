import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRightOutlined } from "@ant-design/icons";
import { TEAM } from "../../data";
import { Footer } from "../../components";

const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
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

const Index = (props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const revealRef = useReveal();

  const values = [
    { key: "v1", icon: "✦" },
    { key: "v2", icon: "◈" },
    { key: "v3", icon: "◇" },
    { key: "v4", icon: "❋" },
  ];

  return (
    <div ref={revealRef} className="w-full">
      {/* Page Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt="About SOOM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark/60" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <span className="text-subtitle !text-primary mb-4 block">{t("aboutPage.subtitle")}</span>
          <h1 className="heading-display text-white">{t("aboutPage.title")}</h1>
          <p className="text-white/60 mt-4 max-w-xl text-sm leading-relaxed">
            {t("aboutPage.intro")}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <span className="text-subtitle block mb-4">{t("aboutPage.mission.subtitle")}</span>
              <h2 className="heading-section text-dark mb-6">{t("aboutPage.mission.title")}</h2>
              <div className="gold-line mb-8" />
              <p className="text-text-light leading-relaxed mb-4 text-sm">
                {t("aboutPage.mission.p1")}
              </p>
              <p className="text-text-light leading-relaxed mb-8 text-sm">
                {t("aboutPage.mission.p2")}
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { num: t("about.stat1.number"), label: t("about.stat1.label") },
                  { num: t("about.stat2.number"), label: t("about.stat2.label") },
                  { num: t("about.stat3.number"), label: t("about.stat3.label") },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="font-display text-3xl text-primary font-medium">{stat.num}</div>
                    <div className="text-text-light text-xs uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal">
              <div className="relative">
                <div className="img-zoom">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                    alt="Architecture"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-full h-full border border-primary/30 -z-10 hidden lg:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-subtitle block mb-4">{t("aboutPage.values.subtitle")}</span>
            <h2 className="heading-section text-white">{t("aboutPage.values.title")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <div
                key={value.key}
                className="reveal text-center p-8 border border-white/10 hover:border-primary/40 transition-all duration-500"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="text-primary text-2xl mb-5">{value.icon}</div>
                <h3 className="font-display text-lg text-white font-medium mb-3">
                  {t(`aboutPage.${value.key}.title`)}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {t(`aboutPage.${value.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 reveal">
            <span className="text-subtitle block mb-4">{t("aboutPage.team.subtitle")}</span>
            <h2 className="heading-section text-dark">{t("aboutPage.team.title")}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {TEAM.map((member, i) => (
              <div
                key={member.id}
                className="reveal text-center group"
                style={{ transitionDelay: `${i * 0.15}s` }}
              >
                <div className="img-zoom mb-6 mx-auto w-48 h-48 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-lg text-dark font-medium">{member.name}</h3>
                <p className="text-primary text-xs uppercase tracking-widest mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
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
          <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xl mx-auto">
            {t("cta.description")}
          </p>
          <button onClick={() => navigate("/contact")} className="btn-primary">
            {t("cta.button")}
            <ArrowRightOutlined className="ml-2" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
