const HeaderStyleConstants = () => {
  const defaultSearchBoxStyle = {
    width: { lg: "40px", md: "40px", sm: "20px" },
    border: { sm: "none", md: "none", lg: "inherit" },
    ".MuiOutlinedInput-root": { padding: "0" },
    maxHeight: { lg: "40px", md: "40px", sm: "20px" }
  };
  const onClickSearchBoxStyle = {
    width: { lg: "376px", md: "200px", sm: "20px" },
    transition: "width 0.5s",
    border: { sm: "none", md: "none", lg: "inherit" },
    ".MuiOutlinedInput-root": { padding: "0" },
    maxHeight: { lg: "40px", md: "40px", sm: "20px" }
  };
  return { defaultSearchBoxStyle, onClickSearchBoxStyle };
};

export default HeaderStyleConstants;
