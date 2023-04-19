import React, { useState, useEffect } from "react";
import { Chip, Fade, Paper, Typography } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";

const SelectUnselectText = ({
  assignedText,
  selectText,
  assignedData,
  selectData,
  setSelectedData,
  addForm,
  setFormChipsState
}) => {
  const [checked, setChecked] = useState(false);

  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState([]);

  useEffect(() => {
    setSelChips(assignedData);
    setChips(selectData);
    setChecked(false);
  }, [assignedData, selectData]);

  const handleDelete = (newChip) => {
    setSelChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
  };

  useEffect(() => {
    if (selChips?.length && chips?.length) {
      const chips1 = chips.filter((chip) => chip.selected);

      setSelectedData([...selChips, ...chips1]);
    }
  }, [selChips]);

  const handleClick = () => {
    setChecked(!checked);
    // console.log("aa")
  };

  const handleAddChip = (newChip, idx) => {
    const updatedChipsData = chips.map((chip) =>
      newChip.key === chip.key ? { ...chip, selected: !chip.selected } : chip
    );

    setChips(updatedChipsData);

    const selectedChips = updatedChipsData
      .filter((chip) => chip.selected)
      .map((obj) => ({ key: obj.key, value: obj.value }));

    setSelectedData([...selChips, ...selectedChips]);
  };

  return (
    <>
      {addForm && (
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
      )}

      <Fade in={addForm ? checked : !checked}>
        <Paper variant="outlined" sx={{ mt: 1, p: 2 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>
            {selectText}
          </Typography>
          {chips?.map((chip, idx) => {
            return (
              <Chip
                key={chip.key}
                label={chip.value}
                variant={chip.selected ? "" : "outlined"}
                // variant={selectedData1[idx] == true ? "" : "outlined"}
                onClick={() => handleAddChip(chip, idx)}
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
