const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const users = require("./users.json");
const technicians = require("./technicians.json");
const technicianDetails = require("./technicianDetails.json");
const services = require("./services.json")
module.exports = () => ({
  serviceDetails,
  serviceGroup,
  users,
  technicians,
  technicianDetails,
  services
});
