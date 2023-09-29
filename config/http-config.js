import { ERROR_STATUS_CODE } from "@config/app-config";
import axios from "axios";
import { fetchAccessToken } from "./msal-auth";
import { get } from "lodash";
import { getCookie } from "../src/client/utils/common";

const client = axios.create({
  // timeout: 1000,
  headers: {
    // "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Credentials": true,
    "Access-Control-Allow-Origin": window.location.origin // For CORS (if not using proxy)
  }
});

// AXIOS API CALL
export const apiCall = async ({ url, method = "GET", data = {} }) => {
  const axiosOptions = Object.assign({}, { url }, { method }, { data });
  // AXIOS REQUEST
  client.interceptors.request.use(
    async (config) => {
      // add token  ----> getAppToken();
      // staged changes
      let token = getCookie("access_token");
      if (token === null || token === undefined || token === "") {
        token = await fetchAccessToken();
      }
      // staged changes
      if (token) config.headers.authorizationtoken = `${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );
  // AXIOS RESPONSE
  client.interceptors.response.use(
    function (response) {
      return response;
    },
    function (error) {
      if (error && error.response && error.response.status === ERROR_STATUS_CODE.CODE_401) {
        window.location = "/";
        return new Promise(() => {});
      } else if (error && error.response && error.response.status === ERROR_STATUS_CODE.CODE_500) {
        if (error?.response?.data?.messages[0]?.friendlyMessage) {
          return Promise.reject(error?.response?.data?.messages[0]?.friendlyMessage);
        }
        return Promise.reject(error?.response);
      } else if (error && error?.response && error?.response?.status === ERROR_STATUS_CODE.CODE_400) {
        if (get(error?.response?.data?.data?.messages[0], "friendlyMessage", false)) {
          return Promise.reject(get(error?.response?.data?.data?.messages[0], "friendlyMessage", false));
        }
        return Promise.reject({
          message: error?.response?.data?.detail
            ? error?.response?.data?.detail
            : get(error?.response?.data?.messages[0], "friendlyMessage", null)
        });
      } else {
        return Promise.reject(error);
      }
    }
  );
  return new Promise((resolve, reject) => {
    client
      .request(axiosOptions)
      .then((res) => {
        resolve(res.data);
      })
      .catch((err) => {
        reject(err);
      });
  });
};
