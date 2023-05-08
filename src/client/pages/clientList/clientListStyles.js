export const styledData = {
  memberChip: {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.success.vividCyan,
    border: 1,
    borderColor: (theme) => theme.palette.success.vividCyan,
    width: "100px"
  },
  nonMemberChip: {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.warning.orangeDelight,
    border: 1,
    borderColor: (theme) => theme.palette.warning.orangeDelight,
    width: "100px"
  },
  expiredChip: {
    backgroundColor: (theme) => theme.palette.error.contrastText,
    color: (theme) => theme.palette.error.lightRed,
    border: 1,
    borderColor: (theme) => theme.palette.error.lightRed,
    width: "100px"
  },
  tableHead: { fontWeight: "700" },
  tableBody: { color: "#737485", fontWeight: "500" }
};
