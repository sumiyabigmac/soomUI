import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { EnvironmentOutlined, CalendarOutlined, HomeOutlined } from "@ant-design/icons";
import { PROJECTS } from "../../data";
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
      { threshold: 0.1 }
    );
    const elements = node.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);
  return ref;
};

const FILTERS = ["all", "residential", "commercial", "villa"];

const Index = (props) => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState("all");
  const revealRef = useReveal();

  const filtered = activeFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-500/10 text-green-600";
      case "inProgress": return "bg-primary/10 text-primary";
      default: return "bg-blue-500/10 text-blue-600";
    }
  };

  return (
    <div ref={revealRef} className="w-full">
      {/* Page Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Projects"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark/60" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <span className="text-subtitle !text-primary mb-4 block">{t("projects.subtitle")}</span>
          <h1 className="heading-display text-white">{t("projects.title")}</h1>
          <p className="text-white/60 mt-4 max-w-xl text-sm leading-relaxed">
            {t("projects.description")}
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          {/* Filter Tabs */}
          <div className="flex justify-center gap-2 mb-14 reveal flex-wrap">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`border cursor-pointer px-6 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-dark text-white border-dark"
                    : "bg-transparent text-text-light border-gray-300 hover:border-dark hover:text-dark"
                }`}
              >
                {t(`projects.${filter}`)}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <div
                key={project.id}
                className="project-card bg-white reveal group cursor-pointer"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Image */}
                <div className="img-zoom aspect-[4/3] relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-all duration-500" />
                  <span className={`absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-widest font-medium ${getStatusColor(project.status)}`}>
                    {t(`projects.${project.status}`)}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl text-dark font-medium mb-2">
                    {project.title}
                  </h3>
                  <p className="text-text-light text-xs leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-2 text-xs text-text-light mb-4">
                    <div className="flex items-center gap-2">
                      <EnvironmentOutlined className="text-primary" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <HomeOutlined className="text-primary" />
                      <span>{project.units} {t("projects.units")} &middot; {project.area}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarOutlined className="text-primary" />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-dark font-medium text-sm">{project.price}</span>
                    <span className="text-primary text-[11px] uppercase tracking-widest font-medium group-hover:tracking-[0.25em] transition-all duration-300">
                      {t("projects.details")} →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
