// App Config
module.exports = {
  MOCK_MODE: "success", // success | failure | false
  MOCK_RESPONSE_DELAY: 1, // (ms) // 1000
  REGEX: {
    ALPHABATES: /^[A-Za-z\s]*$/,
    NUMERIC: /\/([0-9]+)/,
    NUMERICVALUE: /^\d+(\.\d{0,2})?$/,
    LEADING_SLASH: /^\/+/,
    ALL_SLASHES: /\//g,
    EMAIL: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
    EMAILVALID: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
    ZIP_CODE: /^[A-Za-z0-9 ]{5,10}$/,
    NAME: /^[A-Za-z\s'-]*$/,
    PHONE_NUMBER:
      /^(?!0)(?=.{10,16}$)(?:\+?\d{0,2}\s?\(\d{3}\)\s?\d{3}[-.\s]?\d{3,4}|\+?\d{0,2}\s?\(\d{3}\)\s?\d{3}[-.\s]?\d{3,4}|\+?\d{0,2}\s?\d{2}\s?\d{4}[-.\s]?\d{3,4}|\d{2}\s?\d{3,4}\s?\d{3,4}|\d{3}\.\d{3}\.\d{3,4}|\(\d{3}\)\s?\d{3}[-.\s]?\d{3,4}|\d{3}[-.\s]?\d{3}[-.\s]?\d{3,4}|[1-9]{1}[0-9]{2}[0-9]{3}[0-9]{3,4}|\+?\d{0,2}\s?\d{3}[-.\s]?\d{3,4}[-.\s]?\d{3,4}|\+\d{0,2}\s?\d{2}\s?\d{3,4}[-]\d{3,4}|\+?\d{0,2}\s?\d{3}[-]\d{3}[-]\d{3,4})|^(?:\+?[1-9]{1}[0-9]{2}[0-9]{3}[0-9]{3,4})|\+?1\s?\(\d{3}\)\s?\d{3}[-]\d{4}$/,
    PHONE_NUMBER_UK: /^(?:\+?44\s?)?\d{3,4}\s?\d{7,8}$/,
    CLEANTEXTEDIOR: /<\/?[^>]+(>|$)/g,
    CUSTOM_GRATUITY: /^\d*\.?\d{0,2}$/,
    ONETOTHIRTYONE: /^(?:[1-9]|1\d|2[0-9]|3[0-1])$/,
    ONETONINTYNINE: /^(?:[1-9]|[1-9][0-9])$/,
    ONETOSIX: /^[1-6]$/,
    ONLY_ALPHABET: /^[A-Za-z]+$/,
    ONLY_NUMBER: /^[0-9]+$/
  },
  dayOfWeek: {
    MONDAY: "Monday",
    TUESDAY: "Tuesday",
    WEDNESDAY: "Wednesday",
    THRUSDAY: "Thursday",
    FRIDAY: "Friday",
    SATURDAY: "Saturday",
    SUNDAY: "Sunday"
  },
  days: [
    { value: 1, label: "Monday" },
    { value: 2, label: "Tuesday" },
    { value: 3, label: "Wednesday" },
    { value: 4, label: "Thursday" },
    { value: 5, label: "Friday" },
    { value: 6, label: "Saturday" },
    { value: 7, label: "Sunday" }
  ],
  calenderInverval: [
    { value: "Day", label: "Day" },
    { value: "Week", label: "Week" },
    { value: "Month", label: "Month" }
  ],
  week: [
    { value: 1, label: "First" },
    { value: 2, label: "Second" },
    { value: 3, label: "Third" },
    { value: 4, label: "Fourth" },
    { value: 5, label: "Last" }
  ],
  months: [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" }
  ],
  errorMessage: {
    Required: "This field is required",
    validText: "Please enter valid text",
    validEmail: "Please enter valid email address.",
    validPhoneNumber: "Please enter valid phone number.",
    validZipCode: "Please enter valid Zip Code.",
    validPassword: "Password must contain 1 number and be at least 6 characters long.",
    validLastName: "Please enter valid name.",
    selectGender: "Please select the gender.",
    notAvailable: "not available",
    emailExist: "Entered email is already exist.",
    selectReason: "Please Select the reason.",
    phoneNumberLength: "Phone number should have exactly 10 digits",
    phoneNumberLengthUK: "Phone number should have exactly 11 digits",
    maxLength: "Max length is 500 characters",
    anatomicalNotes: "Add at least one note to save.",
    mosoExternalIdRequired: "Moso External Id is required",
    mosoMinLength: "Moso External Id should be atleast 3 characters",
    ukgIdRequired: "UKG Id is required",
    ukgMinLength: "UKG Id should be atleast 3 characters"
  },
  successMessage: {
    userCreated: "User Created Successfully!",
    userUpdated: "User Updated Successfully!",
    locationCreated: "Location Created Successfully!",
    locationUpdated: "Location Updated Successfully!",
    locationDeleted: "Location Deleted Successfully!",
    userDeleted: "User Deleted Successfully!",
    avaiablityCreated: "Avaiablity Created Successfully",
    genericDelete: "Deleted Successfully!",
    employeeDetailsUpdate: "Employee Details Updated Successfully!",
    avaliablityCreated: "Availability Created Successfully",
    availabilityUpdated: "Availability Updated Successfully",
    paymentUpdated: "Payment Updated Successfully",
    roleAssignMessage: "No role assigned to location, Please assign at least one role to location",
    defaultLocation: "Please select any one location as Default Location.",
    pausedAutoPurchaseJob: "Auto Purchase Job Paused Successfully!",
    resumedAutoPurchaseJob: "Auto Purchase Job Resumed Successfully!"
  },
  sampleCrudMssage: {
    memberSuccess: "Member Details Updated Successfully"
  },
  prefixes: [
    { key: "1", value: "mr", label: "Mr" },
    { key: "2", value: "mrs", label: "Mrs" },
    { key: "3", value: "ms", label: "Miss" }
  ],
  genders: [
    { key: "1", value: "male", label: "Male" },
    { key: "2", value: "female", label: "Female" },
    { key: "3", value: "other", label: "Other" }
  ],
  clientGenders: [
    { key: "1", value: "male", label: "Male" },
    { key: "2", value: "female", label: "Female" },
    { key: "3", value: "non binary", label: "Non Binary" }
  ],
  FilterAllTypes: [
    { id: 0, name: "All Notes" },
    { id: 1, name: "SOAP Notes" },
    { id: 2, name: "General Notes" }
  ],
  NOTE_TYPES: {
    GENERAL: "General Notes",
    SOAP: "SOAP Notes"
  },
  TaxGroup: [
    {
      id: 1,
      name: "CA Tax"
    },
    {
      id: 2,
      name: "DC TAX"
    },
    {
      id: 3,
      name: "No Tax"
    },
    {
      id: 4,
      name: "NY Sales Tax"
    }
  ],
  sampleCrudRoutes: {
    root: "/sample-crud/",
    mainPage: "/sample-crud/main-list",
    edit: "/sample-crud/edit/",
    details: "/sample-crud/details/",
    register: "/sample-crud/register"
  },
  recursiveOptions: {
    REPEAT_ON: "repeat_on",
    WORK_WEEK: "work_week",
    REPEAT_DAILY: "repeat_daily"
  },
  practitioner: {
    list: "/practitioner",
    details: "/practitioner/details"
  },
  eventTypesRoutes: {
    root: "/event-types/",
    mainPage: "/event-types/event-view",
    edit: "/event-types/edit/",
    details: "/event-types/details/",
    register: "/event-types/register"
  },
  locationDefault: {
    AVAILABLE: "AVAILABLE",
    UNAVAILABLE: "UNAVAILABLE",
    SUCCESS_MESSAGE: "Record edited Successfully !",
    AVAILABILITY: "Availability"
  },
  DATE_CONFIG: {
    FORMAT: "MM/DD/yyyy",
    YEAR_FORMAT: "yyyy-MM-DD",
    DATE_FORMAT_DASH: "MM-DD-YYYY",
    DATE_FORMAT: "MM/DD/YYYY",
    DATE_FORMAR_SLASH: "DD/MM/YYYY",
    YEAR_DATE_FORMAT: "YYYY-MM-DD",
    DATE_TIME_FORMAT: "YYYY-MM-DDTHH:mm:ss.sss[Z]",
    DATE_DAY_FORMAT: "dddd",
    DATE_MONTH_FORMAT: "MMMM",
    DATE_YEAR_FORMAT: "yy",
    DATE_AND_MONTH_FORMAT: "DD MMM",
    DAY_MONTH_DATE_FORMAT: "ddd MMM DD",
    DATE_MONTH_YEAR_FORMAT: "D MMMM YYYY",
    TIME_FORMAT: "h:mm A",
    YEAR_DATE_FORMAT_SLASH: "YYYY/MM/DD",
    DAY_DATE_FORMAT: "ddd, DD MMMM YYYY",
    TIME_FORMAT_AM_PM: "hh:mm A",
    TIME_24_HRS: "HH:mm",
    HOUR_MINUTE: "HH:mm",
    HOUR_MINUTE_SECOND: "HH:mm:ss",
    ADD_MINUTES: "minutes",
    DATETIME_FORMAT: "YYYY-MM-DD HH:mm:ss.S",
    INVALID_DATE: "Invalid date",
    FULL_MONTH_FORMAT: "DD MMMM YYYY"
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
    USER_PERMISSIONS: "userPermissions",
    USER_ROLE_DATA: "userRolesData",
    USERS: "usersSlice",
    LOCATIONS: "locationsSlice",
    MASTER: "masterSlice",
    SERVICE_GROUP: "serviceGroupDetails",
    SERVICE_DETAILS: "serviceDetails",
    CUSTOM_AVAIABLITY: "customAvaiablity",
    STANDARD_AVAILABILITY: "standardAvailability",
    UNIVERSAL_CALENDAR: "universalCalendar",
    WAIVER_FORM: "waiverForm",
    SERVICES: "services",
    TECHNICIANS: "technicians",
    CLIENT_HISTORY: "clientHistorySlice",
    SERVICE_PACKAGE: "servicePackage",
    CLIENT_DETAILS: "clientDetails",
    AUTO_PURCHASE: "autoPurchase",
    CLIENT_PREFERENCE: "clientPreference",
    USERS_ROLES: "usersRolesSlice",
    NAVIGATIONS: "navigationMenus",
    APPOINTMENT: "appointment",
    DISCOUNT_CONFIG: "DiscountConfig"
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
    selectedSpaLocation: "selectedSpaLocation",
    memberId: "Member ID",
    barcode: "Barcode",
    email: "Email",
    name: "Name",
    securityid: "Security ID",
    available: "Available",
    unavailable: "Unavailable",
    error: "Error something went wrong",
    locationType: "Default Location",
    YEAR: "Year",
    MONTH: "Month",
    ONDAY: "OnDay",
    ONTHE: "OnThe",
    WEEK: "Week",
    DAY: "Day"
  },
  RoleDetails: {
    SPAMANAGER: "SPAMANAGER",
    ADMIN: "ADMIN",
    MANAGER: "MANAGER"
  },
  AllLocations: {
    ALLLOCATIONS: "All Locations",
    ALLLOCATION_ID: -99
  },
  Permission: {
    ViewSOAPnotes: "ViewSOAPNotes",
    ManageSOAPnotes: "ManageSOAPNotes",
    ViewNotes: "ViewNotes",
    ViewIntakeForm: "ViewIntakeForm",
    ManageEmployeeIDS: "ManageEmployeeIDS"
  },
  bookingReportConstants: {
    all: "All",
    attended: "Attended",
    penalties: "Penalties & Overriden"
  },
  serviceConstant: {
    all: "all"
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
  MEMBERSHIP_TYPE: {
    member: "Member",
    nonMember: "Non Member",
    expired: "Expired",
    employee: "Employee",
    cancelled: "Cancelled"
  },
  EVENT_TYPE_VALIDATION: {
    name: "Name is required",
    namePattern: "Invalid Name",
    displayName: "Display Name is required",
    displayNamePattern: "Invalid Display Name",
    basePrice: "Base Price is required",
    basePricePattern: "Enter inbetween (0-999)",
    basePriceMinLength: "Base Price must be at least 0",
    basePriceMaxLength: "Base Price cannot exceed 999",
    minClient: "Min Client is required",
    minClientPattern: "Enter inbetween (0-99)",
    minClientMinLength: "Min Client must be at least 0",
    minClientMaxLength: "Min Client cannot exceed 99",
    maxClient: "Max Client is required",
    maxClientPattern: "Enter inbetween (0-99)",
    maxClientMinLength: "Max Client must be at least 0",
    maxClientMaxLength: "Max Client must be at least 99",
    event_service_type: "Event Service Type is required",
    event_service_typePattern: "Invalid Event Service Type",
    eventCategory: "event Category is required",
    eventCategoryPattern: "Invalid Event Category",
    eventSubCategory: "Event SubCategory is required",
    eventSubCategoryPattern: "Invalid Event SubCategory",
    evetClassification: "Event Classification is required",
    evetClassificationPattern: "Invalid Event Classification",
    prepTime: "Preparation Time is required",
    prepTimePattern: "Enter inbetween (0-99)",
    prepTimeMinLength: "Preparation Time must be at least 1 ",
    prepTimetMaxLength: "Preparation Time cannot exceed 99 ",
    duration: "Duration is required",
    durationPattern: "Enter inbetween (0-99)",
    durationMinLength: "Duration must be at least 0 ",
    durationtMaxLength: "Duration cannot exceed 99 ",
    cleanUpTime: "Clean-up Time is required",
    cleanUpTimePattern: "Enter inbetween (0-99)",
    cleanUpTimeMinLength: "Clean-up Time must be at least 0 ",
    cleanUpTimetMaxLength: "Clean-up Time cannot exceed 99 ",
    instructions: "Instructions is required",
    instructionsMinLength: "Instructions must be at least 5 characters long ",
    instructionstMaxLength: "Instructions cannot exceed 100 characters ",
    remarks: "Remarks is required",
    remarksMinLength: "Remarks must be at least 5 characters long ",
    remarksMaxLength: "Remarks cannot exceed 100 characters",
    description: "Description is required",
    descriptionMinLength: "Description must be at least 10 characters long",
    descriptionMaxLength: "Description cannot exceed 200 characters"
  },
  DISCOUNT_VALIDATION: {
    mosoCodeRequired: "MoSo Code is required",
    mosoCodeMinLength: "MoSo Code must be at least 4 characters",
    mosoCodeMaxLength: "MoSo Code must be at most 30 characters",
    discountActiveRequired: "The discount must be Active to generate the link",
    promoCoderequired: "promoCode Code is required",
    promoCodeMinLength: "Promo Code must be at least 4 characters",
    promoCodeMaxLength: "Promo Code must be at most 30 characters",
    discountMessageRequired: "Discount Message is required",
    discountMessageMinLength: "Discount Message must be at least 4 characters",
    discountMessageMaxLength: "Discount Message must be at most 100 characters",
    bannerMessageRequired: "Banner Message is required",
    bannerMessageMinLength: "Banner Message must be at least 4 characters",
    bannerMessageMaxLength: "Banner Message must be at most 100 characters",
    maxUsesRequired: "Max Use is required",
    linkExpirationRequired: "Link Expiration Date is required",
    linkTypeIsRequired: "Link Type is required"
  },
  ADD_CLIENT_TYPE_VALIDATION: {
    firstName: "First Name is required",
    firstNamePattern: "Invalid First Name",
    minFirstNamePattern: "First Name must be at least 3 characters",
    maxFirstNamePattern: "First Name must not exceed 20 characters",
    lastName: "Last Name is required",
    lastNamePattern: "Last Name Invalid Name",
    minLastNamePattern: "Last Name must be at least 3 characters",
    maxLastNamePattern: "Last Name must not exceed 20 characters",
    defaultLocation: "Default Location is required",
    Gender: "Gender is required",
    birthDate: "Date of Birth is required",
    address: "Address is required",
    country: "Country is required",
    state: "State is required",
    city: "City is required",
    zip: "Zip is required",
    validPhoneNumber: "Please enter valid phone number.",
    phoneNumber: "Phone Number is required",
    emailPattern: "Invalid email address",
    email: "Email is required",
    alternateEmail: "Alternate Email is required",
    alternateSameEmail: "Alternate email cannot be the same as the existing email",
    alternateSamePhone: "Alternate phone cannot be the same as the existing phone",
    alternetPhoneNumber: "Alternet Phone Number is required",
    maxZipPattern: "Zip code must be in betwen 1 to 15",
    membered: "MEMBER",
    non_membered: "NON MEMBER",
    expeired: "EXPIRED"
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
  },
  CONSTANTS: {
    EDIT: "edit",
    DELETE: "delete"
  },
  CARD_TYPES: {
    VISA: "VISA",
    MASTER: "MASTERCARD",
    MC: "MC",
    DISCOVER: "DISCOVER",
    AMERICAN_EXPRESS: "AMERICANEXPRESS",
    AMEX: "AMEX",
    DINERS_CLUB: "DINERSCLUB",
    DINERS: "DINERS",
  },
  ERROR_STATUS_CODE: {
    CODE_400: 400,
    CODE_401: 401,
    CODE_500: 500
  },
  CLIENT_HISTORY: {
    SERVICE_PACKAGES: "Service package",
    SERVICE: "Sevice",
    PRODUCT: "Product"
  },
  TIME_FORMAT: {
    TIME: "hh:mm A",
    TIME_PATTERN: "HHmmss",
    MIN: "min"
  },
  SERVICE_TYPES: {
    ADDONS: "ADDON",
    REGULAR: "REGULAR"
  },
  PRACTITIONER_TYPES: {
    MALE_LABEL: "male",
    FEMALE_LABEL: "female",
    NON_BINARY_LABEL: "non_binary",
    MALE: "Male",
    FEMALE: "Female",
    NA: "Non-Binary",
    ANY: "any",
    REQUEST: "request"
  },
  APPOINTMENT_STATUS: {
    COMPLETED: "Completed",
    NO_SHOW: "No Show",
    SCHEDULED: "Scheduled",
    CANCELED: "Canceled",
    CHECKEDIN: "CheckedIn"
  },
  USER_APPROACH: {
    NEW: "NEW",
    EXISTING: "EXISTING"
  },
  GRATUITY: {
    CASH: "CASH",
    CUSTOM: "CUSTOM",
    CUSTOM_DOLLAR: "$",
    CUSTOM_PERCENTAGE: "%",
    PERCENT: "percent",
    DOLLAR: "dollar"
  },
  GRATUITY_TYPE: {
    CASH: 1,
    PERCENT: 2,
    DOLLAR: 3
  },
  CUSTOM_GRATUITY: [
    {
      key: "$",
      value: "dollar"
    },
    { key: "%", value: "percent" }
  ],
  ANY_PRACTITIONER_IDS: [
    { name: "Female", id: "-1" },
    { name: "Male", id: "-2" },
    { name: "Non-Binary", id: "-3" }
  ],
  API_RESPONSE_TYPE: {
    USER_DETAILS_REJECTED: "userDetails/rejected",
    USER_DETAILS_PENDING: "userDetails/pending",
    NAVIGATIONS_REJECTED: "navigations/rejected",
    NAVIGATIONS_PENDING: "navigations/pending"
  },
  APPOINTMENT_SORTING: [
    { id: 1, name: "Name" },
    { id: 3, name: "Most Active Appointments" }
  ],
  GENDERS: [
    { id: "Male", name: "Male" },
    { id: "Female", name: "Female" },
    { id: "Non-Binary", name: "Non-Binary" }
  ],
  PRACTITIONER_GENDER: [
    { id: "Male", name: "Male" },
    { id: "Female", name: "Female" },
    { id: "Non-Binary", name: "Non-Binary" }
  ],
  RECURRING_TYPES: {
    MONTH: "Month",
    WEEK: "Week",
    DAY: "Day"
  },
  PERMISSIONS: {
    ManageSOAPnotes: 11,
    ManageClient: 12,
    ManageRolesandPermissions: 13,
    CreateNotes: 15,
    ManagePractitioner: 16,
    RescheduleBooking: 9,
    CancelBooking: 9,
    ManageUsers: 3,
    ViewNotes: 6,
    ManageServices: 7,
    ManageLocations: 8,
    ManageBookings: 9,
    ViewSOAPnotes: 10,
    ManageSKULocations: 17,
    ManageLateCancellation: 18,
    MarkAsPaid: 39
  },
  APPOINTMENT_CONSTANSTS: {
    SERVICEGROUP_NAME: "serviceGroupName",
    EMPLOYEE_NAME: "employeeName",
    SLOT_COMPARISION_DATA: ["startTime", "endTime", "employeeId"],
    TIME_SLOT_INTERVAL: 15
  },
  EVENTINSTANCESTATUS: {
    SCHEDULED: "Scheduled",
    CHECKEDIN: "CheckedIn",
    COMPLETED: "Completed",
    CANCELED: "Canceled",
    LATECANCELWITHPENALTY: "LateCancelledWithPenalty",
    LATECANCELWITHOUTPENALTY: "LateCancelledWithoutPenalty"
  },
  DURATIONS: {
    0: { id: 0, duration: 24, unit: "hr", displayText: "All Day" },
    1: { id: 1, duration: 30, unit: "min", displayText: "30 Min" },
    2: { id: 2, duration: 60, unit: "min", displayText: "1 Hr" },
    3: { id: 3, duration: 0, unit: "", displayText: "Custom" }
  },
  OTHER_MEETINGS: [
    { id: 1, name: "Meal Break" },
    { id: 2, name: "Team Meeting" },
    { id: 3, name: "Personal Engagements" }
  ],
  GRATUITY_PERCENTAGES: [15, 18, 20],
  DEFAULT_GRATUITY_PERCENTAGE: 20,
  TIME_UNITS: {
    MIN: "min",
    M: "m",
    SEC: "sec"
  },
  CALCULATION_UNITS: {
    PERCENT: "%",
    DOLLAR: "$"
  },

  COUNTRY_CODES_FOR_CURRENCY: {
    UK: "GBP",
    IN: "INR",
    US: "USD",
    CA: "CAD"
  },
  COUNTRY_NAMES: {
    US: "US"
  },
  COOKIE: {
    PAYMENT_ADD_CARD: {
      CONFIRM_MSG: {
        KEY: "AddCardConfirmMessage",
        VALUE: ""
      },
      SOURCE: {
        KEY: "source",
        VALUE: "spaApp"
      },
      PRODUCT_TOKEN: {
        KEY: "productToken",
        VALUE: ""
      },
      REFERRER: {
        KEY: "referrer",
        VALUE: "/appointment"
      },
      USERINFO: {
        KEY: "userInfo",
        VALUE: ""
      }
    },
    CLIENT_ADD_CARD: {
      CONFIRM_MSG: {
        KEY: "AddCardConfirmMessage",
        VALUE: ""
      },
      SOURCE: {
        KEY: "source",
        VALUE: "spaApp"
      },
      PRODUCT_TOKEN: {
        KEY: "productToken",
        VALUE: ""
      },
      REFERRER: {
        KEY: "referrer",
        VALUE: "/client/details/"
      }
    }
  },
  DELAY: {
    PAYMENT_ADD_CARD: 3 * 60 * 1000,
    CLIENT_ADD_CARD: 3 * 60 * 1000
  },
  STATUS_CHECKS: {
    SUCCESS: "success",
    FAILED: "failed",
    FAIL: "fail",
    ERROR: "error",
    WARNING: "warning"
  },
  RECURRING_TYPES_V2: {
    DAILY: "DAILY",
    WEEKLY: "WEEKLY",
    DATE_OF_MONTH: "DATE OF MONTH",
    DAY_OF_MONTH: "DAY OF MONTH"
  },
  RECURRING_TYPES_V2_ENUM: {
    DAILY: 1,
    WEEKLY: 2,
    DATE_OF_MONTH: 3,
    DAY_OF_MONTH: 4
  },
  LICENCE: [
    { id: "LE", name: "LE" },
    { id: "LMT", name: "LMT" },
    { id: "D", name: "D" },
    { id: "WS", name: "WS" },
    { id: "ST", name: "ST" },
    { id: "RMT", name: "RMT" },
    { id: "BW", name: "BW" },
    { id: "CMT", name: "CMT" }
  ],
  // sunday as 1
  RECURRENT_WEEK_VALUES: { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 1 },
  // monday as 1
  ACTUAL_WEEK_VALUES: { 1: 7, 2: 3, 3: 2, 4: 3, 5: 6, 6: 5, 7: 1 },
  PREFERENCES: {
    PRACTITIONER: "PRACTITIONER",
    GENDER: "GENDER",
    male: "Male",
    female: "Female",
    non_binary: "Non-Binary"
  },
  CALENDER_VIEWS: {
    DAY: "day",
    WEEK: "week"
  },
  COUNTRY_CODES: {
    US: 1,
    UK: 5,
    CA: 6
  },
  APT_DETAILS: {
    SERVICE: "service",
    TOTAL_COUNT: "totalCount"
  },
  COUNTRY_DATE_FORMAT: {
    US: {
      format1: "MM/DD/YYYY",
      format2: "MMM DD YYYY",
      mui_format1: "MM/dd/yyyy" // this mui will be use to apply the format to the mui form controll
    },
    UK: {
      format1: "DD/MM/YYYY",
      format2: "DD MMM YYYY",
      mui_format1: "dd/MM/yyyy" // this mui will be use to apply the format to the mui form controll
    }
  },
  SESSION_EXPIRED: "User session expired, Please sign in to continue",
  CALENDAR_TIMINGS: {
    MIN: new Date(0, 0, 0, 5, 0, 0),
    MAX: new Date(0, 0, 0, 23, 0, 0),
    START_TIME: 5,
    END_TIME: 22,
    END_TIME_FOR_SLOTS: 23
  },
  MSAL_STATIC_TOKENS: {
    DEV: "eyJodHRwczovL2VxdWlub3guY29tL3Byb3BlcnRpZXMiOnsiZW1haWwiOiIxMTM4NzgzQGVxdWlub3guY29tIiwiZXF1aW5veE1lbWJlcklkIjoiMjExMDA0MDQ5OCIsImVxdWlub3hVc2VySWQiOjExMzg3ODMsImVxdWlub3hUcmFja2luZ0lkIjoiNDE0RjcxM0JGNTJENEMyNkExQTQxMjRBMzhEODY4MTUiLCJjbGllbnRJZCI6InBvc3RtYW4tY29sbGVjdGlvbiIsImVxdWlub3hQbHVzSWQiOiI4NDNmNzE5Ny0xYzliLTQyOTUtOTdlMC03N2VjODc3YjM4MDYiLCJicmFuZHMiOnsiZXF1aW5veCI6IjIxMTAwNDA0OTgifSwic3Vic2NyaXB0aW9uQWN0aXZlIjp0cnVlLCJzdWJzY3JpcHRpb25UeXBlIjoicHJpbWFyeSIsInN1YnNjcmlwdGlvblNvdXJjZSI6InN1YnNjcmlwdGlvbiIsImVwIjoiMjUwMDEiLCJldCI6bnVsbCwiZWEiOnRydWUsImVjIjoidXMiLCJlbWFpbFZlcmlmaWVkIjp0cnVlfSwiZ2l2ZW5fbmFtZSI6IjExMzg3ODNfRk4iLCJmYW1pbHlfbmFtZSI6IjExMzg3ODNfTE4iLCJuaWNrbmFtZSI6IjExMzg3ODMiLCJuYW1lIjoiMTEzODc4M0BlcXVpbm94LmNvbSIsInBpY3R1cmUiOiJodHRwczovL3MuZ3JhdmF0YXIuY29tL2F2YXRhci81ODAwNjVjOWQzNjU0MzdjZjE0MjNmZjRkMmRhNWI5NT9zPTQ4MCZyPXBnJmQ9aHR0cHMlM0ElMkYlMkZjZG4uYXV0aDAuY29tJTJGYXZhdGFycyUyRjExLnBuZyIsInVwZGF0ZWRfYXQiOiIyMDIzLTEwLTA1VDA4OjIxOjEyLjQ3MloiLCJ.XaI-4RoiiCkb0EitFf4sOlTpVBqni0j3bzFjx23XVup8qyGkKk6mAWnDO7DeMf775ZFtHJWwJKNB9SGUjTMLordLu6fkKbgyw9qA7MWeP6i9dJwuNLjSTfFnAQiyH_-doozufOMaVV49KhxQ2YoZ7TbYmvWMIpLBhBcCxJ8ZdDfG8D2jj5UYweNlbWwyZ7OWwKcUT0uQLMG9KbFAfm3Co2W2zmcxlS8fH3ZIYL-s5mlVCZ1rXq8KpBsMUsgLb1xkFFEaKRTofDryn0tHOwrg7hwnJETqXVqyE0_eOj1d7MZiGPbfX0Yqv5HBtfGphLQ1831NpG4Wr5V8k2TlFNCVWA",
    STAG: "eyJodHRwczovL2VxdWlub3guY29tL3Byb3BlcnRpZXMiOnsiZW1haWwiOiIxMTM4NzgzQGVxdWlub3guY29tIiwiZXF1aW5veE1lbWJlcklkIjoiMjExMDA0MDQ5OCIsImVxdWlub3hVc2VySWQiOjExMzg3ODMsImVxdWlub3hUcmFja2luZ0lkIjoiNDE0RjcxM0JGNTJENEMyNkExQTQxMjRBMzhEODY4MTUiLCJjbGllbnRJZCI6InBvc3RtYW4tY29sbGVjdGlvbiIsImVxdWlub3hQbHVzSWQiOiI4NDNmNzE5Ny0xYzliLTQyOTUtOTdlMC03N2VjODc3YjM4MDYiLCJicmFuZHMiOnsiZXF1aW5veCI6IjIxMTAwNDA0OTgifSwic3Vic2NyaXB0aW9uQWN0aXZlIjp0cnVlLCJzdWJzY3JpcHRpb25UeXBlIjoicHJpbWFyeSIsInN1YnNjcmlwdGlvblNvdXJjZSI6InN1YnNjcmlwdGlvbiIsImVwIjoiMjUwMDEiLCJldCI6bnVsbCwiZWEiOnRydWUsImVjIjoidXMiLCJlbWFpbFZlcmlmaWVkIjp0cnVlfSwiZ2l2ZW5fbmFtZSI6IjExMzg3ODNfRk4iLCJmYW1pbHlfbmFtZSI6IjExMzg3ODNfTE4iLCJuaWNrbmFtZSI6IjExMzg3ODMiLCJuYW1lIjoiMTEzODc4M0BlcXVpbm94LmNvbSIsInBpY3R1cmUiOiJodHRwczovL3MuZ3JhdmF0YXIuY29tL2F2YXRhci81ODAwNjVjOWQzNjU0MzdjZjE0MjNmZjRkMmRhNWI5NT9zPTQ4MCZyPXBnJmQ9aHR0cHMlM0ElMkYlMkZjZG4uYXV0aDAuY29tJTJGYXZhdGFycyUyRjExLnBuZyIsInVwZGF0ZWRfYXQiOiIyMDIzLTEwLTA1VDA4OjIxOjEyLjQ3MloiLCJ.XaI-4RoiiCkb0EitFf4sOlTpVBqni0j3bzFjx23XVup8qyGkKk6mAWnDO7DeMf775ZFtHJWwJKNB9SGUjTMLordLu6fkKbgyw9qA7MWeP6i9dJwuNLjSTfFnAQiyH_-doozufOMaVV49KhxQ2YoZ7TbYmvWMIpLBhBcCxJ8ZdDfG8D2jj5UYweNlbWwyZ7OWwKcUT0uQLMG9KbFAfm3Co2W2zmcxlS8fH3ZIYL-s5mlVCZ1rXq8KpBsMUsgLb1xkFFEaKRTofDryn0tHOwrg7hwnJETqXVqyE0_eOj1d7MZiGPbfX0Yqv5HBtfGphLQ1831NpG4Wr5V8k2TlFNCVWA",
    PROD: "2NfMym7tYRXhKQq34HPrwUpLaZ0Bs1DdzSgCOv5xNjb8FVl9okh6uTM2AJXeGyWn4VqB0M5L9hNc6dHvAG8Ys3z4Z7RbEqJpUwiyFrKSf1tmPQ2xng0uVdXaLeGJhWz9YNHcBmb0L2X1pTQxjVh74r3DgMfnUOsGEA65yoZjItkdKPYWl2czRFqShnvexJBa9wH8m7v3i4CuMSbN1LXjz2WfPqAet6RGo8VlyKxT0rpQYHZJEdD5hnCwL3B7UoM9ksFga6jZX8tNcYmbqVv4e2uLk5yPGFTr9dH1oE3jAtgRpW7QXzK0fnsOiCY6uMlJ8BaZ2Vwx1D9qhS5b4LvT3GkeoyENc7rUAHm0nWpgfX2Yz6LZ9Fhs4Mv3JKidq1xR8w0t7BNlGoQ5D2UecpVyWfHa9zCk4OJ0Xm8PSrbL61TndRjY7EZWgKXoUq5FhC3v2mV8ApbZrMytNlwGDJ4kQ0sx1oHc7S9afz3BNPeURiM6jV2XKWpY5dG0g8uCqnyLbT4rF9Z1NhsxEJ7o3kPwUm6DaRiMt5L2WlqHXj0O9zY8vpCeKfSB4Xn7dVAugy1GT3Qo5mbrcE6Zl2whPNFJtM9k4xvDs7La8yRYfz0qXp1UjgWdHnoKc2VQT5m3b6SlE4FZRwxX9y7JhNpU8O0d1tkGaqB5zCv2efrYSsDHi6WjMo3LPl9RmXbF8y4nZqG0cT7d2uVh5J1vKxEfrQm9pY6Swo3zH8NlC4BD0J7UqFt2gZe1VyMPx5Rj9Ln8WkaQyXb46sHvT0EG3ocM2SzdJpUf1N9Aqyw7lVXRh5K4nFb0i83eTZm6oQ2jDCgUrYxW9vkHpX5l7n4t2sGqbJ0FczdO8VymhA3ME1RKUf6w9jY2XnT7bC5oZlvqsLp0Hc4rQ3dN1aS8WBmX6gEy7k2P5oTZVf9jMwQLbR1DUx8HcsJz4Kn3YptA0vqGhiN6X9uV5e2mS7OZoFl1kj3dCbTyqYxR4Wp8n0GfE9XsKJh6zVr2UwL7m1atNY3P5dQk8b0Z4vFoCRqUjS9h6X2g7OLnMz5pyNB1V3cawJlfY8kQDx0t4rZPoUHmT2Gb9d6vAqY7WjKpF1nXo3LCz4M2Vb5EHy9QrSt0fuN8RwKjD1pGxa7Z3LqvB5c6yE2NodYH8hXkJ0UmtF9rGP4iAwzSb6Ml1CnTq7XeD5y2oRf9pZ3VNhK0u4WB8jY1Evr2tgxM7oXc5aN9LdS6fJz3VyK4R0Ub8wQhTe2po1nG9m",
    TOKEN:
      "eyJodHRwczovL2VxdWlub3guY29tL3Byb3BlcnRpZXMiOnsiZW1haWwiOiIxMTM4NzgzQGVxdWlub3guY29tIiwiZXF1aW5veE1lbWJlcklkIjoiMjExMDA0MDQ5OCIsImVxdWlub3hVc2VySWQiOjExMzg3ODMsImVxdWlub3hUcmFja2luZ0lkIjoiNDE0RjcxM0JGNTJENEMyNkExQTQxMjRBMzhEODY4MTUiLCJjbGllbnRJZCI6InBvc3RtYW4tY29sbGVjdGlvbiIsImVxdWlub3hQbHVzSWQiOiI4NDNmNzE5Ny0xYzliLTQyOTUtOTdlMC03N2VjODc3YjM4MDYiLCJicmFuZHMiOnsiZXF1aW5veCI6IjIxMTAwNDA0OTgifSwic3Vic2NyaXB0aW9uQWN0aXZlIjp0cnVlLCJzdWJzY3JpcHRpb25UeXBlIjoicHJpbWFyeSIsInN1YnNjcmlwdGlvblNvdXJjZSI6InN1YnNjcmlwdGlvbiIsImVwIjoiMjUwMDEiLCJldCI6bnVsbCwiZWEiOnRydWUsImVjIjoidXMiLCJlbWFpbFZlcmlmaWVkIjp0cnVlfSwiZ2l2ZW5fbmFtZSI6IjExMzg3ODNfRk4iLCJmYW1pbHlfbmFtZSI6IjExMzg3ODNfTE4iLCJuaWNrbmFtZSI6IjExMzg3ODMiLCJuYW1lIjoiMTEzODc4M0BlcXVpbm94LmNvbSIsInBpY3R1cmUiOiJodHRwczovL3MuZ3JhdmF0YXIuY29tL2F2YXRhci81ODAwNjVjOWQzNjU0MzdjZjE0MjNmZjRkMmRhNWI5NT9zPTQ4MCZyPXBnJmQ9aHR0cHMlM0ElMkYlMkZjZG4uYXV0aDAuY29tJTJGYXZhdGFycyUyRjExLnBuZyIsInVwZGF0ZWRfYXQiOiIyMDIzLTEwLTA1VDA4OjIxOjEyLjQ3MloiLCJ.XaI-4RoiiCkb0EitFf4sOlTpVBqni0j3bzFjx23XVup8qyGkKk6mAWnDO7DeMf775ZFtHJWwJKNB9SGUjTMLordLu6fkKbgyw9qA7MWeP6i9dJwuNLjSTfFnAQiyH_-doozufOMaVV49KhxQ2YoZ7TbYmvWMIpLBhBcCxJ8ZdDfG8D2jj5UYweNlbWwyZ7OWwKcUT0uQLMG9KbFAfm3Co2W2zmcxlS8fH3ZIYL-s5mlVCZ1rXq8KpBsMUsgLb1xkFFEaKRTofDryn0tHOwrg7hwnJETqXVqyE0_eOj1d7MZiGPbfX0Yqv5HBtfGphLQ1831NpG4Wr5V8k2TlFNCVWA"
  },
  DISCOUNT_LINK: {
    DEV: "https://spamember.develop.equinox.com/?codeId=",
    STAG: "https://spamember.staging.equinox.com/?codeId=",
    PROD: "https://equinox-spa.com/?codeId="
  },
  WAIVER_LINK: {
    DEV: "https://spamember.develop.equinox.com/",
    STAG: "https://spamember.staging.equinox.com/",
    PROD: "https://equinox-spa.com/"
  }
};
