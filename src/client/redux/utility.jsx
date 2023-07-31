import { sortBy } from "lodash";

export const getRoutes = (data) => {
  const allRoutes = [];
  data?.length &&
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

export const getAllServices = (data) => {
  const serviceGrps = [];
  const grpdata = data;
  grpdata.length > 0 &&
    grpdata.map((sg) => {
      const servicesData = [];
      sg?.services?.length > 0 &&
        sg?.services?.map((s) => {
          servicesData.push(s);
          s?.services?.length > 0 &&
            s?.services?.map((ss) => {
              servicesData.push(ss);
              ss?.services?.length > 0 &&
                ss?.services?.map((sss) => {
                  servicesData.push(sss);
                });
            });
        });
      serviceGrps.push({ ...sg, services: servicesData });
    });
  return serviceGrps;
};

export const getAllServicesList = (data) => {
  const allgroups = getAllServices(data);
  const allServices = [];
  allgroups.map((ag) => {
    ag?.services?.length > 0 && allServices.push(...ag.services);
  });
  return allServices;
};

export const sortMenus = (data) => {
  let sorted = [];
  console.log(data);
  if (data && data.menu && data.menu.length > 0) {
    sorted = sortBy(data?.menu, "menuOrder");
  }
  return { ...data, menu: sorted };
};
