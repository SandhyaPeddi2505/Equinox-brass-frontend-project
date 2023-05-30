export const getSelectedCountry = (countries, selectedCountryName) => {
  if (selectedCountryName) {
    const result =
      countries &&
      Object.values(countries).filter((con) => {
        if (con.name.toLowerCase().includes(selectedCountryName.toLowerCase())) {
          return con;
        }
      });
    return result;
  }
  return [{}];
};

export const getSelectedState = (states, selectedStateName) => {
  if (selectedStateName) {
    const result = Object.values(states).filter((st) => {
      if (st.name.toLowerCase().includes(selectedStateName.toLowerCase())) {
        return st;
      }
    });
    return result;
  }
  return [{}];
};
