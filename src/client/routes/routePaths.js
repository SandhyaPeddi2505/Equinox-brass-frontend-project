export const rootPath = "/";
export const pageNotFound = "/404";
export const homePath = "/home";

// MEMBER MENU
export const members = "/members";
export const searchMembers = `${members}/search-members`;
export const memberDetails = `${members}/search-members/:memberId`;
export const registerMember = `${members}/register-member`;

// EMPLOYEE MENU
export const employees = "/employees";
export const employeeList = `${employees}/employeeList`;
export const employeeCreate = `${employees}/create`;

// CYCLING & BOOKABLE CLASSES MENU
export const cyclingBookable = "/studio-cycling";
export const cbcPrintClassSignupSheet = `${cyclingBookable}/print-class-signup-sheet`;
export const cbcManageBooking = `${cyclingBookable}/manage-booking`;
export const cbcUpdateEquipmentInfo = `${cyclingBookable}/update-equipment-info`;
export const cbcStudioLayout = `${cyclingBookable}/studio-layout`;
export const cbcBookingPenaltyReport = `${cyclingBookable}/booking-penalty-report`;

// BOOK A VISIT MENU
export const bookAvisit = "/book-a-visit";
export const bavUpdateSlot = `${bookAvisit}/update-slot`;
export const bavManageBooking = `${bookAvisit}/manage-booking`;
export const bavUpdateBulkCapacity = `${bookAvisit}/update-bulk-capacity`;

// SECURITIES MENU
export const securities = "/securities";
export const secUsers = `${securities}/users`;
export const secUsersAccess = `${securities}/usersAccess`;
export const secRoles = `${securities}/roles`;
export const secPermissions = `${securities}/permissions`;
export const secAdminUserBookingReport = `${securities}/admin-user-booking-report`;

// ANCILLARY MENU
export const ancillary = "/trainer";
export const ancSearchPt = `${ancillary}/find-trainer`;
export const ancSearchPilates = `${ancillary}/find-trainer-pilates`;
export const ancKidsClubStaff = `${ancillary}/find-kids-club-staff`;

// PAY PER EVENT MENU
export const payPerEvent = "/pay-per-event";
export const ppeEventInfo = `${payPerEvent}/event-info`;
export const ppeSchedules = `${payPerEvent}/schedules`;
export const ppeInstructorInfo = `${payPerEvent}/instructor-info`;

// INCLUB AUDIO MENU
export const inClubAudio = "/in-club-audio";
export const icManageClubAudio = `${inClubAudio}/manage`;

// calendar
export const calendar = `/calendar`;
export const calendarView = `${calendar}/calendarView`;

// SAMPLE CRUD
export const sampleCrud = "/sample-crud";
export const sampleCrudList = `${sampleCrud}/main-list`;
export const sampleCrudListDetails = `${sampleCrud}/details/:detailsId`;
export const sampleCrudRegister = `${sampleCrud}/register`;
export const sampleCrudListEdit = `${sampleCrud}/edit/:details`;

// SAMPLE CRUD
export const selectChipsTmp = "/select-chips-tmp";
export const selectChipsTmpPage = "/select-chips-tmp/page";

// ROLES
export const roles = "/roles";
export const rolesMain = `${roles}/main`;

//  SERVICES
export const services = "/services";
// export const servicesMain = `${services}/main`;

// PRCTITIONER
export const practitioner = "/practitioner";
export const practitionerMain = `${practitioner}/details/:employeeId`;

// Client’s List
export const clientList = "/clientList";

// LOCATIONS
export const locations = "/locations";

// Users
export const users = `/users`;
export const usersMain = `${users}/main`;

// eventTypes
export const events = `/event-types`;
export const eventsView = `${events}/event-view`;
export const eventstDetails = `${events}/details/:detailsId`;

// TMP GROUPWISE CHECKBOXES
export const groupwiseCheckboxes = "/groupwiseCheckboxes";
