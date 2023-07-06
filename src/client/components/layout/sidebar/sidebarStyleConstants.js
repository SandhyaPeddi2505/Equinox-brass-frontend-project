const SidebarStyleConstants = () => {
  const sidebarListItemMenu = {
    justifyContent: "center",
    color: (theme) => theme.palette.header.contrastText,
    fontWeight: "500",
    fontSize: "15px"
  };
  return { sidebarListItemMenu };
};

export default SidebarStyleConstants;
