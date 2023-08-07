import visaIcon from "@assets/images/svg/visa.svg";
import amexIcon from "@assets/images/svg/AmericanExpress.svg";
import masterIcon from "@assets/images/svg/Mastercard.svg";
import discoverIcon from "@assets/images/svg/Discover.svg";
import { CARD_TYPES } from "@config/app-config";

export const renderCardIcon = (type) => {
  const cardType = type?.toUpperCase();

  switch (cardType) {
    case CARD_TYPES.VISA?.toUpperCase():
      return visaIcon;
    case CARD_TYPES.MASTER?.toUpperCase():
      return masterIcon;
    case CARD_TYPES.DISCOVER?.toUpperCase():
      return discoverIcon;
    case CARD_TYPES.AMEX?.toUpperCase():
      return amexIcon;
  }
};
export const hasAccess = (accessId, userLocations) => {
  if (userLocations.length === 0) {
    return false;
  }
  return userLocations.some((item) =>
    item.roles?.some((role) => role.accessDetails?.some((access) => access.accessId === accessId))
  );
};
