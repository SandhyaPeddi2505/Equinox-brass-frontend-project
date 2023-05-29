import axios from "axios";
import { fetchAccessToken } from "./msal-auth";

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
      const token = await fetchAccessToken();
      if (token) config.headers.Authorization = `Bearer ${token}`;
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
      if (error && error.response && error.response.status === 401) {
        window.location = "/";
        return new Promise(() => {});
      } else if (error && error.response && error.response.status === 500) {
        return new Promise(() => {});
      } else if (error && error.response && error.response.status === 400) {
        return Promise.reject({
          message: error.response?.data?.detail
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
        console.log("inside Promis succ", {res});
        resolve(res.data);
      })
      .catch((err) => {
        console.log("inside Promis err", {err});
        reject(err);
      });
  });
};
