import { isEmpty } from "lodash";
import { MSAL_STATIC_TOKENS, DISCOUNT_LINK } from "@config/app-config";
export function getServicePath() {
  // #TODO: Handle ENV switching (QA, STAG, PROD)
  return process.env.API_ENDPOINT;
}

export function getNodeEnv() {
  return process.env.NODE_ENV;
}
// Client side API switching:
// const { location: { origin } } = window;
// export const isLocalhost = origin.indexOf('localhost') > -1;
// const isQA = origin.indexOf('qa-') > -1 || origin.indexOf('int-') > -1 || origin.indexOf('test-') > -1;
// const isStag = origin.indexOf('stag-') > -1;
// export const isProd = !isQA && !isStag && !isLocalhost;

export function getApiBaseEndPoint() {
  // #TODO: Handle ENV switching (QA, STAG, PROD)
  // if (isQA) {
  //   return process.env.API_BASE_ENDPOINT;
  // } else if (isStag) {
  //   return process.env.API_STAG_BASE_ENDPOINT;
  // } else if (isProd) {
  //   return process.env.API_PROD_BASE_ENDPOINT;
  // } else {
  //   return process.env.API_BASE_ENDPOINT;
  // }
  return process.env.API_BASE_ENDPOINT;
}

export function getNewApiBaseEndPoint() {
  return process.env.NEW_API_BASE_ENDPOINT;
}

export function getEquinoxEndPoint() {
  // #TODO: Handle ENV switching (QA, STAG, PROD)
  // if (isQA) {
  //   return process.env.API_BASE_ENDPOINT;
  // } else if (isStag) {
  //   return process.env.API_STAG_BASE_ENDPOINT;
  // } else if (isProd) {
  //   return process.env.API_PROD_BASE_ENDPOINT;
  // } else {
  //   return process.env.API_BASE_ENDPOINT;
  // }
  return process.env.EQUINOX_API_HOST;
}
export function getServiceLocalTestPath() {
  // #TODO: Handle ENV switching (QA, STAG, PROD)
  return process.env.API_ENDPOINT_LOCAL_TEST;
}
export function getCalenderPath() {
  return process.env.CALENDAR_URL;
}
export function getResourcePath() {
  return process.env.RESOURCE_URL;
}
export function getLocationTax() {
  return process.env.LOCATION_TAX;
}
export function getLocationDetails() {
  return process.env.LOCATION_DETAILS;
}

export function getLocationEndPoint() {
  return process.env.API_ENDPOINT_LOCATION_TEST;
}
// FOR API END POINT VERSION and BASE PATH OF THE API
const versionType = "v1";
const BASE_URI = `${getServicePath()}/api/${versionType}`;
const BASE_URI_LOCAL_TEST = `${getServiceLocalTestPath()}`;
const BASE_URI_CALENDAR_TEST = `${getCalenderPath()}`;
const BASE_URI_RESOURCE_TEST = `${getResourcePath()}`;
const LOCATION_TAX_URI = `${getLocationTax()}`;
const LOCATION_DETAILS_URI = `${getLocationDetails()}`;
const BASE_URL_LOCATION = `${getLocationEndPoint()}`;
const API_BASE_ENDPOINT = `${getApiBaseEndPoint()}`;
const NEW_API_BASE_ENDPOINT = `${getNewApiBaseEndPoint()}`;
const EQUINOX_API_HOST_ENDPOINT = `${getEquinoxEndPoint()}`;

// FOR GETITNG THE LOGGED IN USER PERMISSIONS
export const FETCH_USER_PERMISSIONS = (userId) => `${BASE_URI}/security/user/get/${userId}/permissions`;
export const BYPASS_MSAL = {
  tokenGeneration: () => `${NEW_API_BASE_ENDPOINT}v1/spa/generate-token`
};

