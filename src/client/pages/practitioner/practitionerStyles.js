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
    marginBottom: "15px"
  }
};
