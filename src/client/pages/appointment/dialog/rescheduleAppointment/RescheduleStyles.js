const RescheduleStyles = () => {
  const containerBox = {
    padding: "20px 40px",
    backgroundColor: "#fff"
  };
  const header = {
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: "40px"
  };
  const datepickerStyle = {
    svg: { color: "#8C71DF" },
    width: "100%",
    paddingRight: "10px"
  };
  const autoCompleteText = {
    width: "100%",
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
  const mainHeading = {
    fontSize: "16px",
    fontWeight: "600"
  };
  const captionSpan = {
    color: "#7b7b7b",
    fontSize: "14px"
  };
  const captionSpanData = {
    color: "#333",
    fontSize: "14px",
    marginLeft: "10px",
    fontWeight: "500",
    textTransform: "capitalize"
  };
  const captionSpanEdit = {
    color: "#8C71DF",
    fontSize: "14px",
    marginLeft: "10px",
    fontWeight: "500",
    cursor: "pointer"
  };
  const warningText = {
    color: "#ff0000",
    fontSize: "12px",
    fontWeight: "500"
  };
  const activeSlotButton = {
    backgroundColor: "#6391FC",
    color: (theme) => theme.palette.button.contrastText,
    border: 1,
    padding: "8px 20px",
    fontSize: "12px",
    borderColor: "#6391FC",
    textTransform: "capitalize",
    "&:hover": {
      color: "#6391FC"
    },
    width: "100%"
  };
  const borderBlueButtonsSmall = {
    color: "#6391FC",
    backgroundColor: "#FAFAFA",
    border: 1,
    padding: "8px 20px",
    fontSize: "12px",
    borderColor: "#6391FC",
    textTransform: "capitalize",
    width: "100%"
  };
  const btnWrapper = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "auto",
    marginRight: "auto"
  };
  const recurringBox = {
    padding: "20px",
    width: "100%",
    borderRadius: "5px",
    margin: "20px 0px",
    backgroundColor: "#FAFAFA",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey
  };
  const appointmentsRemaining = {
    ...captionSpan,
    paddingTop: "10px"
  };
  const inputStyle = {
    width: "30px",
    margin: "0 10px"
  };
  return {
    containerBox,
    header,
    datepickerStyle,
    autoCompleteText,
    autoCompleteTextFeild,
    proceedButtons,
    startTime,
    mainHeading,
    captionSpan,
    captionSpanData,
    captionSpanEdit,
    warningText,
    activeSlotButton,
    borderBlueButtonsSmall,
    btnWrapper,
    recurringBox,
    appointmentsRemaining,
    inputStyle
  };
};
export default RescheduleStyles;
