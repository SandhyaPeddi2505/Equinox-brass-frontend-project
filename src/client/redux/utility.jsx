export const getRoutes = (data) => {
  const allRoutes = [];
  data &&
    data.map((dt) => {
      allRoutes.push(dt.route);
      if (dt?.submenu?.length > 0) {
        dt?.submenu?.map((sub) => {
          allRoutes.push(sub.route);
        });
      }
    });
  return allRoutes;
};
