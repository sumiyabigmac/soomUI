import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { EnvironmentOutlined, MailOutlined, PhoneOutlined, ClockCircleOutlined, SendOutlined } from "@ant-design/icons";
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
  const revealRef = useReveal();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Future: integrate with backend API
    if (props.messageApi) {
      props.messageApi.success("Message sent successfully!");
    }
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    { icon: <EnvironmentOutlined />, text: t("contactPage.info.address") },
    { icon: <MailOutlined />, text: t("contactPage.info.email") },
    { icon: <PhoneOutlined />, text: t("contactPage.info.phone") },
    { icon: <ClockCircleOutlined />, text: t("contactPage.info.hours") },
  ];

  return (
    <div ref={revealRef} className="w-full">
      {/* Page Hero */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1920&q=80"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark/60" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
          <span className="text-subtitle !text-primary mb-4 block">{t("contactPage.subtitle")}</span>
          <h1 className="heading-display text-white">{t("contactPage.title")}</h1>
          <p className="text-white/60 mt-4 max-w-xl text-sm leading-relaxed">
            {t("contactPage.description")}
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3 reveal">
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.15em] text-text-light mb-2">
                      {t("contactPage.form.name")}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 bg-transparent px-4 py-3 text-sm text-dark
                                 focus:border-primary focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.15em] text-text-light mb-2">
                      {t("contactPage.form.email")}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 bg-transparent px-4 py-3 text-sm text-dark
                                 focus:border-primary focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.15em] text-text-light mb-2">
                      {t("contactPage.form.phone")}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full border border-gray-200 bg-transparent px-4 py-3 text-sm text-dark
                                 focus:border-primary focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.15em] text-text-light mb-2">
                      {t("contactPage.form.subject")}
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-200 bg-transparent px-4 py-3 text-sm text-dark
                                 focus:border-primary focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-[11px] uppercase tracking-[0.15em] text-text-light mb-2">
                    {t("contactPage.form.message")}
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full border border-gray-200 bg-transparent px-4 py-3 text-sm text-dark resize-none
                               focus:border-primary focus:outline-none transition-colors duration-300"
                  />
                </div>

                <button type="submit" className="btn-primary flex items-center gap-2">
                  <SendOutlined />
                  {t("contactPage.form.send")}
                </button>
              </form>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 reveal">
              <div className="mb-10">
                <h3 className="font-display text-xl text-dark font-medium mb-6">
                  {t("contactPage.info.title")}
                </h3>
                <div className="gold-line mb-8" />

                <div className="flex flex-col gap-6">
                  {contactInfo.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary flex-shrink-0 text-sm">
                        {item.icon}
                      </div>
                      <span className="text-text-light text-sm leading-relaxed pt-2">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Office Visit */}
              <div className="bg-dark p-8">
                <h3 className="font-display text-lg text-white font-medium mb-3">
                  {t("contactPage.office.title")}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {t("contactPage.office.desc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
