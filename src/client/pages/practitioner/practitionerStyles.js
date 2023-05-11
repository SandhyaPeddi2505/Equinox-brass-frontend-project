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
    lineHeight: "16px",
    marginTop: "5px",
    textEdge: "cap"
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
  startTime: {
    width: 140,
    marginRight: "12px"
  },
  endTime: {
    width: 140,
    marginRight: "12px",
    "& .MuiFormHelperText-root": {
      textAlign: "right"
    }
  },
  paperForDateCalender: {
    bgcolor: "#FAFAFA",
    borderRadius: "10px",
    width: "100%"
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
