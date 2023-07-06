import find from "lodash.find";
import { PayPerEventIcon, CyclingBookableIcon, SecurityIcon } from "@assets/images";
import EventNoteIcon from '@mui/icons-material/EventNote';
// FOR GETTING THE MENU PERMISSION FLAG
const getPermissionFlag = (userPermissions = [], menuPermissions) => {
  // USER PERMISSIONS -> LOGGED IN USER PERMISSONS
  // MENU PERMISSIONS -> MENU DETAILS OF PERMISSIONS
  const allPermissions = [];
  const uniQuePermissions = [];
  let hasMenuAccess = false;
  userPermissions &&
    userPermissions.length &&
    userPermissions.forEach((permission) => {
      allPermissions.push(...permission.Role.permissions);
    });
  allPermissions &&
    allPermissions.length &&
    allPermissions.forEach((data) => {
      if (uniQuePermissions?.indexOf(data?.permissionId) === -1) {
        uniQuePermissions.push(data?.permissionId);
      }
    });
  if (menuPermissions?.permissions?.length) {
    if (menuPermissions?.requiresAll) {
      hasMenuAccess = menuPermissions?.permissions?.every((item) => uniQuePermissions?.includes(item));
    } else {
      hasMenuAccess = menuPermissions?.permissions?.some((item) => uniQuePermissions?.includes(item));
    }
  }
  return hasMenuAccess;
};

// FOR SIDE NAV MENUS BASED ON USER PERMISSIONS
export const MENU_LIST = (userPermissions) => {
  const menusData = process.env.LEFT_MENU_PERMISSIONS;
  const permissions = (menusData && menusData.length && JSON.parse(menusData)) || [];
  const menuPermissions = (menuName) => {
    return find(permissions, { menu: menuName });
  };
  const menuData = [
    {
      menu: {
        id: "member",
        name: "Members",
        route: "/members",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Members")),
        menu_icon: PayPerEventIcon
      },
      submenu: [
        {
          name: "Register Member",
          route: "/members/register-member",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Register Member"))
        }
      ]
    },

    {
      menu: {
        id: "member",
        name: "Employees",
        route: "/employees",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Employees")),
        menu_icon: PayPerEventIcon
      },
      submenu: [
        {
          name: "Employee List",
          route: "/employees/employeeList",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Employees List"))
        },
        {
          name: "Register Employee",
          route: "/employees/create",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Employees List"))
        }
      ]
    },
    {
      menu: {
        id: "calendar",
        name: "Calendar",
        route: "/calendar",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Calendar")),
        menu_icon: PayPerEventIcon
      },
      submenu: [
        {
          name: "Calendar",
          route: "/calendar/calendarView",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Calendar"))
        }
      ]
    },
    {
      menu: {
        id: "events",
        name: "Event Types",
        route: "/events",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Calendar")),
        menu_icon: PayPerEventIcon
      },
      submenu: [
        {
          name: "Event Types",
          route: "/events/eventTypes",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Calendar"))
        }
      ]
    },
    {
      menu: {
        id: "cyclingbookable",
        name: "Cycling & Bookable Classes",
        route: "/studio-cycling",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Cycling & Bookable Classes")),
        menu_icon: CyclingBookableIcon
      },
      submenu: [
        {
          name: "Print Class Sign Up Sheet",
          route: "/studio-cycling/print-class-signup-sheet",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Print Class Sign Up Sheet"))
        },
        {
          name: "Manage Booking",
          route: "/studio-cycling/manage-booking",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Manage Booking"))
        },
        {
          name: "Update Equipment Info",
          route: "/studio-cycling/update-equipment-info",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Update Equipment Info"))
        },
        {
          name: "Studio Layout",
          route: "/studio-cycling/studio-layout",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Studio Layout"))
        },
        {
          name: "Booking & Penalty Report",
          route: "/studio-cycling/booking-penalty-report",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Booking & Penalty Report"))
        }
      ]
    },

    {
      menu: {
        id: "securities",
        name: "Securities",
        route: "/securities",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Securities")),
        menu_icon: SecurityIcon
      },
      submenu: [
        {
          name: "Users ",
          route: "/securities/users",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Admin User Access"))
        },
        {
          name: "Admin User Access",
          route: "/securities/usersAccess",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Admin User Access"))
        },
        {
          name: "Roles",
          route: "/securities/roles",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Roles"))
        },
        {
          name: "Permissions",
          route: "/securities/permissions",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Permissions"))
        },
        {
          name: "Admin User Booking Report",
          route: "/securities/admin-user-booking-report",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Admin User Booking Report"))
        }
      ]
    },

    {
      menu: {
        id: "sampleCrud",
        name: "Sample CRUD",
        route: "/sample-crud",
        hasPermission: getPermissionFlag(userPermissions, menuPermissions("Securities")),
        menu_icon: SecurityIcon
      },
      submenu: [
        {
          name: "Main List",
          route: "/sample-crud/main-list",
          hasPermission: getPermissionFlag(userPermissions, menuPermissions("Admin User Access"))
        }
      ]
    }
  ];
  return menuData;
};
