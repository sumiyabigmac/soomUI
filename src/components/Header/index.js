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

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all py-2 duration-500 ${isScrolled
        ? "bg-[#f6f5f3] shadow-md"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleNavigation("/")}
          >
            <img
              src="https://buyoffplanproperty.com/wp-content/uploads/2024/11/Dubai-Offplan-logo.png"
              className="h-10 w-auto"
            />
          </div>

          {!props?.isMobile ? (
            <div className="flex items-center space-x-4">
              {MENUS.map((item) => {
                const active = isActive(item.path);
                return (
                  <div key={item.id} className="relative group">
                    <Button
                      type="text"
                      onClick={() => handleNavigation(item.path)}
                      className={`font-normal ${!isScrolled ? "!text-white" : "!text-gray-700"
                        }`}
                    >
                      {t(item.label)}
                    </Button>
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1px] transition-all duration-300 ${active
                        ? "bg-primary w-full"
                        : "bg-primary w-0 group-hover:w-full"
                        }`}
                    />
                  </div>
                );
              })}
              <Dropdown
                menu={{
                  items: languageMenuItems,
                  onClick: ({ key }) => changeLanguage(key),
                }}
                placement="bottomRight"
              >
                <Button type="text" className={isScrolled ? '' : 'text-white'} icon={<GlobalOutlined />}>
                  {currentLanguage}
                </Button>
              </Dropdown>
            </div>
          ) : (
            <Button
              type="text"
              onClick={toggleMobileMenu}
              icon={isMobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
              className={!isScrolled ? "!text-white" : "text-gray-700"}
            />
          )}
        </div>
      </div>

      <Drawer
        placement="right"
        onClose={() => setIsMobileMenuOpen(false)}
        open={props?.isMobile && isMobileMenuOpen}
        width={280}
        closable={false}
        styles={{
          header: { display: 'none' },
          body: { padding: '2rem 1.5rem' }
        }}
      >
        <div className="flex flex-col">
          <div className="mb-8">
            <img
              src="https://buyoffplanproperty.com/wp-content/uploads/2024/11/Dubai-Offplan-logo.png"
              alt="Logo"
              className="h-10 w-auto"
            />
          </div>

          <div className="flex flex-col space-y-1">
            {MENUS.filter((item) => item.atHeader).map((item) => (
              <Button
                type="text"
                onClick={() => handleNavigation(item.path)}
                className={`!text-left !justify-start !h-auto py-3 text-base ${isActive(item.path)
                  ? "!text-primary !font-medium"
                  : "!text-gray-800 hover:!text-primary"
                  }`}
                block
              >
                {t(item.label)}
              </Button>
            ))}

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-500 mb-3">Language</div>
              <div className="flex flex-col space-y-2">
                <Button
                  type={i18n.language === 'en' ? 'primary' : 'text'}
                  onClick={() => changeLanguage('en')}
                  block
                  className="!text-left !justify-start"
                >
                  English
                </Button>
                <Button
                  type={i18n.language === 'es' ? 'primary' : 'text'}
                  onClick={() => changeLanguage('es')}
                  block
                  className="!text-left !justify-start"
                >
                  Español
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default Index;