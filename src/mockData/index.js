const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const locations = require("./locations.json");

module.exports = () => ({
  serviceDetails,
  serviceGroup,
  locations
});
