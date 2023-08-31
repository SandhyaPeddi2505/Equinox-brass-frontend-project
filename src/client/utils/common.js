import { COUNTRY_CODES } from "@config/app-config";
import CryptoJS from "crypto-js";
import { first as _first } from "lodash";
import axios from "axios";
import { APPOINTMENTS } from "@config/api-config";
import cookies from "browser-cookies";

export const decryptBase64ToJSONArray = (base64EncodedString) => {
  // Decode the base64 encoded string.
  const decodedString = atob(base64EncodedString);

  // Convert the decoded string to a JSONArray.
  const jsonArray = JSON.parse(decodedString);

  // Return the JSONArray.
  return jsonArray;
};
export const encryptJSONArrayToBase64 = (jsonArray) => {
  // Convert the JSONArray to a string.
  const jsonString = JSON.stringify(jsonArray);

  // Encrypt the string using the base64 encoding algorithm.
  const base64EncodedString = btoa(jsonString);

  // Return the base64 encoded string.
  return base64EncodedString;
};

export const getCurrencyByCountryCode = (countryCode) => {
  if (countryCode) {
    const countryCodeMap = COUNTRY_CODES;
    const inputCountryCode = countryCode?.toUpperCase();
    const code = countryCodeMap[inputCountryCode];
    const currencySymbol = new Intl.NumberFormat("en", { style: "currency", currency: code }).formatToParts(1)[0].value;
    return currencySymbol;
  }
};

export const getCurrencyByLocationId = (locationId) => {
  const locID = decryptBase64ToJSONArray(locationId);
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location.id === locID.locationId))?.countryId;
  return getCurrencyByCountryCode(countries[countryId]?.code);
};

export const getCountryNameByCountryId = (countryId) => {
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  if (countries) return countries[countryId].name;
};

export const getCountryStateNameByIds = (countryId, stateId) => {
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  if (countries)
    return {
      country: countries[countryId]?.name,
      state: countries[countryId]?.states[stateId]?.name
    };
};

export const encryptData = (data) => {
  if (data) {
    const randomPassphrase = process.env.CRYPTO_SECRET_KEY;
    return CryptoJS.AES.encrypt(data, randomPassphrase).toString();
  }
  return "";
};
export const decryptData = (data) => {
  if (data) {
    const randomPassphrase = process.env.CRYPTO_SECRET_KEY;
    const bytes = CryptoJS.AES.decrypt(data, randomPassphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
  return "";
};

export const postAxiosCall = (data) => {
  return axios.post(`${APPOINTMENTS.getAddCardToken()}`, data);
};

export const clearCookie = (key) => {
  console.log({ domain: ".equinox.com", expires: new Date(Date().now - 10 * 60 * 1000) }, "Cookie options when delete")
  cookies.erase(key, { domain: ".equinox.com", expires: new Date(Date().now - 10 * 60 * 1000) });
};

export const setCookie = (key, value, cookieOptions) => {
  cookies.set(key, value, cookieOptions);
};

export const getCookie = (key) => {
  return cookies.get(key);
};
