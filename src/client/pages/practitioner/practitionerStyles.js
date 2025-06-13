import theme from "../../theme";

export const styleData = {
  searchItems: {
    paddingLeft: "0",
    paddingRight: "0",
    marginLeft: "20px",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    width: "300px"
  },
  backButton: {
    color: "#84858F",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    textTransform: "capitalize",
    paddingBottom: "24px",
    "&:hover": {
      backgroundColor: "transparent"
    }
  },
  profileDataTitle: {
    fontSize: "12px",
    fontWeight: "700",
    cursor: "default"
  },
  dayoffPaper: {
    backgroundColor: (theme) => theme.palette.background.backgroundFilterList,
    padding: "0px 0px 0px 24px",
    width: "138px",
    marginBottom: "28px"
  },
  switchLabel: {
    color: "#44455D",
    fontSize: "13px",
    fontWeight: "600"
  },
  calendarBaseStyle: {
    bgcolor: (theme) => theme.palette.background.paper,
    borderRadius: "10px",
    width: "100%"
  },
  popOverButton: {
    p: 2,
    textTransform: "capitalize",
    fontWeight: "600",
    fontSize: "11px",
    color: (theme) => theme.palette.header.groupText,
    "&:hover": { backgroundColor: "transparent" }
  },
  availabilityStyles: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px"
  },
  availabilityButtonStyles: {
    display: "flex",
    justifyContent: "end",
    marginTop: "24px",
    marginBottom: "24px"
  },
  dayoffText: { color: (theme) => theme.palette.header.titleColor, fontWeight: "600", fontSize: "13px" },
  calendarnotesTitle: {
    fontWeight: "400",
    fontSize: "12px",
    color: (theme) => theme.palette.info.greyText,
    paddingRight: "12px"
  },
  calendarnotesSubtitle: {
    fontWeight: "500",
    fontSize: "12px",
    color: (theme) => theme.palette.info.darkBlue
  },
  customAvaiablityTitles: {
    color: (theme) => theme.palette.header.groupText,
    marginBottom: "24px",
    fontWeight: "700",
    fontSize: "14px"
  },
  profileDataLabel: {
    marginBottom: "6px",
    fontSize: { lg: "12px", md: "10px" },
    fontWeight: "400",
    color: (theme) => theme.palette.secondary.main
  },
  profileData: {
    marginBottom: "12px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.dark.main,
    overflowWrap: "break-word"
  },
  noDataText: { fontWeight: "bold", ml: "15px", p: 2 },
  dataGridHeightWidth: {
    width: "100%",
    flex: 1,
    minHeight: 0,
    display: 'flex',
    flexDirection: 'column'
  },
  checkBoxLabel: {
    fontWeight: "400",
    alignItems: "center",
    size: "12px",
    marginTop: "5px",
    color: (theme) => theme.palette.header.groupText,
    height: "16px"
  },
  checkBoxListTitle: {
    fontWeight: "700",
    alignItems: "center",
    size: "13px",
    lineHeight: "16px"
  },
  avatarStyle: {
    width: "55px",
    height: "55px",
    marginRight: { lg: "13px", md: "0" }
  },
  listStyle: {
    bgcolor: (theme) => theme.palette.background.default,
    paddingTop: "0px",
    paddingBottom: "0px"
  },
  listItem: {
    borderColor: (theme) => theme.palette.button.main,
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main
  },

  profileTabBox: {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    boxSizing: "border-box",
    height: "103px",
    border: "1px solid",
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px",
    marginBottom: "26px",
    cursor: "pointer"
  },
  profileTabBoxSelected: {
    backgroundColor: (theme) => theme.palette.primary.lightPurple,
    boxSizing: "border-box",
    height: "103px",
    border: "1px solid",
    borderColor: (theme) => theme.palette.primary.lightPurple,
    borderRadius: "8px",
    marginBottom: "26px",
    cursor: "pointer"
  },
  startTime: {
    width: {
      xxxl: "284px",
      xxl: "196px",
      xl: "175px",
      tripplelg: "166px",
      doublelg: "150px",
      lg: "144px",
      md: "130px",
      sm: "120px"
    },
    marginRight: "8px"
  },
  endTime: {
    width: {
      xxxl: "284px",
      xxl: "196px",
      xl: "175px",
      tripplelg: "166px",
      doublelg: "150px",
      lg: "144px",
      md: "130px",
      sm: "120px"
    },
    "& .MuiFormHelperText-root": {
      textAlign: "right",
      fontWeight: "400",
      fontSize: "12px",
      color: (theme) => theme.palette.header.titleColor
    }
  },
  successDialogDoneButton: {
    marginTop: "28px",
    marginBottom: "28px",
    fontWeight: "600",
    fontSize: "18px",
    color: "#232429"
  },
  dialogTypographyDateTime: {
    marginBottom: "16px",
    fontWeight: "600",
    fontSize: "14px",
    color: "#232429"
  },
  paperForDateCalender: {
    bgcolor: (theme) => theme.palette.background.paper,
    borderRadius: "10px",
    width: "100%"
  },

  datepickerStyle: {
    width: {
      xxxl: "284px",
      xxl: "196px",
      xl: "175px",
      tripplelg: "166px",
      doublelg: "150px",
      lg: "144px",
      md: "130px",
      sm: "120px"
    },
    marginRight: "10px",
    svg: { color: "#8C71DF" }
  },
  datepickerStyle2: {
    width: {
      xxxl: "284px",
      xxl: "196px",
      xl: "175px",
      tripplelg: "166px",
      doublelg: "150px",
      lg: "144px",
      md: "130px",
      sm: "120px"
    },
    svg: { color: "#8C71DF" }
  },
  switchStyle: {
    width: 50,
    marginRight: "12px"
  },
  deleteBox: {
    mt: 2,
    p: 2
  },
  badgeCircle: {
    "& .MuiBadge-anchorOriginBottomRightCircular": {
      right: "19px",
      height: "5px",
      minWidth: "5px"
    }
  },
  arrowIcon: { marginTop: "34px", color: (theme) => theme.palette.button.main },
  profileBox: { display: "flex", gap: "0.5rem", marginLeft: "20px", marginBottom: "5px", marginTop: "7px" },
  listHeaderBox: {
    display: "flex",
    justifyContent: "space-between",
    margin: "24px"
  },
  listTypography: {
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "700"
  },
  listBadge: { color: (theme) => theme.palette.secondary.grey, fontWeight: "400", fontSize: "12px" },
  textfieldBox: {
    display: "flex",
    justifyContent: "space-between",
    marginLeft: "24px",
    marginRight: "24px",
    marginBottom: "16px"
  },
  listPaper: {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    height: "80%",
    maxHeight: "100vh",
    overflowY: "auto",
    border: 1,
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px"
  },
  text_no_cursor: {
    cursor: "default"
  },
  dropdownBackground: {
    sx: { height: "45px" },
    MenuProps: {
      PaperProps: {
        style: {
          background: "#fff"
        }
      }
    }
  },
  eventDurationTest: {
    fontWeight: "bold",
    fontSize: "12px",
    lineHeight: "14px",
    textIndent: 0, // Adjust this value based on the desired leading
    color: "#44455D",
    marginTop: "8px"
  }
};
