const serviceDetails = require("./serviceDetails.json");
const serviceGroup = require("./serviceGroup.json");
const clientPreferences = require("./clientPreferences.json");

module.exports = () => ({
  serviceDetails,
  serviceGroup,
  clientPreferences
});