export const getMsalStaticTokens = () => {
  switch (getNodeEnv()) {
    case "development":
      return MSAL_STATIC_TOKENS.DEV;
    case "staging":
      return MSAL_STATIC_TOKENS.STAG;
    case "production":
      return MSAL_STATIC_TOKENS.PROD;
    default:
      return MSAL_STATIC_TOKENS.TOKEN;
  }
};
export const getDiscountLink = () => {
  switch (getNodeEnv()) {
    case "development":
      return DISCOUNT_LINK.DEV;
    case "staging":
      return DISCOUNT_LINK.STAG;
    case "production":
      return DISCOUNT_LINK.PROD;
    default:
      return DISCOUNT_LINK.DEV;
  }
};
const BASE_URI_EVENT_TYPE_TEST = `${getEventTypePath()}`;

export const UPDATE_REGISTER_MEMBER = () => `${BASE_URI}/member/registerMember/put/`; // register member API

// UPDATE EQUIPMENT INFO API URL'S
export const UPDATE_EQUIPMENT_INFO = {
  fetch_studio_layouts_listing: (facilityId) => `${BASE_URI}/StudioCycling/${facilityId}/layouts`,
  fetch_layout_informaion: (facilityStudioLayoutId) => `${BASE_URI}/StudioCycling/layout/${facilityStudioLayoutId}`,
  change_equip_availability: (payload) =>
    `${BASE_URI}/StudioCycling/Bike/${payload.statusType}/${payload.reservableEquipId}/${payload.layoutTypeId}/${payload.deviceId}`,
  equip_reserve_status: (payload) =>
    `${BASE_URI}/StudioCycling/equipment/${payload.reservableEquipId}/reserve-status/${payload.status}`,
  show_reservations_info: (payload) => `${BASE_URI}/StudioCycling/MemberReservations/${payload.reservableEquipId}`
};

// BOOKING PENALTY REPORT API URL'S
export const BOOKING_PENALTY_REPORT = {
  class_booking_details: (payload) =>
    `${BASE_URI}/studioCycling/${payload.facilityId}/bookingDetail/${payload.classInstanceId}`,
  overRide_penalty: (payload) =>
    `${BASE_URI}/StudioCycling/Penalty/${payload.reservationPenaltyId}/${payload.reasonId}/${payload.userSecId}`,
  overRide_peanlty_reasons: () => `${BASE_URI}/studioCycling/Penalty/Reasons`,
  search_penalty_by_member: (payload) => `${BASE_URI}/studioCycling/Search/User?${payload.type}=${payload.value}`
};

// ENDPOINTS CYCLING AND BOOKING SECTION
export const CYCLING_AND_BOOKING = {
  clubs: `${BASE_URI}/clubs/get/`,
  print_signUp_classes_list: (clubId) => `${BASE_URI}/StudioCycling/Club/${clubId}/signUp/classes`,
  print_signUp_class: (classId) => `${BASE_URI}/GroupFitness/Class/${classId}/signUp/print`,
  club_wise_classes: (clubId, date) => `${BASE_URI}/StudioCycling/${clubId}/class/${String(date).replaceAll("-", " ")}`,
  bike_reservation: (classId, IsCycling, layoutId) =>
    `${BASE_URI}/StudioCycling/class/${classId}/${IsCycling}/${layoutId}/BikeReservation`,
  standby_lsit: (classId) => `${BASE_URI}/standbylist/${classId}`,
  waitlist: (classId) => `${BASE_URI}/waitlist/${classId}`,
  get_users: (type, value, classId) =>
    `${BASE_URI}/studioCycling/Search/UserWithReservation/?${type}=${value}&classInstanceId=${classId}`,
  book_for_member: (params) => `${BASE_URI}/studioCycling/Book/?${params}`,
  switch_member: `${BASE_URI}/studioCycling/Switch`,
  cancel_reservation: (classId) => `${BASE_URI}/StudioCycling/Class/BikeReservation`,
  toggle_attendance: `${BASE_URI}/StudioCycling/classAttendance`
};

// STUDIO LAYOUT TYPES URL
export const STUDIO_LAYOUT = {
  fetch_studio_layout_types: () => `${BASE_URI}/StudioCycling/layouttypes`
};

