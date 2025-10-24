import React from "react";
import { APPOINTMENTS } from "@config/api-config";
import { COUNTRY_CODES_FOR_CURRENCY, APPOINTMENT_STATUS, REGEX } from "@config/app-config";
import CryptoJS from "crypto-js";
import { first as _first } from "lodash";
import axios from "axios";
import cookies from "browser-cookies";
import { Chip } from "@mui/material";
import ClientStyles from "@pages/client/ClientStyleConstants";
import { locales } from "@translations";

export const decryptBase64ToJSONArray = (base64EncodedString) => {
  // Decode the base64 encoded string.
  const decodedString = atob(base64EncodedString);

  // Convert the decoded string to a JSONArray.
  const jsonArray = decodedString && base64EncodedString && JSON.parse(decodedString);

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
    const countryCodeMap = COUNTRY_CODES_FOR_CURRENCY;
    const inputCountryCode = countryCode?.toUpperCase();
    const code = countryCodeMap[inputCountryCode];
    try {
      const currencySymbol = new Intl.NumberFormat("en", { style: "currency", currency: code }).formatToParts(1)[0]
        .value;
      return currencySymbol;
    } catch (err) {
      console.log(err);
      return "";
    }
  }
};

export const getCurrencyByLocationId = (locationId, isDecryptedId) => {
  const locID = isDecryptedId ? { locationId } : decryptBase64ToJSONArray(locationId);
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location?.id === locID?.locationId))?.countryId;
  return countries && countryId && getCurrencyByCountryCode(countries[countryId]?.code);
};

export const getCountryNameByCountryId = (countryId) => {
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  if (countries) return countries[countryId]?.name;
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
    try {
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      return bytes.toString();
    }
  }
  return "";
};

export const postAxiosCall = (data) => {
  return axios.post(`${APPOINTMENTS.getAddCardToken()}`, data);
};

export const clearCookie = (key) => {
  cookies.erase(key, { domain: ".equinox.com" });
};

export const setCookie = (key, value, cookieOptions) => {
  cookies.set(key, value, cookieOptions);
};

export const getCookie = (key) => {
  return cookies.get(key);
};
export const renderAppointmentStatus = (status, language, isApptCompleted) => {
  return (
    <>
      {" "}
      {((status === APPOINTMENT_STATUS.SCHEDULED || status === APPOINTMENT_STATUS.CHECKEDIN) && isApptCompleted) ||
      status === APPOINTMENT_STATUS.COMPLETED ? (
        <Chip label={locales[language].COMPLETED} sx={ClientStyles().memberChip}></Chip>
      ) : status === APPOINTMENT_STATUS.SCHEDULED ? (
        <Chip label={locales[language].SCHEDULED} sx={ClientStyles().nonMemberChip}></Chip>
      ) : (
        <Chip label={locales[language].CANECLED} sx={ClientStyles().expiredChip}></Chip>
      )}
    </>
  );
};
export const getCountryCodeByLocationId = (locationId) => {
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location.id === locationId))?.countryId;
  return countries[countryId]?.code;
};

export const getSelectedCountryCode = () => {
  const locationId = decryptBase64ToJSONArray(localStorage.getItem("selectedSpaLocation"))?.locationId;
  const countries = JSON.parse(localStorage.getItem("app_meta"))?.countries;
  const locations = JSON.parse(localStorage.getItem("app_meta_location"));
  const countryId = _first(locations?.filter((location) => location?.id === locationId))?.countryId;
  return countries && countryId && countries[countryId]?.code;
};

export const isLocalhost = () => {
  return new URL(window.location.href).hostname === "localhost";
};

export const normalizePhoneNumber = (phoneNumber) => {
  if (phoneNumber) {
    if (isPhoneNumber(phoneNumber)) {
      return phoneNumber.replace(/\D/g, "");
    } else {
      return phoneNumber;
    }
  }
};

export const isPhoneNumber = (num) => {
  const numStr = num.toString();
  const phonePattern = REGEX.PHONE_NUMBER;
  return phonePattern.test(numStr);
};

export const isRunningInReactNativeWebView = () => {
  return typeof window !== "undefined" && !!window.ReactNativeWebView;
};
export const openExternalUrl = (url) => {
  if (isRunningInReactNativeWebView()) {
    window.ReactNativeWebView.postMessage(JSON.stringify({ url, appUrlHandler: 'webview'}));
  } else if (typeof window !== "undefined" && typeof window.open === "function") {
    window.open(url, '_blank');
  }
};
