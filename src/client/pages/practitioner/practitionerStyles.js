import theme from "../../theme";

export const styleData = {
  searchItems: {
    paddingLeft: "0",
    paddingRight: "0",
    marginLeft: "20px",
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    width: "300px"
  },
  profileDataTitle: {
    marginBottom: "12px",
    fontSize: "12px",
    fontWeight: "700"
  },
  dayoffPaper: {
    backgroundColor: (theme) => theme.palette.background.backgroundFilterList,
    padding: "11px 24px",
    width: "170px",
    marginBottom: "28px"
  },
  calendarBaseStyle: {
    bgcolor: "#FAFAFA",
    borderRadius: "10px",
    width: "100%"
  },
  availabilityStyles: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px"
  },
  availabilityButtonStyles: {
    display: "flex",
    justifyContent: "end",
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
    color: "#232429",
    marginBottom: "24px",
    fontWeight: "700",
    fontSize: "14px"
  },
  profileDataLabel: {
    marginBottom: "6px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.secondary.main
  },
  profileData: {
    marginBottom: "12px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.dark.main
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
    width: "60px",
    height: "55px",
    marginRight: "10px"
  },
  listStyle: { marginLeft: "8px", width: "320px" },
  listItem: {
    borderColor: (theme) => theme.palette.button.main,
    fontWeight: "600",
    color: (theme) => theme.palette.secondary.main
  },
  listItemButton: {
    borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)",
    "&:hover": {
      cursor: "pointer",
      color: (theme) => theme.palette.dark.main,
      backgroundColor: "transparent"
    }
  },
  profileTabBox: {
    backgroundColor: (theme) => theme.palette.primary.contrastText,
    boxSizing: "border-box",
    height: "103px",
    border: "1px solid",
    borderColor: (theme) => theme.palette.secondary.lightGrey,
    borderRadius: "8px",
    marginBottom: "26px"
  },
  profileTabBoxSelected:{
    backgroundColor: (theme) => theme.palette.primary.lightPurple,
    boxSizing: "border-box",
    height: "103px",
    border: "1px solid",
    borderColor: (theme) => theme.palette.primary.lightPurple,
    borderRadius: "8px",
    marginBottom: "26px"
  },
  startTime: {
    width: "140px",
    marginRight: "12px"
  },
  endTime: {
    width: "140px",
    marginRight: "12px",
    "& .MuiFormHelperText-root": {
      textAlign: "right",
      fontWeight: "400",
      fontSize: "12px",
      color: (theme) => theme.palette.header.titleColor
    }
  },
  paperForDateCalender: {
    bgcolor: "#FAFAFA",
    borderRadius: "10px",
    width: "100%"
  },
  datepickerStyle: {
    width: "220",
    marginRight: "12px",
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
      right: "19px"
    }
  }
};
