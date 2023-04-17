import React, { lazy, useState } from "react";

import { Button, Box, Chip, Collapse, Fade, Paper, span, Typography, Toolbar } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import { emitter } from "@utils/emitter";
import { useEffect } from "react";

const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));

const SelectUnselectText = ({ assignedText, selectedText }) => {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const onClickMethod = () => {
      console.log("test");
    };

    const btnAttr = {
      title: "Add New Permission",
      onClickMethod,
      isVisible: true
    };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  const [chips, setChips] = useState([
    { key: 3, value: "Permission 3", selected: false },
    { key: 6, value: "Permission 6", selected: false },
    { key: 7, value: "Permission 7", selected: false },
    { key: 8, value: "Permission 8", selected: false },
    { key: 9, value: "Permission 9", selected: false },
    { key: 10, value: "Permission 10", selected: false }
  ]);

  const [selChips, setSelChips] = useState([
    { key: 1, value: "Permission 1" },
    { key: 2, value: "Permission 2" },
    { key: 5, value: "Permission 5" }
  ]);

  const handleDelete = (newChip) => {
    setSelChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
    setChips((chips) => [...chips, newChip]);
  };

  const handleClick = () => {
    console.log(1);
    setChecked(!checked);
  };

  const handleSaveChanges = () => {
    console.log(selChips, chips);
  };

  const handleAddChip = (newChip) => {
    console.log("aaa");
    // const newData = [...data, {newfiels:1, newField2: 123}];
    // setSelChips((chips) => [...chips, newChip]);
    // setChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
    setChips(
      chips.map((chip, i) => {
        if (newChip.key === chip.key) {
          console.log(i, chips[i]);
          return { ...chip, selected: !chip.selected };
        }
        return chip;
      })
    );
  };

  return (
    <>
      <BodyHeader heading="Permissions mapping"></BodyHeader>
      <Paper variant="outlined" sx={{ mt: 5, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 3 }}>
          {assignedText}
        </Typography>
        {selChips.map((chip) => {
          return (
            <Chip
              key={chip.key}
              label={chip.value}
              color="info"
              onDelete={() => handleDelete(chip)}
              sx={{ mr: 1, mb: 1 }}
            />
          );
        })}
        <Chip
          label={"Add New"}
          color="info"
          variant="outlined"
          deleteIcon={<AddCircleIcon />}
          onClick={handleClick}
          onDelete={handleClick}
          sx={{ mr: 1, mb: 1 }}
        />
      </Paper>
      <Fade in={checked}>
        <Paper variant="outlined" sx={{ mt: 1, p: 2 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>
            {selectedText}
          </Typography>
          {chips.map((chip) => {
            return (
              <Chip
                key={chip.key}
                label={chip.value}
                variant={chip.selected ? "" : "outlined"}
                onClick={() => handleAddChip(chip)}
                sx={{ mr: 1, mb: 1 }}
              />
            );
          })}
          <Toolbar sx={{ justifyContent: "flex-end" }}>
            <Button color="info" variant="outlined" onClick={handleSaveChanges}>
              Save Changes
            </Button>
          </Toolbar>
        </Paper>
      </Fade>
    </>
  );
};

export default SelectUnselectText;
