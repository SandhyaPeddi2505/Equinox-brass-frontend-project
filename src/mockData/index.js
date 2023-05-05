const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./location.json");

module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations
});
