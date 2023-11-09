import { Box, Chip, Fade, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { RoleDetails, AllLocations } from "@config/app-config";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CommonStyleConstants from "./CommonStyleConstants";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";
import { uniqBy as _uniqBy } from "lodash";
const SelectUnselectText = ({
  assignedText,
  selectText,
  assignedData,
  selectData,
  setSelectedData,
  addForm,
  setFormChipsState,
  formChipsState,
  assignButtonText,
  showSave,
  setShowSave,
  currentLocation,
  selectedLocationId,
  onSave
}) => {
  const [checked, setChecked] = useState();
  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState(() => {});
  const [selected, setSelected] = useState([]);
  const [deletedChips, setDeletedChips] = useState([]);
  useEffect(() => {
    setChips(selectData);
    setChecked(false);
    if ((currentLocation?.id || selectedLocationId) === AllLocations.ALLLOCATION_ID) {
      const filteredManagerAdminData = selectData?.filter((item) => {
        const upperCaseValue = item.value.replace(/\s/g, "").toUpperCase();
        return upperCaseValue === RoleDetails.ADMIN || upperCaseValue === RoleDetails.MANAGER;
      });
      setChips(filteredManagerAdminData);
    } else {
      setChips(selectData);
    }
  }, [selectData, currentLocation?.id, selectedLocationId]);

  const handleDelete = (newChip) => {
    const deletedObjects = selChips?.find((obj) => obj?.key === newChip?.key);
    const deletedItems = [...deletedChips];
    deletedItems?.push({ ...deletedObjects, isDelete: true });
    setDeletedChips(deletedItems);
    if (!showSave) setShowSave(true);
    setSelChips((chips) => chips?.filter((chip) => chip.key !== newChip.key));
    const isSelected = selected?.find((ch) => ch.key === newChip.key);
    const selectedChip = selected;
    const index = selected?.indexOf(isSelected);
    selected.splice(index, 1);
    setSelected([...selectedChip]);
    setSelectedData([...selectedChip]);
    onSave();
  };

  useEffect(() => {
    if (selChips?.length) {
      const filteredChips = chips.filter((chip) => chip.selected);

      setSelectedData([...selChips, ...filteredChips]);
    }
  }, [selChips]);

  const handleClick = () => {
    setChecked(!checked);
    setFormChipsState((prevState) => !prevState);
  };

  const handleAddChip = (newChip, idx) => {
    const updatedChipsData = chips.map((chip) =>
      newChip?.key === chip?.key ? { ...chip, selected: !chip?.selected, isUpdated: true } : chip
    );
    setChips(updatedChipsData);
    const selectedChips = updatedChipsData
      .filter((chip) => chip.selected)
      .map((obj) => ({ key: obj.key, value: obj.value }));
    const isSelected = selected.find((ch) => ch.key === newChip.key);
    const selectedChip = selected;
    if (isSelected) {
      const index = selected.indexOf(isSelected);
      selected.splice(index, 1);
      setSelected([...selectedChip]);
    } else {
      newChip.isUpdated = true;
      selectedChip.push(newChip);
      setSelected([...selectedChip]);
    }
    // adding deleted data in payload to pass.
    setSelectedData([...selChips, ...selected, ...deletedChips]);
  };

  useEffect(() => {
    if (deletedChips.length > 0) {
      setSelectedData([...selChips, ...deletedChips]);
    }
  }, [deletedChips]);

  useEffect(() => {
    setSelChips(_uniqBy(assignedData, "key"));
  }, [assignedData]);

  return (
    <>
      {addForm && (
        <Box sx={{ mt: 2 }}>
          <Typography sx={CommonStyleConstants().assignedText}>{assignedText}</Typography>
          {selChips?.length > 0 &&
            selChips
              ?.filter((chip) => !chip.isDelete)
              .map((chip) => {
                return (
                  <Chip
                    key={chip.key}
                    label={chip.value}
                    onDelete={() => handleDelete(chip)}
                    sx={{
                      mr: 1,
                      mb: 1,
                      height: "26px",
                      fontSize: "12px",
                      fontWeight: "500",
                      padding: "0 5px",
                      color: (theme) => theme.palette.header.groupText,

                      "& .MuiChip-deleteIcon": {
                        fontSize: "18px",
                        display: "block"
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
              fontSize: "14px",
              mt: 3,
              color: (theme) => theme.palette.header.titleColor
            }}
          >
            {selectText}
          </Typography>
          {chips?.map((chip, idx) => {
            const isSelected = chip.selected || selected.find((ch) => ch.key === chip.key);
            return (
              <Chip
                key={chip.key}
                label={chip.value}
                onClick={() => handleAddChip(chip, idx)}
                sx={{
                  mr: 1,
                  mb: 1,
                  fontWeight: "500",
                  fontSize: "12px",
                  height: "26px",
                  backgroundColor: isSelected ? "#E2EBFF" : "",
                  color: isSelected ? "#232429" : "",
                  padding: "0 5px",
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
