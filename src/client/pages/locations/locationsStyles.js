export const styleData = {
  detailDataLable: {
    marginBottom: "6px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.secondary.main
  },
  detailData: {
    marginBottom: "12px",
    fontSize: "12px",
    fontWeight: "400",
    color: (theme) => theme.palette.dark.main
  },
  actionButtonGroup: {
    display: "flex",
    justifyContent: "right",
    gap: "3px",
    marginRight: "20px"
  },
  tableHead: {
    fontWeight: "700"
  },
  selectListItem: {
    PaperProps: { style: { background: "#fff", paddingTop: "12px", maxHeight: "30vh" } }
  },

  backgroundColor: {
    backgroundColor: (theme) => theme.palette.primary.contrastText
  },
  boxDialog: {
    border: "1px solid #EEE",
    borderRadius: "10px",
    m: 2
  },
  dialogTitle: {
    fontSize: "16px",
    fontWeight: "bold",
    color: (theme) => theme.palette.header.titleColor
  },

  buttonClose: {
    left: "11px",
    color: (theme) => theme.palette.grey[500]
  },
  dividerStyle: {
    ml: 3,
    mr: 3,
    mb: 2
  }
};