// SEARCH INFO
export const SEARCH_INFO = {
  fetch_member_info_by_memberId: (memberId) => `${BASE_URI}/member/get/1/${memberId}`,
  fetch_User_Preferences: () => `${BASE_URI}/member/userpreferences/put/`,
  fetch_booking_info_by_memberId: (userSecurityId) => `${BASE_URI}/studioCycling/Reservation/History/${userSecurityId}`,
  update_gender: (memberId, gender) => `${BASE_URI}/member/gender/put/${memberId}/${gender}`,
  fetch_Time_Zones: () => `${BASE_URI}/get/timezones`,
  update_timezone: (userSecId, zone) => `${BASE_URI}/member/timezone/put/${userSecId}/${zone}`,
  fetch_Code_Pin: (userSecurityId) => `${BASE_URI}/member/connectedcode/${userSecurityId}`,
  update_billing: (userSecId, value) => `${BASE_URI}/member/billing/put/${userSecId}/${value}`
};

// SEARCH MEMBER
export const SEARCH_MEMBER = {
  fetch_search_By_MemberId: (payload) =>
    `${BASE_URI}/member/search/${payload.searchBy}${payload.searchBy !== "email?userNameOrEmail=" ? "/" : ""}${
      payload.searchTerm
    }`,
  fetch_search_Info_By_MemberId: (memberId) => `${BASE_URI}/member/get/1/${memberId}`
};

export const EVENTAPI = {
  fetch_events: () => `${BASE_URI_CALENDAR_TEST}`,
  post_events: (payload) => `${BASE_URI_CALENDAR_TEST}`,
  edit_by_id_events: (payload) => `${BASE_URI_CALENDAR_TEST}/${payload?.id}`,
  delete_by_id_events: (payload) => `${BASE_URI_CALENDAR_TEST}/${payload?.id}`
  // return process.env.CALENDAR_URL;
};
export const RESOURCEAPI = {
  fetch_resource: () => `${BASE_URI_RESOURCE_TEST}`
};
export const LOCATION_TAX = {
  fetch_location_tax: () => `${LOCATION_TAX_URI}`
};
export const LOCATION_DETAILS = {
  fetch_location_details: (id) => `${NEW_API_BASE_ENDPOINT}event-service/v1/type/locationdefault/${id}`,
  edit_location_details: () => `${NEW_API_BASE_ENDPOINT}event-service/v1/type/locationdefault`,
  edit_location_row_details: (payload) => `${NEW_API_BASE_ENDPOINT}event-service/v1/type/locationdefault`
};

export const SAMPLE_CRUD = {
  getListData: (data) => {
    if (data) return `${BASE_URI_LOCAL_TEST}/${data}`;
    else return `${BASE_URI_LOCAL_TEST}`;
  }
};

export const DISCOUNT_CONFIG = {
  getLinkTypes: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/discount/link-types`;
  },
  getMaxUse: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/discount/max-use`;
  },
  generateDiscountLink: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/discount`;
  }
};

export const USERS = {
  usersList: (data) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/user/1?locationId=${data}`;
  },
  createUsers: () => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/user`;
  },
  updateUser: (userId) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/user`;
  },
  deleteUser: (userId) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/user/${userId}?applicationId=1`;
  },
  userRoles: (data) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/roles/${data}`;
  }
};

