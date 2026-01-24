import React, { createContext, useReducer } from "react";

/* import * as Ant from "antd"; */
import { useNavigate } from "react-router-dom";
import * as Context from "../";
import { fetchRequest } from "../fetch";
import { URLS } from "../../utils";
import { Modal } from "antd";
const initialState = {
  islogin: !!JSON.parse(localStorage.getItem("auth")),
  _auth: JSON.parse(localStorage.getItem("auth")),
  notification: false,
  lang: "mn",
  errorMsg: "",
};

const models = {};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = (props) => {
  const [state, dispatch] = useReducer(Context.appReducer, { ...initialState });

  const addmodel = ({ model }) => {
    models[model] = {
      request: `request_${model}`,
      response: `response_${model}`,
      error: `error_${model}`,
    };
  };
  const navigate = useNavigate();
  const request = async ({ url, model, body, method = "GET", isfile }) => {
    try {
      if (isfile && body) {
        let formData = new FormData();
        Object.keys(body).map((keyname) => {
          if (Array.isArray(body[keyname]) && !keyname.includes("prev")) {
            body[keyname].map((item, index) => {
              if (Object.keys(item).length > 0) {
                if (keyname?.includes("img")) {
                  formData.append(`${keyname}`, item);
                } else if (keyname?.includes("removed")) {
                  formData.append(keyname, item);
                } else {
                  if (typeof item === "object" && item !== null) {
                    Object.entries(item).forEach(([objKey, objValue]) => {
                      formData.append(
                        `${keyname}[${index}][${objKey}]`,
                        objValue
                      );
                    });
                  } else {
                    formData.append(`${keyname}[${index}]`, item);
                  }
                  // formData.append(keyname, JSON.stringify(item));
                }
              } else {
                formData.append(keyname, item);
              }
            });
          } else {
            if (!keyname.includes("prev"))
              formData.append(keyname, body[keyname]);
          }
          return null;
        });
        body = formData;
      }

      if (model) {
        addmodel({ model: model });
      }

      const res = await fetchRequest({
        url: `${URLS.main}${url}`,
        method,
        body,
        model: model ? models[model] : null,
        dispatchEvent: dispatch,
        isfile: isfile,
      });
      if (res.status === 401) {
        localStorage.removeItem("auth");
        localStorage.removeItem("access_token");
        setlogin(false);
        // navigate("/login");
      }
      /* notification: notification, */
      return res;
    } catch (error) {}
  };

  const setlogin = (login) => dispatch({ type: "login", response: login });

  const setData = ({ data, model }) =>
    dispatch({ type: model, response: data });

  /*  const notification = ({ type, message, description }) => {
    Ant.notification[type]({
      message: message,
      description: description,
    });
  }; */
  return (
    <React.Fragment>
      <GlobalContext.Provider
        value={{
          ...state,
          request: request,
          setlogin,
          setData,
        }}
      >
        {props.children}
      </GlobalContext.Provider>
    </React.Fragment>
  );
};
