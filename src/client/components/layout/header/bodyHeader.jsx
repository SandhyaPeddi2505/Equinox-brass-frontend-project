// import packages
import React from "react";
import { ChevronLeft } from "@mui/icons-material";
import { Paper, Box, Typography, IconButton } from "@mui/material";

// import css
import { flexCenter } from "@appStyles";

const BodyHeader = ({ heading, subTitle, children, onBackClick }) => {
  return (
    <Paper
      sx={{
        ...flexCenter,
        p: 2
      }}
    >
      {onBackClick && (
        <IconButton onClick={onBackClick} sx={{ mr: 2 }}>
          <ChevronLeft />
        </IconButton>
      )}
      <Box sx={{ flexGrow: 1, mr: children ? 2 : 0 }}>
        <Typography variant="h5">{heading}</Typography>
        {subTitle && <Typography variant="subtitle1">{subTitle}</Typography>}
      </Box>
      {children}
    </Paper>
  );
};

export default BodyHeader;