export const CUSTOMAVAIABLITY = {
  customAvaiablityList: (data) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/custom-availability/employee/${data.employeeId}/location/${data.locationId}`;
  },
  calanderNotesList: (data) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/custom-availability/${data.year}/${data.month}/employeeId/${data.employeeId}/locationId/${data.locationId}`;
  },
  create: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/custom-availability`;
  },
  update: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/custom-availability`;
  },
  delete: (data) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/custom-availability?availabilityId=${data.availabilityId}&employeeId=${data.employeeId}&locationId=${data.locationId}`;
  }
};

export const STANDARDAVAILABILITY = {
  standardAvailabilityList: (data) => {
    if (data) {
      return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/standard-availability/employee/${data.employeeId}`;
    }
  },
  create: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/standard-availability`;
  },
  update: (id) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/standard-availability`;
  },
  delete: (data) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/working-hours/standard-availability?day=${data.slotDate}&employeeId=${data.userId}&locationId=${data.locationId}`;
  }
};

export const UNIVERSAL_CALENDAR = {
  getResourcesList: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/eventDetails`;
  },
  getOtherAppointmentOptions: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/others`;
  },
  getResourcesListV2: (data) => {
    if (!isEmpty(data.endDate)) {
      return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/event/employee/${data.date}/${data.locationId}?employeeId=${data?.employeeId}&endTimeLocal=${data?.endDate}`;
    } else if (!isEmpty(data?.employeeId)) {
      return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/event/employee/${data.date}/${data.locationId}?employeeId=${data?.employeeId}`;
    } else {
      return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/event/employee/${data.date}/${data.locationId}`;
    }
  },
  getAvailableSlots: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/timeslotdetails/${data}`;
  },
  getEventList: () => {
    return `${BASE_URI_LOCAL_TEST}/eventList`;
  },
  getEventDetails: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/appointmentdetails/${data?.appointmentId}/${data?.clientId}`;
  },
  updateMarkAsPaid: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/markaspaid`;
  },
  updateEvent: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/quickappointment/tooltip/rescheduleEvent`;
  },
  updateCheckIn: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/checkedin/${data?.appointmentId}/${data?.clientId}/${data?.isCheckIn}/${data?.updatedBy}`;
  },
  updateGratuity: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/payment/${data?.eventInstanceId}`;
  },
  cancelEvent: (eventInstanceId) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/${eventInstanceId}/cancel`;
  },
  getCancelReasons: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/cancellation-reasons`;
  },
  weekAppointments: (locationId, start, end, practitionerId) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/${locationId}/${start}/${end}/${practitionerId}`;
  },
  calendarFilter: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/eventDetails`;
  },
  addOtherAppointment: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/timeslot/calendar/save`;
  }
};
export const PERMISSIONS = {
  getPermissionsData: () => `${NEW_API_BASE_ENDPOINT}user-access-service/v1/access?applicationId=1`
};

export const ROLES = {
  getRoleData: (data) => {
    if (data) return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/role/${data}`;
    else return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/roles`;
  },

  createRole: () => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/role`;
  },

  deleteRole: (roleId) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/role/${roleId}`;
  },

  updateRole: (roleId) => {
    return `${NEW_API_BASE_ENDPOINT}user-access-service/v1/role`;
  }
};

// LOCATIONS MANAGEMENT
export const LOCATIONS = {
  locationsList: (data) => {
    if (data) return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location?name_like=${data}`;
    else return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location`;
  },
  countryList: (data) => {
    if (data) return `${BASE_URL_LOCATION}/countries/${data}`;
    else return `${BASE_URL_LOCATION}/countries`;
  },
  stateList: (countryId) => {
    return `${BASE_URL_LOCATION}/states`;
  },
  cityList: (stateId) => {
    return `${BASE_URL_LOCATION}/cities`;
  },
  createLocation: () => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location`;
  },
  updateLocation: (id) => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location`;
  },
  deleteLocation: (id) => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location/${id}`;
  }
};

export function getEventTypePath() {
  return process.env.API_EVENT_TYPE;
}
export const EVENTTYPEEAPI = {
  fetch_types: (payload) => {
    if (payload) return `${BASE_URI_EVENT_TYPE_TEST}/?displayName_like=${payload}`;
    else return `${BASE_URI_EVENT_TYPE_TEST}`;
  },
  post_types: (payload) => `${BASE_URI_EVENT_TYPE_TEST}`,
  edit_types_by_id: (payload) => `${BASE_URI_EVENT_TYPE_TEST}/${payload}`,
  delete_types_by_id: (payload) => `${BASE_URI_EVENT_TYPE_TEST}/${payload}`
};

