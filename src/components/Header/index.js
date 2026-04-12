import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button, Drawer, Dropdown } from "antd";
import { MenuOutlined, CloseOutlined, GlobalOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { MENUS, languageMenuItems } from "../../data";

const Index = (props) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { i18n, t } = useTranslation();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const el = props?.scrollTargetRef?.current;
    const target = el || window;

    const onScroll = () => {
      const scrollTop = el ? el.scrollTop : (window.scrollY || document.documentElement.scrollTop || 0);
      setIsScrolled(scrollTop > 50);
    };

    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [props?.scrollTargetRef]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const currentLang = i18n.resolvedLanguage || i18n.language;
  const currentLanguage = currentLang.startsWith("es") ? "ES" : "EN";
  const isActive = (path) => location.pathname === path;
  const toggleMobileMenu = () => setIsMobileMenuOpen((s) => !s);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const showLight = isHomePage && !isScrolled;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm py-1"
          : isHomePage
            ? "bg-transparent py-3"
            : "bg-dark py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavigation("/")}
          >
            <span className={`font-display text-2xl tracking-wider transition-colors duration-300 ${
              showLight ? "text-white" : isScrolled ? "text-dark" : "text-white"
            }`}>
              SOOM
            </span>
            <span className={`font-display text-2xl tracking-wider transition-colors duration-300 ${
              "text-primary"
            }`}>
              .
            </span>
          </div>

          {/* Desktop Navigation */}
          {!props?.isMobile ? (
            <div className="flex items-center space-x-1">
              {MENUS.filter(item => item.atHeader).map((item) => {
                const active = isActive(item.path);
                return (
                  <div key={item.id} className="relative group px-1">
                    <button
                      onClick={() => handleNavigation(item.path)}
                      className={`bg-transparent border-none cursor-pointer px-4 py-2 text-[13px] uppercase tracking-[0.15em] font-normal transition-all duration-300 ${
                        showLight
                          ? active ? "text-primary" : "text-white/90 hover:text-white"
                          : isScrolled
                            ? active ? "text-primary" : "text-text-light hover:text-dark"
                            : active ? "text-primary" : "text-white/90 hover:text-white"
                      }`}
                    >
                      {t(item.label)}
                    </button>
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1.5px] bg-primary transition-all duration-300 ${
                        active ? "w-6" : "w-0 group-hover:w-6"
                      }`}
                    />
                  </div>
                );
              })}

              <div className="w-[1px] h-5 bg-gray-300/30 mx-2" />

              <Dropdown
                menu={{
                  items: languageMenuItems,
                  onClick: ({ key }) => changeLanguage(key),
                }}
                placement="bottomRight"
              >
                <button className={`bg-transparent border-none cursor-pointer flex items-center gap-1.5 px-3 py-2 text-[12px] uppercase tracking-[0.15em] transition-all duration-300 ${
                  showLight ? "text-white/80 hover:text-white" : isScrolled ? "text-text-light hover:text-dark" : "text-white/80 hover:text-white"
                }`}>
                  <GlobalOutlined style={{ fontSize: 13 }} />
                  {currentLanguage}
                </button>
              </Dropdown>
            </div>
          ) : (
            <button
              onClick={toggleMobileMenu}
              className={`bg-transparent border-none cursor-pointer p-2 transition-colors duration-300 ${
                showLight ? "text-white" : isScrolled ? "text-dark" : "text-white"
              }`}
            >
              {isMobileMenuOpen ? <CloseOutlined style={{ fontSize: 20 }} /> : <MenuOutlined style={{ fontSize: 20 }} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        placement="right"
        onClose={() => setIsMobileMenuOpen(false)}
        open={props?.isMobile && isMobileMenuOpen}
        width={320}
        closable={false}
        styles={{
          header: { display: "none" },
          body: { padding: 0, backgroundColor: "#1a1a1a" },
        }}
      >
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <span className="font-display text-xl tracking-wider text-white">
              SOOM<span className="text-primary">.</span>
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="bg-transparent border-none cursor-pointer text-white/60 hover:text-white transition-colors"
            >
              <CloseOutlined style={{ fontSize: 18 }} />
            </button>
          </div>

          {/* Drawer Nav */}
          <div className="flex flex-col py-8 px-6 flex-1">
            {MENUS.filter((item) => item.atHeader).map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`bg-transparent border-none cursor-pointer text-left py-4 text-[15px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isActive(item.path)
                    ? "text-primary"
                    : "text-white/70 hover:text-white hover:pl-2"
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {t(item.label)}
              </button>
            ))}
          </div>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-white/10">
            <div className="text-[11px] uppercase tracking-[0.15em] text-white/40 mb-3">Language</div>
            <div className="flex gap-3">
              <button
                onClick={() => changeLanguage("en")}
                className={`bg-transparent border cursor-pointer px-4 py-2 text-[12px] uppercase tracking-widest transition-all duration-300 ${
                  currentLang === "en"
                    ? "border-primary text-primary"
                    : "border-white/20 text-white/50 hover:border-white/40 hover:text-white/80"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => changeLanguage("es")}
                className={`bg-transparent border cursor-pointer px-4 py-2 text-[12px] uppercase tracking-widest transition-all duration-300 ${
                  currentLang === "es"
                    ? "border-primary text-primary"
                    : "border-white/20 text-white/50 hover:border-white/40 hover:text-white/80"
                }`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default Index;
