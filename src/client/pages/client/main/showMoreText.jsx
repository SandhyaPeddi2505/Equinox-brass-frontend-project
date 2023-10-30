import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import ClientStyles from "../ClientStyleConstants";
import { locales } from "@translations";
import { useSelector } from "react-redux";

const ShowMoreText = ({ text, maxWords }) => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [showMore, setShowMore] = useState(false);

  const words = text.split(" ");
  const displayedText = showMore ? text : words.slice(0, maxWords).join(" ") + (words.length > maxWords ? " ..." : "");

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <Box sx={ClientStyles().anatomicalReadNoteBox}>
      {displayedText}
      {words.length > maxWords && (
        <span>
          <Button sx={ClientStyles().toggleShowText} onClick={toggleShowMore}>
            {showMore ? locales[language].SHOW_MORE : locales[language].SHOW_LESS}
          </Button>
        </span>
      )}
    </Box>
  );
};

export default ShowMoreText;