export const SERVICEGROUP = {
  getServiceGroup: (data = "") => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group${data}`;
  },
  createServiceGroup: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group`;
  },
  updateServiceGroup: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group`;
  },
  deleteServiceGroup: (id) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group/${id}`;
  },
  getAllServiceGroups: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group/findAllGroups`;
  }
};

export const SERVICES = {
  getServicesData: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/group`;
  },
  addServices: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/addonOrComplementory`;
  }
};

export const MASTER = {
  masterList: () => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location/getAllCountriesStatesCities`;
  },
  masterLocationList: () => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location`;
  },
  masterLocationsById: (id) => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/appointment-line/select-location/${id}`;
  },
  masterAllLocations: () => {
    return `${NEW_API_BASE_ENDPOINT}location-manager-service/v1/location`;
  }
};
export const CLIENTLISTDETAILS = {
  fetchClientList: (paginationData) => {
    if (paginationData)
      return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/find/${paginationData.searchData}/${paginationData.page}/${paginationData.pageSize}?isClientSearch=${paginationData.isClientSearch}`; // Search
    else return `${API_BASE_ENDPOINT}client-manager-service/client/`; // initial loading it call
  },
  fetchPageClientList: (paginationData) => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/find/${paginationData.searchData}/${paginationData.page}/${paginationData.pageSize}`;
  }
};

export const POSTCLIENTDETAILS = {
  postClientList: () => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client`;
  }
};

export const SERVICEDETAILS = {
  getServiceDetailsById: (id) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/${id}`;
  },
  createServiceDetails: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type`;
  },
  updateServiceDetails: (id) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type`;
  },
  getServiceDetails: (data) => {
    if (data) return `${BASE_URI_LOCAL_TEST}/serviceDetails/?name_like=${data}`;
    else return `${BASE_URI_LOCAL_TEST}/serviceDetails`;
  },

  deleteServiceDetails: (id) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/${id}`;
  },
  refreshServiceCategoryById: (id) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/sync/sku/facilities?eventGroupId=${id}`;
  }
};

export const TECHNICIANS = {
  getTechniciansData: (data) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/practitioners?locationId=${data}`;
  },
  getTechniciansDetails: (id) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/employee/${id}`;
  },
  getSelectedServices: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/employee`;
  },
  updateSelectedServices: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/employee/location/services`;
  },
  updateTechnicianData: () => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/employee`;
  },
  updateTechnicianDetailsServices: (id) => {
    return `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/employee/service-profile/${id}`;
  },
  getPractitionerByServiceId: (data) => {
    let url = `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/practioner/${data.locationId}/${data.serviceId}`;
    if (data.clientId) url += `?clientId=${data.clientId}`;
    return url;
  },
  getServicesByLocation: (locatinId) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/servicesByLocation/${locatinId}`;
  },
  fetchPractitionerSlots: (payload) => {
    let url = `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/practitioners/availability/location/${payload.locationId}?startDate=${payload.startDate}`;

    if (payload.endDate) {
      url += `&endDate=${payload.endDate}`;
    }
    return url;
  }
};

export const CLIENT_HISTORY = {
  appointmentHistoryList: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/appointment-history/${data.clientId}?isFromAppointmentLine=${data.flag}`;
  },
  purchaseHistoryList: (data) => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/purchase_history/${data}`;
  }
};

