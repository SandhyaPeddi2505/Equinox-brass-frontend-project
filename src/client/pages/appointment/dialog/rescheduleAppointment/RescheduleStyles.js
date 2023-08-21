const RescheduleStyles = () => {
  const containerBox = {
    padding: "20px 40px"
  };
  const header = { display: "flex", justifyContent: "space-between", alignItems: "center", paddingLeft: "40px" };
  const datepickerStyle = {
    svg: { color: "#8C71DF" }
  };
  const autoCompleteText = {
    width: 180,
    marginRight: "12px",
    ".MuiInputBase-root": {
      fontSize: "12px"
    },
    ".MuiInputBase-input": {
      cursor: "pointer"
    }
  };
  const autoCompleteTextFeild = {
    cursor: "pointer"
  };
  const proceedButtons = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    },
    textTransform: "capitalize",
    ml: 1
  };
  const startTime = {
    width: "100%"
    // marginRight: "8px"
  };
  return {
    containerBox,
    header,
    datepickerStyle,
    autoCompleteText,
    autoCompleteTextFeild,
    proceedButtons,
    startTime
  };
};
export default RescheduleStyles;
