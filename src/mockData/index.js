const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./location.json");
const locationsManagement = require("./locations.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const customAvaliablity = require("./customAvaliablity.json");
const standardAvailability = require("./standardAvailability.json");
const services = require("./services.json");
const locationPost = require("./locationPost.json");
const locationTax = require("./locationTax.json");
const rolesData = require("./rolesData.json");
const permissions = require("./permissions.json");
module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations,
  users,
  technicians,
  technicianDetails,
  services,
  customAvaliablity,
  standardAvailability,
  locationsManagement,
  locationPost,
  locationTax,
  rolesData,
  permissions
});
