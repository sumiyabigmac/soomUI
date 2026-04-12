import { ConfigProvider, message, Modal } from "antd";
import { showInsetEffect } from "../../utils";
import { Routes, Route, Navigate } from "react-router-dom";
import { useWindowSize } from "../../utils/useWindowSize";
import { Header } from "../../components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useContext, useRef } from "react";
import { GlobalContext } from "../../context";
import { MENUS } from "../../data/index.js";
import { useTranslation } from 'react-i18next';
import "../../utils/i18n";
import enUS from 'antd/locale/en_US';
import esES from 'antd/locale/es_ES';

const PrivateRoute = ({ requireAuth, context, Page, messageApi, modalApi, isMobile }) => {
  if (requireAuth && !context.islogin && !context._auth) {
    return <Navigate to={"/"} />;
  }
  return <Page {...context} messageApi={messageApi} modalApi={modalApi} isMobile={isMobile}/>;
};

const Index = () => {
  const context = useContext(GlobalContext);
  const [messageApi, contextHolder] = message.useMessage();
  const [modalApi, modalHolder] = Modal.useModal();
  const [width] = useWindowSize();
  const isMobile = width < 1024;

  const scrollRef = useRef(null);
  const { i18n } = useTranslation();
  const currentLocale = i18n.language === "en" ? enUS : esES;

  return (
    <ConfigProvider
      locale={currentLocale}
      wave={{ showEffect: showInsetEffect }}
      theme={{
        token: {
          colorPrimary: "#c8a55b",
          buttonColor: "#c8a55b",
          fontFamily: 'Graphik Webfont, -apple-system, Helvetica Neue, Arial, sans-serif',
        },
      }}
    >
      {contextHolder}
      {modalHolder}

      <div className="w-full h-full flex flex-col">
        <Header
          {...context}
          messageApi={messageApi}
          modalApi={modalApi}
          isMobile={isMobile}
          scrollTargetRef={scrollRef}
        />

        <div ref={scrollRef} className="h-full overflow-y-auto">
          <Routes>
            {MENUS.map((item) => {
              const { component, path, requireAuth } = item;
              return (
                <Route
                  path={path}
                  element={
                    <PrivateRoute
                      requireAuth={requireAuth}
                      context={context}
                      Page={component}
                      messageApi={messageApi}
                      modalApi={modalApi}
                      isMobile={isMobile}
                    />
                  }
                  key={item.id}
                />
              )
            })}
          </Routes>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default Index;
