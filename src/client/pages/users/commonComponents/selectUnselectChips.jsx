import { Box, Chip, Fade, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

import AddCircleIcon from "@mui/icons-material/AddCircle";
import CommonStyleConstants from "./CommonStyleConstants";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";

const SelectUnselectText = ({
  assignedText,
  selectText,
  assignedData,
  selectData,
  setSelectedData,
  addForm,
  setFormChipsState,
  formChipsState,
  assignButtonText
}) => {
  const [checked, setChecked] = useState(formChipsState);

  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setChips(selectData);
    setChecked(false);
  }, [selectData]);

  useEffect(() => {
    setSelChips(assignedData);
  }, [assignedData]);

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
    console.log(newChip);
    const updatedChipsData = chips.map((chip) =>
      newChip.key === chip.key ? { ...chip, selected: !chip.selected } : chip
    );
    console.log(updatedChipsData);
    setChips(updatedChipsData);

    const selectedChips = updatedChipsData
      .filter((chip) => chip.selected)
      .map((obj) => ({ key: obj.key, value: obj.value }));
    // console(selectedChips);
    const selectedChip = selected;
    selectedChip.push(newChip);
    setSelected([...selectedChip]);
    console.log(selectedChip);
    setSelectedData([...selChips, ...selectedChips]);
  };
  return (
    <>
      {addForm && (
        <Box sx={{ mt: 2 }}>
          <Typography sx={CommonStyleConstants().assignedText}>{assignedText}</Typography>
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
                    height: "26px",

                    "& .MuiChip-deleteIcon": {
                      display: formChipsState && checked ? "block" : "none"
                    }
                  }}
                />
              );
            })}
          {!formChipsState ? (
            <Chip
              label={assignButtonText}
              variant="outlined"
              deleteIcon={
                formChipsState ? (
                  <RemoveCircleIcon sx={CommonStyleConstants().chipsAddRemoveCircleIcon} />
                ) : (
                  <AddCircleIcon sx={CommonStyleConstants().chipsAddRemoveCircleIcon} />
                )
              }
              onClick={handleClick}
              onDelete={handleClick}
              sx={CommonStyleConstants().chipAssignButton}
            />
          ) : (
            ""
          )}
        </Box>
      )}

      <Fade in={formChipsState}>
        <Box mt="1" py="2">
          <Typography
            sx={{
              mb: selectText ? 2 : 0,
              fontWeight: "700",
              fontSize: "14px",
              mt: 3,
              color: (theme) => theme.palette.header.titleColor
            }}
          >
            {selectText}
          </Typography>
          {chips?.map((chip, idx) => {
            console.log(selected, chips);
            const isSelected = chip.selected || selected.find((ch) => ch.key === chip.key);
            console.log(isSelected, chip.key);
            return (
              <Chip
                key={chip.key}
                label={chip.value}
                onClick={() => handleAddChip(chip, idx)}
                sx={{
                  mr: 1,
                  mb: 1,
                  height: "26px",
                  backgroundColor: isSelected ? "#E2EBFF" : "",
                  color: isSelected ? "#6391FC" : "",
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
