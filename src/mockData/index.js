const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./location.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const services = require("./services.json");
const clientDetails = require("./clientDetails.json");
module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations,
  users,
  technicians,
  technicianDetails,
  services,
  clientDetails
});
