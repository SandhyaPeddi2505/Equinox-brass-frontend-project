import React, { useState, useEffect } from "react";
import { isUndefined } from "lodash";
import { Chip, Fade, Paper, Typography } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { emitter } from "@utils/emitter";

const SelectUnselectText = ({ assignedText, selectText, assignedData, selectData, setSelectedData, addForm }) => {
  // console.log("🖖 ~ file: index.jsx:8 ~ SelectUnselectText ~ assignedText:", addForm ? 1 : 2);

  // console.log("🖖 ~ file: index.jsx:8 ~ SelectUnselectText ~ assignedData:", assignedData);
  const [checked, setChecked] = useState(false);

  // if (addForm) {
  //   console.log("hereeee");
  //     setChecked(!checked);
  // }

  // ALREADY SELECTED CHIPS DATA
  const [selChips, setSelChips] = useState([]);

  const [chips, setChips] = useState([]);

  useEffect(() => {
    setSelChips(assignedData);
    setChips(selectData);
    setChecked(false);
  }, [assignedData, selectData]);

  // useEffect(() => {
  //   const onClickMethod = () => console.log("test");

  //   const btnAttr = { title: "Add New Permission", onClickMethod, isVisible: true };

  //   emitter.setHeaderButtonAttr(btnAttr);
  // }, []);

  const handleDelete = (newChip) => {
    setSelChips((chips) => chips.filter((chip) => chip.key !== newChip.key));
    console.log("selectedPermissions immedate", selChips);
    // setChips((chips) => [...chips, newChip]);
  };

  useEffect(() => {
    console.log("selectedPermissions", selChips, chips);
    if (selChips?.length && chips?.length) {
      const chips1 = chips.filter((chip) => chip.selected);

      setSelectedData([...selChips, ...chips1]);
    }
  }, [selChips]);

  const handleClick = () => setChecked(!checked);

  // const selectedData1 = selectData.map(() => false);

  const handleAddChip = (newChip, idx) => {
    // setSelectedData(newChip);

    // setChips(
    const updatedChipsData = chips.map((chip) =>
      newChip.key === chip.key ? { ...chip, selected: !chip.selected } : chip
    );

    setChips(updatedChipsData);

    const selectedChips = updatedChipsData
      .filter((chip) => chip.selected)
      .map((obj) => ({ key: obj.key, value: obj.value }));
    console.log("🖖 ~ file: index.jsx:69 ~ handleAddChip ~ selectedChips:", selectedChips);

    // console.log("🖖 ~ file: index.jsx:49 ~ handleAddChip ~ selectedChips:", [...selChips, ...selectedChips]);

    // setSelectedData(selectedChips);
    setSelectedData([...selChips, ...selectedChips]);
  };

  return (
    <>
      {/* <BodyHeader heading="Permissions mapping"></BodyHeader> */}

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
                sx={{ mr: 1, mb: 1   }}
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
                sx={{ mr: 1, mb: 1,  }}
              />
            );
          })}
        </Paper>
      </Fade>
    </>
  );
};

export default SelectUnselectText;
