import { darkScrollbar } from "@mui/material";
import { grey } from "@mui/material/colors";
import themeJson from "@config/tenants-json.json";

const theme = (mode) => {
  const themes = themeJson;

  return themes[mode];
};

export default theme;
