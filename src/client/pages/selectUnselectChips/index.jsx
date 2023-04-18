import React, { useState, useEffect } from "react";

import { Chip, Fade, Paper, Typography } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { emitter } from "@utils/emitter";

const SelectUnselectText = ({ assignedText, selectText, assignedData, selectData, setSelectedData }) => {
  const [checked, setChecked] = useState(false);
  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState([]);

  useEffect(() => {
    setSelChips(assignedData);
    setChips(selectData);
  }, [assignedData, selectData]);

  useEffect(() => {
    const onClickMethod = () => console.log("test");

    const btnAttr = { title: "Add New Permission", onClickMethod, isVisible: true };

    emitter.setHeaderButtonAttr(btnAttr);
  }, []);

  const handleDelete = (newChip) => {
    setSelChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
    setChips((chips) => [...chips, newChip]);
  };

  const handleClick = () => setChecked(!checked);

  const handleAddChip = (newChip) => {
    setSelectedData((x) => [...x, newChip]);

    setChips(
      chips.map((chip, i) => {
        if (newChip.key === chip.key) {
          return { ...chip, selected: !chip.selected };
        }
        return chip;
      })
    );
  };

  return (
    <>
      {/* <BodyHeader heading="Permissions mapping"></BodyHeader> */}
      <Paper variant="outlined" sx={{ mt: 5, p: 2 }}>
        <Typography variant="h6" sx={{ mb: 3 }}>
          {assignedText}
        </Typography>
        {selChips?.map((chip) => {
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
            {selectText}
          </Typography>
          {chips?.map((chip) => {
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
        </Paper>
      </Fade>
    </>
  );
};

export default SelectUnselectText;
