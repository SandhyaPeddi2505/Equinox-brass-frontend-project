const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./location.json");
const locationsManagement = require("./locations.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const standardAvailability = require("./standardAvailability.json");
const services = require("./services.json");
const clientDetails = require("./clientDetails.json");
const locationPost = require("./locationPost.json");
const locationTax = require("./locationTax.json");
const rolesData = require("./rolesData.json");
const permissions = require("./permissions.json");
const clientPreferences = require("./clientPreferences.json");
const servicePackages = require("./servicesPackages.json");
const master = require("./master.json");
const locationRoles = require("./locationRoles.json");
const userLocation = require("./userLocation.json");
const userLocationRoles = require("./userLocationRoles.json");
const clientListing = require("./clientListing.json");
const appointmentHistory = require("./appointmentHistory.json");
const purchaseHistory = require("./purchaseHistory.json");
const customAvaiablity = require("./customAvaliablity.json");
const calendarData = require("./customAvaliablityCalendar.json");
const calendarResources = require("./calendarResources.json");
const eventList = require("./eventList.json");
const eventDetails = require("./eventDetails.json");
const availableSlots = require("./availableSlots.json");
const cancelReasons = require("./cancelReasons.json");
const eventDetailsV2 = require("./eventDetailsV2.json");
const getServices = require("./getServices.json");

module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations,
  users,
  technicians,
  technicianDetails,
  services,
  standardAvailability,
  clientDetails,
  locationsManagement,
  locationPost,
  locationTax,
  rolesData,
  permissions,
  servicePackages,
  clientPreferences,
  master,
  locationRoles,
  userLocation,
  userLocationRoles,
  clientListing,
  appointmentHistory,
  purchaseHistory,
  customAvaiablity,
  calendarData,
  calendarResources,
  eventList,
  eventDetails,
  availableSlots,
  cancelReasons,
  eventDetailsV2,
  getServices
});
