const ServiceStyles = () => {
  const borderColor = (theme) => theme.palette.button.main;
  const bgcolor = (theme) => theme.palette.button.contrastText;
  const color = (theme) => theme.palette.button.main;
  const backgroundColor = (theme) => theme.palette.primary.contrastText;
  const dialogBoxWidth = { minWidth: 660 };
  const dialogBoxMaxWidth = "lg";
  const dialogBoxPaperProps = { sx: { minHeight: "80vh" } };
  const serviceManagerMidSection = { display: "flex", height: "650px" };

  const servicePaper = {
    backgroundColor,
    height: "100%",
    maxHeight: "100vh",
    overflowY: "auto",
    padding: (theme) => theme.spacing(2, 2),
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRadius: "8px",
    position: "relative"
  };

  const parentBoxList = {
    width: "30%",
    marginRight: "24px"
  };

  const parentBoxMeta = {
    width: "70%"
  };
  const checkBoxMeta = {
    borderRadius: 0,
    color: "#E4E4E4",
    "&.Mui-checked": {
      color: "#8C71DF"
    }
  };
  const tabStyle = {
    paddingLeft: "0",
    float: "left",
    alignItems: "start"
  };

  const listItemParentBox = {
    display: "flex",
    justifyContent: "space-between",
    paddingBottom: "12px"
  };

  const listHeaderTypograph = {
    color,
    fontWeight: "bold",
    paddingLeft: "12px"
  };

  const serviceListHeaderCountBadge = {
    color,
    marginRight: "12px"
  };

  const serviceAutoComplete = {
    maxWidth: "100%",
    width: "100%",
    marginTop: "12px"
  };

  const serviceList = {
    justifyContent: "space-around",
    bgcolor: (theme) => theme.palette.background.paper,
    height: "100%",
    overflow: "auto"
  };

  const serviceListItem = {
    borderColor,
    bgcolor,
    color
  };

  const listItemButton = {
    "&:hover": {
      bgcolor: "transparent",
      cursor: "pointer"
    }
  };

  const addServiceButton = {
    borderColor,
    borderRadius: "4px",
    border: 1,
    bgcolor,
    color,
    borderWidth: "1px",
    width: "100%"
  };

  const checkBoxRadioLabel = {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    lineHeight: "16px",
    marginTop: "5px",
    textEdge: "cap"
  };
  const checkBoxRadioListTitle = {
    fontWeight: "700",
    alignItems: "center",
    size: "13px",
    lineHeight: "16px"
  };

  const serviceGroupDialogButton = {
    bgcolor: (theme) => theme.palette.button.main,
    color: (theme) => theme.palette.button.contrastText,
    margin: "70px auto 25px auto",
    textTransform: "capitalize",
    padding: "8px 28px",
    "&:hover": {
      bgcolor: (theme) => theme.palette.button.main
    }
  };

  const activeServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main,
    borderRadius: "5px",
    marginRight: "15px",
    bgcolor: (theme) => theme.palette.button.active
  };

  const deactiveServiceGroup = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.grey,
    borderRadius: "5px",
    marginRight: "15px",
    bgcolor: (theme) => theme.palette.button.contrastText
  };
  const transparentHover = { "&:hover": { backgroundColor: "transparent" } };
  const activeServiceGroupAppointment = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.primary.main,
    borderRadius: "4px",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.active,
    "&.MuiTab-root": {
      backgroundColor: "#fafafa"
    }
  };

  const deactiveServiceGroupAppointment = {
    minWidth: "40px",
    border: 1,
    borderColor: (theme) => theme.palette.button.active,
    borderRadius: "4px",
    marginRight: "8px",
    bgcolor: (theme) => theme.palette.button.contrastText,
    "&.MuiTab-root": {
      backgroundColor: "#fafafa !important"
    }
  };

  const serviceGroupAddButton = {
    textTransform: "capitalize",
    borderColor: (theme) => theme.palette.secondary.grey,
    borderRadius: "4px",
    border: 1,
    borderStyle: "dashed",
    bgcolor: (theme) => theme.palette.button.contrastText,
    color: (theme) => theme.palette.secondary.grey,
    fontSize: "12px",
    width: "220px",
    padding: "6px 0"
  };
  const serviceAvailablityData = {
    m: 1,
    minWidth: 75,
    margin: "0"
  };
  const stdAvailablityData = {
    m: 1,
    minWidth: 120
  };
  const serviceAvailablitySelect = {
    fontSize: "12px"
  };
  const availabilityDrop = { minWidth: "100%", fontSize: "12px" };

  const taxGroupIdStyle = { m: 1, minWidth: 75, margin: "0" };
  const locationTaxDataStyle = { minWidth: "100%", fontSize: "12px" };
  const priceStyle = {
    "& .MuiFilledInput-input": {
      paddingTop: "12px"
    },
    "&.MuiFilledInput-root": { backgroundColor: "transparent" },
    paddingLeft: "0"
  };
  const priceStyleTypography = { paddingTop: "6px" };
  const priceStyleTypographyDoller = { color: "#737485", height: "15px", paddingLeft: "0" };
  const StyleTypographyDoller = { color: "#737485", height: "15px" };
  const centerAlign = { textAlign: "center" };
  const tableHead = {
    fontWeight: "700",
    fontSize: "14px",
    color: (theme) => theme.palette.header.titleColor
  };
  const locationDefaultHeader = {
    fontWeight: "600",
    fontSize: "12px",
    color: "#1C1D25"
  };
  const groupServiceName = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.info.darkBlue,
    opacity: "80",
    paddingTop: "9px"
  };

  const groupServiceDesc = {
    fontSize: "13px",
    fontWeight: "400",
    color: (theme) => theme.palette.info.greyText,
    opacity: "40"
  };
  const groupServiceChip = { ml: 1, height: "26px", paddingTop: "2px", textTransform: "capitalize" };
  const createServiceHeaderBox = { display: "flex", justifyContent: "space-between", paddingTop: "10px" };
  const createServiceTitle = {
    fontWeight: "700",
    fontSize: "14px",
    color: "#44455D",
    // paddingLeft: "53px",
    paddingTop: "10px"
  };
  const createServiceDivider = { marginTop: "4px", marginBottom: "4px" };
  const createServiceIconClose = { left: "17px", "&:hover": { backgroundColor: "transparent" } };
  const createServiceClose = { fontSize: 25, color: (theme) => theme.palette.secondary.main };
  const selectedGroupText = {
    paddingLeft: "8px",
    paddingRight: "8px",
    color: "#232429",
    fontWeight: "600",
    fontSize: "12px",
    paddingTop: "2px",
    textTransform: "capitalize"
  };
  const unSelectedGroupText = {
    paddingLeft: "8px",
    paddingRight: "8px",
    color: "#84858F",
    fontWeight: "500",
    fontSize: "12px",
    paddingTop: "2px",
    textTransform: "capitalize"
  };
  const selectedGroupEditIcon = { height: "12px", width: "12px", marginTop: "5px" };
  const awesomeText = { fontWeight: "600", fontSize: "19px", color: (theme) => theme.palette.header.groupText };
  const creationServiceText = {
    fontWeight: "600",
    fontSize: "14px",
    color: (theme) => theme.palette.header.groupText,
    marginTop: "12px",
    marginBottom: "14px"
  };
  const newRecordSuccess = {
    fontWeight: "700",
    fontSize: "14px",
    color: (theme) => theme.palette.header.titleColor,
    opacity: "60",
    marginBottom: "2px"
  };
  const newRecordDetails = {
    fontWeight: "300",
    fontSize: "14px",
    color: (theme) => theme.palette.header.titleColor,
    opacity: "60"
  };
  const successDialogServices = {
    maxWidth: "400px",
    minHeight: "300px",
    margin: "auto",
    ".MuiPaper-root": { borderRadius: "10px" }
  };
  const successDialogServicesWidth = { maxWidth: "300px" };
  return {
    servicePaper,
    listItemParentBox,
    listHeaderTypograph,
    serviceListHeaderCountBadge,
    serviceList,
    serviceAutoComplete,
    serviceListItem,
    listItemButton,
    addServiceButton,
    parentBoxList,
    parentBoxMeta,
    checkBoxRadioLabel,
    checkBoxRadioListTitle,
    serviceGroupDialogButton,
    activeServiceGroup,
    activeServiceGroupAppointment,
    deactiveServiceGroup,
    deactiveServiceGroupAppointment,
    dialogBoxWidth,
    dialogBoxMaxWidth,
    dialogBoxPaperProps,
    serviceManagerMidSection,
    serviceGroupAddButton,
    checkBoxMeta,
    serviceAvailablityData,
    serviceAvailablitySelect,
    availabilityDrop,
    taxGroupIdStyle,
    locationTaxDataStyle,
    priceStyle,
    priceStyleTypography,
    priceStyleTypographyDoller,
    stdAvailablityData,
    StyleTypographyDoller,
    tabStyle,
    centerAlign,
    tableHead,
    locationDefaultHeader,
    groupServiceName,
    groupServiceDesc,
    groupServiceChip,
    createServiceHeaderBox,
    createServiceTitle,
    createServiceDivider,
    createServiceClose,
    createServiceIconClose,
    selectedGroupText,
    unSelectedGroupText,
    selectedGroupEditIcon,
    transparentHover,
    awesomeText,
    creationServiceText,
    newRecordSuccess,
    newRecordDetails,
    successDialogServices,
    successDialogServicesWidth
  };
};

export default ServiceStyles;
