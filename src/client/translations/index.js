import * as allLocales from "@mui/material/locale";
import french from "./french.json";
import english from "./english.json";

// *** APPEND NEW TRANSLATIONS WORDS TO EXISTING LOCALES, AND MERGE IT WITH EXISTING LOCALES
export const locales = {
  ...allLocales,

  enUS: {
    ...allLocales.enUS,
    ...english
  },

  frFR: {
    ...allLocales.zhCN,
    ...french
  }
};
