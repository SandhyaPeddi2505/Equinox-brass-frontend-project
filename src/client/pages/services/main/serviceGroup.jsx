import React from "react";
import {
  Autocomplete,
  Box,
  Chip,
  Grid,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  Typography,
  TextField,
  Tabs,
  Paper,
  Tab,
  Button,
  Badge
} from "@mui/material";

function ServiceGroup() {
  return (
    <>
      <Box sx={{ display: "flex" }}>
        <Button variant="contained" sx={{ marginRight: "15px" }}>
          click
        </Button>
        <Button variant="contained" sx={{ marginRight: "15px" }}>
          click
        </Button>
        <Button variant="contained" sx={{ marginRight: "15px" }}>
          click
        </Button>
        <Button variant="contained" sx={{ marginRight: "15px" }}>
          click
        </Button>
        <Button variant="contained" sx={{ marginRight: "15px" }}>
          click
        </Button>
        <Button
          type="submit"
          sx={{
            borderColor: (theme) => theme.palette.button.main,
            borderRadius: "4px",
            border: 1,
            bgcolor: (theme) => theme.palette.button.contrastText,
            color: (theme) => theme.palette.button.main,
            borderWidth: "1px",
            marginLeft:"15px"
          }}
        >
          Add Service Group
        </Button>
      </Box>
    </>
  );
}

export default ServiceGroup;
