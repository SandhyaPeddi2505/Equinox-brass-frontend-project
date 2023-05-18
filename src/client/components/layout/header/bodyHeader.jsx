// import packages
import React from "react";
import { ChevronLeft } from "@mui/icons-material";
import { Paper, Box, Typography, IconButton } from "@mui/material";
import EditAction from "@assets/images/svg/editAction.svg";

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
        <Typography component={"span"} variant="h5">
          {heading}
        </Typography>
        {subTitle && (
          <Typography component={"span"} variant="subtitle1">
            {subTitle}
          </Typography>
        )}
      </Box>
      {children}
    </Paper>
  );
};

export default BodyHeader;
