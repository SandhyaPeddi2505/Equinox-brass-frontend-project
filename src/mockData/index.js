const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./location.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const services = require("./services.json");
const rolesData = require("./rolesData.json");
const permissions = require("./permissions.json");
const locations = require("./location.json");
module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations,
  users,
  technicians,
  technicianDetails,
  services,
  rolesData,
  permissions,
  locations
});
