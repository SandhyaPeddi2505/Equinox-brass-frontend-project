import { ERROR_STATUS_CODE } from "@config/app-config";
import axios from "axios";
import { fetchAccessToken } from "./msal-auth";
import { get, first as _first } from "lodash";
import { SESSION_EXPIRED } from "./app-config";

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
      const token = await fetchAccessToken();
      if (token) config.headers.authorizationtoken = `${token}`;
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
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
        if (_first(error?.response?.data?.messages)?.friendlyMessage) {
          return Promise.reject(_first(error?.response?.data?.messages)?.friendlyMessage);
        }
        return Promise.reject(error?.response);
      } else if (error && error?.response && error?.response?.status === ERROR_STATUS_CODE.CODE_400) {
        if (get(_first(error?.response?.data?.data?.messages), "friendlyMessage", false)) {
          return Promise.reject(get(_first(error?.response?.data?.data?.messages), "friendlyMessage", false));
        }

        return Promise.reject({
          message: error?.response?.data?.detail
            ? error?.response?.data?.detail
            : get(_first(error?.response?.data?.messages), "friendlyMessage", null)
        });
      } else {
        return Promise.reject({ message: error?.name === "AxiosError" ? SESSION_EXPIRED : error?.message });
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
