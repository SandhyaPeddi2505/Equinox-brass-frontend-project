const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const clientPreferences = require("./clientPreferences.json");
const locations = require("./location.json");
const locationsManagement = require("./locations.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const services = require("./services.json");
const clientDetails = require("./clientDetails.json");
const locationPost = require("./locationPost.json");
const locationTax = require("./locationTax.json");
const rolesData = require("./rolesData.json");
const permissions = require("./permissions.json");
const servicePackages = require("./servicesPackages.json");
const master = require("./master.json");
const defaultLocations = require("./defaultLocations.json");
const locationRoles = require("./locationRoles.json");
const userLocation = require("./userLocation.json");
const userLocationRoles = require("./userLocationRoles.json");

module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations,
  users,
  technicians,
  technicianDetails,
  services,
  clientDetails,
  locationsManagement,
  locationPost,
  locationTax,
  rolesData,
  permissions,
  servicePackages,
  clientPreferences,
  master,
  defaultLocations,
  locationRoles,
  userLocation,
  userLocationRoles
});
