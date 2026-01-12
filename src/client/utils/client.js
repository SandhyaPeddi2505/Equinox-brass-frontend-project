import { CARD_TYPES } from "@config/app-config";
import amexIcon from "@assets/images/svg/AmericanExpress.svg";
import { decryptData } from "./common";
import discoverIcon from "@assets/images/svg/Discover.svg";
import masterIcon from "@assets/images/svg/Mastercard.svg";
import visaIcon from "@assets/images/svg/visa.svg";
import dinersIcon from "@assets/images/svg/DinersClub.svg";

export const renderCardIcon = (type) => {
  const cardType = type?.toUpperCase();

  switch (cardType) {
    case CARD_TYPES.VISA?.toUpperCase():
      return visaIcon;
    case CARD_TYPES.MASTER?.toUpperCase():
    case CARD_TYPES.MC?.toUpperCase():
      return masterIcon;
    case CARD_TYPES.DISCOVER?.toUpperCase():
      return discoverIcon;
    case CARD_TYPES.AMEX?.toUpperCase():
    case CARD_TYPES.AMERICAN_EXPRESS?.toUpperCase():
      return amexIcon;
    case CARD_TYPES.DINERS_CLUB?.toUpperCase():
    case CARD_TYPES.DINERS?.toUpperCase():
      return dinersIcon;
  }
};
export const hasAccess = (accessId, userLocations, locationId=null) => {
  if (userLocations.length === 0) {
    return false;
  }
  if (locationId) {
    return userLocations.find(obj => obj.locationId === locationId)?.roles?.some((role) => role.accessDetails?.some((access) => access.accessId === accessId))
  }
  return userLocations.some((item) =>
    item.roles?.some((role) => role.accessDetails?.some((access) => access.accessId === accessId))
  );
};

export const modifyNotesList = (notesList) => {
  if (notesList?.length) {
    const updatedNotes = notesList.map((item) => {
      return {
        ...item,
        description: item.description ? decryptData(item.description) : ""
      };
    });
    return updatedNotes;
  }
  return [];
};

export const calculateNetPrice = (unitPrice, quantity) => {
  return unitPrice * (quantity || 0);
};

export const getLastFourDigits = (card) => {
  if(card?.displayMask) {
    return card?.displayMask;
  }else{
    return card?.cardNumber?.slice(-4);
  }
};