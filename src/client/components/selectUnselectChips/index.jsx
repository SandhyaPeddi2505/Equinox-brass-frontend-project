import React, { useState, useEffect } from "react";
import { Box, Chip, Fade, Typography } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";

const SelectUnselectText = ({
  assignedText,
  selectText,
  assignedData,
  selectData,
  setSelectedData,
  addForm,
  setFormChipsState,
  formChipsState
}) => {
  const [checked, setChecked] = useState(formChipsState);

  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState([]);

  useEffect(() => {
    setChips(selectData);
    setChecked(false);
  }, [selectData]);

  useEffect(() => {
    setSelChips(assignedData);
  }, [assignedData]);
  // }, []);

  const handleDelete = (newChip) => {
    setSelChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
  };

  useEffect(() => {
    if (selChips?.length && chips?.length) {
      const filteredChips = chips.filter((chip) => chip.selected);

      setSelectedData([...selChips, ...filteredChips]);
    }
  }, [selChips]);

  const handleClick = () => {
    setChecked(!checked);
    setFormChipsState((prevState) => !prevState);
  };

  const handleAddChip = (newChip, idx) => {
    console.log("🖖 ~ file: index.jsx:47 ~ handleAddChip ~ newChip:", newChip);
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
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" sx={{ mb: 3 }}>
            {assignedText}
          </Typography>
          {selChips?.length > 0 &&
            selChips?.map((chip) => {
              return (
                <Chip
                  key={chip.key}
                  label={chip.value}
                  onDelete={() => handleDelete(chip)}
                  sx={{
                    mr: 1,
                    mb: 1,
                    "& .MuiChip-deleteIcon": {
                      display: checked ? "block" : "none"
                    }
                  }}
                />
              );
            })}

          <Chip
            label={"Add New"}
            variant="outlined"
            deleteIcon={
              formChipsState ? (
                <RemoveCircleIcon
                  sx={{
                    "& .MuiChip-deleteIcon": {
                      color: "#EFEFEF !important"
                    }
                  }}
                />
              ) : (
                <AddCircleIcon
                  sx={{
                    "& .MuiChip-deleteIcon": {
                      color: "#EFEFEF !important"
                    }
                  }}
                />
              )
            }
            onClick={handleClick}
            onDelete={handleClick}
            sx={{
              mr: 1,
              mb: 1,
              border: 1,
              borderColor: (theme) => theme.palette.chip.main,
              color: (theme) => theme.palette.chip.contrastText,
              bgcolor: (theme) => theme.palette.chip.background
            }}
          />
        </Box>
      )}

      <Fade in={formChipsState}>
        <Box sx={{ mt: 1, py: 2 }}>
          <Typography variant="h6" sx={{ mb: selectText ? 3 : 0 }}>
            {selectText}
          </Typography>
          {chips?.map((chip, idx) => {
            return (
              <Chip
                key={chip.key}
                label={chip.value}
                onClick={() => handleAddChip(chip, idx)}
                sx={{
                  mr: 1,
                  mb: 1,
                  backgroundColor: chip.selected ? "#E2EBFF" : "",
                  color: chip.selected ? "#6391FC" : "",
                  "&:hover": {
                    backgroundColor: "#E2EBFF",
                    color: "#6391FC"
                  }
                }}
              />
            );
          })}
        </Box>
      </Fade>
    </>
  );
};

export default SelectUnselectText;
