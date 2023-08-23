import { COUNTRY_CODES } from "@config/app-config";
import CryptoJS from "crypto-js";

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
  const countryCodeMap = COUNTRY_CODES;
  const inputCountryCode = countryCode?.toUpperCase();
  const code = countryCodeMap[inputCountryCode];
  const currencySymbol = new Intl.NumberFormat("en", { style: "currency", currency: code }).formatToParts(1)[0].value;
  return currencySymbol;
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
    var bytes = CryptoJS.AES.decrypt(data, randomPassphrase);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
  return "";
};