export const SERVICE_PACKAGE = {
  getServicePackage: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/service-packages/getAll/${data}`;
  },
  getServicePackagesByLocationAndClientIds: (data) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/service-packages/${data.clientId}/${data.locationId}`;
  }
};
// CLIENT DETAILS PAGE WITH TABS
export const CLIENT = {
  preferences: (prefID) =>
    prefID
      ? `${NEW_API_BASE_ENDPOINT}client-preferences-manager/v1/preferences/${prefID}`
      : `${NEW_API_BASE_ENDPOINT}client-preferences-manager/v1/preferences`,
  addEditPreferences: (methodStr) => `${NEW_API_BASE_ENDPOINT}client-preferences-manager/v1/preferences`,
  groupwisePractitioners: (data) => `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/location/${data}/practioners`,
  // NOTE: can remove this and use locations api directly later.
  prefLocations: () => `${BASE_URI_LOCAL_TEST}/clientPreferences/prefLocations`,
  getClientsData: (id) => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/${id}`;
  },
  updateClientData: () => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client`;
  },
  deletePreferences: (data) =>
    `${NEW_API_BASE_ENDPOINT}client-preferences-manager/v1/preferences/location/${data.locationId}/client/${data.clientId}`,
  refreshClient: () => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/refreshDetails`
};

export const AUTO_PURCHASE = {
  pausePullJob: (eventInstanceId) => `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/pause/${eventInstanceId}`
};

// CLIENT NOTES PAGE WITH TABS
export const NOTES = {
  getSharingOption: () => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes/getSharingOption`,
  getNoteType: () => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes/getNoteType`,
  getNotesByClientId: (clientId) => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes/${clientId}`,
  createNote: () => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes`,
  updateNote: () => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes`,
  deleteNote: (noteId) => `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/notes/${noteId}`,
  updateAppointmentNote: (eventInstanceId) =>
    `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/${eventInstanceId}/note`
};
export const NAVIGATIONS = {
  getNavigations: (id) => {
    const baseUrl = `${NEW_API_BASE_ENDPOINT}user-access-service/v1/navigation/${id?.mail}`;
    const locationQuery = id?.selectedSpaLocation ? `?locationId=${id.selectedSpaLocation}` : "";
    return `${baseUrl}${locationQuery}`;
  },
  getUserDetails: (username) => {
    const url = `${NEW_API_BASE_ENDPOINT}msal-security-service/msal/user`;
    if (username) return `${url}?userName=${username}`;
    return url;
  }
};

export const APPOINTMENTS = {
  getPractitionerTImeslots: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/practitioner/timeslots`;
    // return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/practitioner/timeslotdetails`;
  },
  createAppointment: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events`;
  },
  zeroDollarTransaction: () => {
    return `${NEW_API_BASE_ENDPOINT}client-manager-service/v1/client/zero-dollar-transaction`;
  },
  getAddCardToken: () => {
    return `${EQUINOX_API_HOST_ENDPOINT}/v6/acq/payment/token`;
  },
  // createAppointment: () => {
  //   return `${API_BASE_ENDPOINT}event-manager-service/events/save`;
  // },
  fetchAddonsByServices: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/Add-on`;
  },
  fetchCheckAvailiblityServices: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events`;
  },
  fetchServicesByLocation: (locationId) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/servicesByLocation/${locationId}`;
  },
  fetchServicesByLocationAndTrainer: (locationId, trainerId) => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/servicesByLocation/${locationId}?employeeId=${trainerId}`;
  },
  updateAppointment: (appointmentId) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/${appointmentId}/reschedule`;
  },
  getIntakeFormStatus: (userId) => {
    return `${NEW_API_BASE_ENDPOINT}global-assessments/v2/assessments/user/${userId}/summary?source=Spa`;
  },
  editAppointmentServicesOrAddons: (appointmentId) => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/${appointmentId}`;
  },
  practionerServices: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/practitioner/services`;
  },
  getAddonsByService: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/practitioner/services`;
  },
  getServiceDiscounts: () => {
    return `${NEW_API_BASE_ENDPOINT}event-service/v1/type/spaDiscounts`;
  },
  reBookValidationURL: () => {
    return `${NEW_API_BASE_ENDPOINT}event-manager-service/v1/events/rebook/validation`;
  }
};

export const User = {};
export const PRACTITIONER = {
  fetch_practitioner_slots: (payload) => {
    let url = `${NEW_API_BASE_ENDPOINT}staff-manager-service/v1/practitioners/availability/location/${payload.locationId}?startDate=${payload.startDate}`;

    if (payload.endDate) {
      url += `&endDate=${payload.endDate}`;
    }
    return url;
  }
};
