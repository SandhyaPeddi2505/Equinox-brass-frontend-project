// App Config
module.exports = {
  MOCK_MODE: "success", // success | failure | false
  MOCK_RESPONSE_DELAY: 1, // (ms) // 1000
  REGEX: {
    NUMERIC: /\/([0-9]+)/,
    LEADING_SLASH: /^\/+/,
    ALL_SLASHES: /\//g
  },
  errorMessage: {
    Required: "This field is required",
    validEmail: "Please enter valid email.",
    validPassword: "Password must contain 1 number and be at least 6 characters long.",
    validLastName: "Please enter valid name."
  },
  successMessage: {
    userCreated: "User Created Successfully!",
    userUpdated: "User Updated Successfully!"
  },
  sampleCrudMssage: {
    memberSuccess: "Member Details Updated Successfully"
  },
  prefixes: [
    { key: "1", value: "mr", label: "Mr" },
    { key: "2", value: "mrs", label: "Mrs" },
    { key: "3", value: "ms", label: "Miss" }
  ],
  sampleCrudRoutes: {
    root: "/sample-crud/",
    mainPage: "/sample-crud/main-list",
    edit: "/sample-crud/edit/",
    details: "/sample-crud/details/",
    register: "/sample-crud/register"
  },
  eventTypesRoutes: {
    root: "/event-types/",
    mainPage: "/event-types/event-view",
    edit: "/event-types/edit/",
    details: "/event-types/details/",
    register: "/event-types/register"
  },
  REDUX_KEYS: {
    REDUX_AUTH: "eqx-aux",
    REGISTER_MEMBER: "registerMember",
    CYCLING_AND_BOOKING_COMMON: "cyc-book",
    PRINT_SIGNUP_CLASSES: "cyc-prt-cls",
    CYCLING_AND_BOOKING_MANAGE_BOOKING: "cyc-mb",
    CYCLING_AND_BOOKING_UPDATE_BOOKING_INFO: "cyc-ubi",
    CYCLING_AND_BOOKING_STUDIO_LAYOUT: "cyc-sl",
    SAMPLE_CRUD: "sampleCrud",
    CREATE_MEMBER: "createMember",
    SAMPLE_CRUD_Details: "sampleCrudDetails",
    UPDATE_MEMBER: "updateMember",
    USERS: "usersSlice"
  },
  ACTION_OPTIONS: {
    EDIT: "Edit",
    DELETE: "Delete",
    CREATE: "Create",
    PRINT: "Print",
    LOADING: "Loading"
  },
  STATES: {
    LOADING: "Loading"
  },
  genderConstants: {
    male: "Male",
    female: "Female"
  },
  constants: {
    memberId: "Member ID",
    barcode: "Barcode",
    email: "Email",
    name: "Name",
    securityid: "Security ID",
    available: "Available",
    unavailable: "Unavailable"
  },
  bookingReportConstants: {
    all: "All",
    attended: "Attended",
    penalties: "Penalties & Overriden"
  },
  thirtyMinPackSizeOptions: [
    { label: "0 Sessions - Off", value: "0" },
    { label: "1 Session", value: "1" },
    { label: "8 Sessions", value: "8" }
  ],
  sixtyMinPackSizeOptions: [
    { label: "0 Sessions - Off", value: "0" },
    { label: "1 Session", value: "1" },
    { label: "6 Sessions", value: "6" },
    { label: "12 Sessions", value: "12" },
    { label: "24 Sessions", value: "24" },
    { label: "48 Sessions", value: "48" }
  ],
  pilatesPrivatePackSizeOptions: [
    { label: "0 Sessions - Off", value: "0" },
    { label: "1 Session", value: "1" },
    { label: "6 Sessions", value: "6" },
    { label: "12 Sessions", value: "12" },
    { label: "24 Sessions", value: "24" },
    { label: "48 Sessions", value: "48" }
  ],
  duetSizePackOptions: [{ label: "0 Sessions - Off", value: "0" }],
  USER_STATUS: [
    { key: 0, value: "Active User" },
    { key: 1, value: "Locked By Admin" },
    { key: 2, value: "New Registration But Not Verified" },
    { key: 3, value: "Email Changed But Not Verified" },
    { key: 4, value: "Retry Count Exceeded" }
  ],
  MANAGE_BOOKING_MEMBER: {
    name: "Name",
    barcodeId: "Barcode ID",
    memberId: "Member ID",
    email: "Username/Email"
  },
  TimeZones: [
    { label: "Eastern Standard Time", value: "Eastern Standard Time" },
    { label: "GMT Standard Time", value: "GMT Standard Time" },
    { label: "Pacific Standard Time", value: "Pacific Standard Time" },
    { label: "Canada Central Standard Time", value: "Canada Central Standard Time" },
    { label: "Central Standard Time", value: "Central Standard Time" }
  ],
  CLASS_ATTENDED_STATUS: [
    { value: "Active", key: 0 },
    { value: "Attended", key: 1 },
    { value: "Cancelled", key: 2 },
    { value: "Penalty", key: 3 },
    { value: "Override", key: 4 },
    { value: "Penalty (Expired)", key: 5 }
  ],
  getActiveMenu: (location) => {
    const menuPathName = location?.pathname || "";
    const hasDynamicRoute = /([^/]*\/){3}/.test(menuPathName); // TRUE IF ROUTE HAS 3 / ELSE FALSE
    const lastIndex = hasDynamicRoute && menuPathName?.lastIndexOf("/"); // CHECKS LAST SLASH INDEX
    const activeMenu = lastIndex ? menuPathName?.substring(0, lastIndex) : location?.pathname;
    return activeMenu;
  }
};
