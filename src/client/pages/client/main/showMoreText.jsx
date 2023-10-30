import React, { useState } from "react";
import { Box, Button } from "@mui/material";
import ClientStyles from "../ClientStyleConstants";

const ShowMoreText = ({ text, maxWords }) => {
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
            {showMore ? "Show Less" : "Show More"}
          </Button>
        </span>
      )}
    </Box>
  );
};

export default ShowMoreText;
