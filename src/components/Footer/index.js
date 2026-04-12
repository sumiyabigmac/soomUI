import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  InstagramOutlined,
  FacebookOutlined,
  LinkedinOutlined,
} from "@ant-design/icons";

const Index = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t("menu.home"), path: "/" },
    { label: t("menu.projects"), path: "/project" },
    { label: t("menu.about"), path: "/about" },
    { label: t("menu.contact"), path: "/contact" },
  ];

  const services = [
    t("footer.residential"),
    t("footer.architecture"),
    t("footer.investment"),
    t("footer.management"),
  ];

  return (
    <footer className="bg-dark">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-display text-2xl tracking-wider text-white">
                SOOM<span className="text-primary">.</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              {t("footer.description")}
            </p>
            <div className="flex gap-3">
              {[InstagramOutlined, FacebookOutlined, LinkedinOutlined].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 flex items-center justify-center border border-white/15 text-white/40
                             bg-transparent cursor-pointer hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <Icon style={{ fontSize: 14 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium mb-6">
              {t("footer.quickLinks")}
            </h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className="bg-transparent border-none cursor-pointer text-left text-white/40 text-sm
                             hover:text-primary hover:pl-1 transition-all duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium mb-6">
              {t("footer.services")}
            </h4>
            <div className="flex flex-col gap-3">
              {services.map((service, i) => (
                <span key={i} className="text-white/40 text-sm">{service}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium mb-6">
              {t("footer.contact")}
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <EnvironmentOutlined className="text-primary text-xs mt-1" />
                <span className="text-white/40 text-sm">{t("contactPage.info.address")}</span>
              </div>
              <div className="flex items-start gap-3">
                <MailOutlined className="text-primary text-xs mt-1" />
                <span className="text-white/40 text-sm">{t("contactPage.info.email")}</span>
              </div>
              <div className="flex items-start gap-3">
                <PhoneOutlined className="text-primary text-xs mt-1" />
                <span className="text-white/40 text-sm">{t("contactPage.info.phone")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; {year} SOOM Property. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            <span className="text-white/30 text-xs cursor-pointer hover:text-white/50 transition-colors">
              {t("footer.privacy")}
            </span>
            <span className="text-white/30 text-xs cursor-pointer hover:text-white/50 transition-colors">
              {t("footer.terms")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Index;
