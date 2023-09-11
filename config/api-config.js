import { isEmpty } from "lodash";
export function getServicePath() {
  // #TODO: Handle ENV switching (QA, STAG, PROD)
  return process.env.API_ENDPOINT;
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
const EQUINOX_API_HOST_ENDPOINT = `${getEquinoxEndPoint()}`;

// FOR GETITNG THE LOGGED IN USER PERMISSIONS
export const FETCH_USER_PERMISSIONS = (userId) => `${BASE_URI}/security/user/get/${userId}/permissions`;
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
  fetch_location_details: (id) => `${API_BASE_ENDPOINT}event-service/event-type/locationdefault/${id}`,
  edit_location_details: () => `${API_BASE_ENDPOINT}event-service/event-type/locationdefault/update`,
  edit_location_row_details: (payload) => `${API_BASE_ENDPOINT}event-service/event-type/locationdefault/update`
};

export const SAMPLE_CRUD = {
  getListData: (data) => {
    if (data) return `${BASE_URI_LOCAL_TEST}/${data}`;
    else return `${BASE_URI_LOCAL_TEST}`;
  }
};

export const USERS = {
  usersList: (data) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/1?locationId=${data}`;
  },
  createUsers: () => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/user`;
  },
  updateUser: (userId) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/user`;
  },
  deleteUser: (userId) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/user/${userId}?applicationId=1`;
  },
  userRoles: (data) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/roles/${data}`;
  }
};

export const CUSTOMAVAIABLITY = {
  customAvaiablityList: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/custom/employee/${data.employeeId}/location/${data.locationId}`;
  },
  calanderNotesList: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/custom/${data.year}/${data.month}/employeeId/${data.employeeId}/locationId/${data.locationId}`;
  },
  create: () => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/customAvailability`;
  },
  update: () => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/customAvailability`;
  },
  delete: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/custom?availabilityId=${data.availabilityId}&employeeId=${data.employeeId}&locationId=${data.locationId}`;
  }
};

export const STANDARDAVAILABILITY = {
  standardAvailabilityList: (data) => {
    if (data) {
      return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/standard/employee/${data.employeeId}`;
    }
  },
  create: () => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/standardAvailability`;
  },
  update: (id) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/standardAvailability`;
  },
  delete: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/standard?day=${data.slotDate}&employeeId=${data.userId}&locationId=${data.locationId}`;
  }
};

export const UNIVERSAL_CALENDAR = {
  getResourcesList: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/eventDetails`;
  },
  getOtherAppointmentOptions: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events/others`;
  },
  getResourcesListV2: (data) => {
    if (!isEmpty(data.endDate)) {
      return `${API_BASE_ENDPOINT}event-manager-service/events/event/employee/${data.date}/${data.locationId}?employeeId=${data?.employeeId}&endTimeLocal=${data?.endDate}`;
    } else if (!isEmpty(data?.employeeId)) {
      return `${API_BASE_ENDPOINT}event-manager-service/events/event/employee/${data.date}/${data.locationId}?employeeId=${data?.employeeId}`;
    } else {
      return `${API_BASE_ENDPOINT}event-manager-service/events/event/employee/${data.date}/${data.locationId}`;
    }
  },
  getAvailableSlots: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/timeslotdetails/${data}`;
  },
  getEventList: () => {
    return `${BASE_URI_LOCAL_TEST}/eventList`;
  },
  getEventDetails: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/appointmentdetails/${data?.appointmentId}/${data?.clientId}`;
  },
  updateMarkAsPaid: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/markaspaid`;
  },
  updateEvent: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/quickappointment/tooltip/rescheduleEvent`;
  },
  updateCheckIn: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/checkedin/${data?.appointmentId}/${data?.clientId}/${data?.isCheckIn}/${data?.updatedBy}`;
  },
  updateGratuity: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events/payment/${data?.eventInstanceId}`;
  },
  cancelEvent: (eventInstanceId) => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events/${eventInstanceId}/cancel`;
  },
  getCancelReasons: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/cancellationReasons`;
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
  getPermissionsData: () => `${API_BASE_ENDPOINT}user-access-service/v1/users/access?applicationId=1`
};

export const ROLES = {
  getRoleData: (data) => {
    if (data) return `${API_BASE_ENDPOINT}user-access-service/v1/users/user/roles/${data}`;
    else return `${API_BASE_ENDPOINT}user-access-service/v1/users/roles`;
  },

  createRole: () => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/role`;
  },

  deleteRole: (roleId) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/role/${roleId}`;
  },

  updateRole: (roleId) => {
    return `${API_BASE_ENDPOINT}user-access-service/v1/users/role`;
  }
};

// LOCATIONS MANAGEMENT
export const LOCATIONS = {
  locationsList: (data) => {
    if (data) return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager?name_like=${data}`;
    else return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager`;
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
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager`;
  },
  updateLocation: (id) => {
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager`;
  },
  deleteLocation: (id) => {
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager/${id}`;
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
    return `${API_BASE_ENDPOINT}event-service/service-group/${data}`;
  },
  createServiceGroup: () => {
    return `${API_BASE_ENDPOINT}event-service/service-group/save`;
  },
  updateServiceGroup: () => {
    return `${API_BASE_ENDPOINT}event-service/service-group/save`;
  },
  deleteServiceGroup: (id) => {
    return `${API_BASE_ENDPOINT}event-service/service-group/${id}`;
  },
  getAllServiceGroups: () => {
    return `${API_BASE_ENDPOINT}event-service/service-group/findAllGroups`;
  }
};

export const SERVICES = {
  getServicesData: () => {
    return `${API_BASE_ENDPOINT}event-service/service-group/`;
  },
  addServices: () => {
    return `${API_BASE_ENDPOINT}event-service/event-type/saveAddonOrComplementory`;
  }
};

export const MASTER = {
  masterList: () => {
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager/getAllCountriesStatesCities`;
  },
  masterLocationList: () => {
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager`;
  },
  masterLocationsById: (id) => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/appointment_line/select_location/${id}`;
  },
  masterAllLocations: () => {
    return `${API_BASE_ENDPOINT}location-manager-service/v1/location-manager`;
  }
};
export const CLIENTLISTDETAILS = {
  fetchClientList: (paginationData) => {
    if (paginationData)
      return `${API_BASE_ENDPOINT}client-manager-service/client-service/find/${paginationData.searchData}/${paginationData.page}/${paginationData.pageSize}?isClientSearch=${paginationData.isClientSearch}`; // Search
    else return `${API_BASE_ENDPOINT}client-manager-service/client-service/`; // initial loading it call
  },
  fetchPageClientList: (paginationData) => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/find/${paginationData.searchData}/${paginationData.page}/${paginationData.pageSize}`;
  }
};

export const POSTCLIENTDETAILS = {
  postClientList: () => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/save`;
  }
};

export const SERVICEDETAILS = {
  getServiceDetailsById: (id) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/${id}`;
  },
  createServiceDetails: () => {
    return `${API_BASE_ENDPOINT}event-service/event-type/save`;
  },
  updateServiceDetails: (id) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/save`;
  },
  getServiceDetails: (data) => {
    if (data) return `${BASE_URI_LOCAL_TEST}/serviceDetails/?name_like=${data}`;
    else return `${BASE_URI_LOCAL_TEST}/serviceDetails`;
  },

  deleteServiceDetails: (id) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/${id}`;
  }
};

export const TECHNICIANS = {
  getTechniciansData: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/practitioners?locationId=${data}`;
  },
  getTechniciansDetails: (id) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/employee/${id}`;
  },
  getSelectedServices: () => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/save`;
  },
  updateTechnicianData: () => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/employee`;
  },
  updateTechnicianDetailsServices: (id) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/employee/service-profile/${id}`;
  },
  getPractitionerByServiceId: (data) => {
    return `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/practioner/${data.locationId}/${data.serviceId}`;
  },
  getServicesByLocation: (locatinId) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/servicesByLocation/${locatinId}`;
  }
};

export const CLIENT_HISTORY = {
  appointmentHistoryList: (data) => {
    return `${API_BASE_ENDPOINT}event-manager-service/events/appointment_history/${data.clientId}?isFromAppointmentLine=${data.flag}`;
  },
  purchaseHistoryList: (data) => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/purchase_history/${data}`;
  }
};

export const SERVICE_PACKAGE = {
  getServicePackage: (data) => {
    return `${API_BASE_ENDPOINT}event-service/service-packages/getAll/${data}`;
  },
  getServicePackagesByLocationAndClientIds: (data) => {
    return `${API_BASE_ENDPOINT}event-service/service-packages/servicePackages/${data.clientId}/${data.locationId}`;
  }
};
// CLIENT DETAILS PAGE WITH TABS
export const CLIENT = {
  preferences: (prefID) =>
    prefID
      ? `${API_BASE_ENDPOINT}client-preferences-manager/client-preferences/${prefID}`
      : `${API_BASE_ENDPOINT}client-preferences-manager/client-preferences/`,
  addEditPreferences: (methodStr) => `${API_BASE_ENDPOINT}client-preferences-manager/client-preferences/`,
  groupwisePractitioners: (data) =>
    `${API_BASE_ENDPOINT}staff-manager-service/v1/staff-manager/serviceGroupsPractitioners/${data}`,
  // NOTE: can remove this and use locations api directly later.
  prefLocations: () => `${BASE_URI_LOCAL_TEST}/clientPreferences/prefLocations`,
  getClientsData: (id) => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/${id}`;
  },
  updateClientData: () => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/update`;
  },
  deletePreferences: (data) =>
    `${API_BASE_ENDPOINT}client-preferences-manager/client-preferences/${data.locationId}/${data.clientId}`
};

// CLIENT NOTES PAGE WITH TABS
export const NOTES = {
  getSharingOption: () => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/getSharingOption`,
  getNoteType: () => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/getNoteType`,
  getNotesByClientId: (clientId) => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/${clientId}`,
  createNote: () => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/`,
  updateNote: () => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/`,
  deleteNote: (noteId) => `${API_BASE_ENDPOINT}client-manager-service/client-notes-service/notes/${noteId}`
};
export const NAVIGATIONS = {
  getNavigations: (id) => {
    const baseUrl = `${API_BASE_ENDPOINT}user-access-service/v1/users-navigation/${id?.mail}`;
    const locationQuery = id?.selectedSpaLocation ? `?locationId=${id.selectedSpaLocation}` : "";
    return `${baseUrl}${locationQuery}`;
  },
  getUserDetails: () => {
    return `${API_BASE_ENDPOINT}msal-security-service/msal/user`;
  }
};

export const APPOINTMENTS = {
  getPractitionerTImeslots: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events/practitioner/timeslots`;
    // return `${API_BASE_ENDPOINT}staff-manager-service/v1/employee-working-hours/practitioner/timeslotdetails`;
  },
  createAppointment: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events`;
  },
  zeroDollarTransaction: () => {
    return `${API_BASE_ENDPOINT}client-manager-service/client-service/zero-dollar-transaction`;
  },
  getAddCardToken: () => {
    return `${EQUINOX_API_HOST_ENDPOINT}/v6/acq/payment/token`;
  },
  // createAppointment: () => {
  //   return `${API_BASE_ENDPOINT}event-manager-service/events/save`;
  // },
  fetchAddonsByServices: (locationId) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/Add-on?locationId=${locationId}`;
  },
  fetchCheckAvailiblityServices: () => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events`;
  },
  fetchServicesByLocation: (locationId) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/servicesByLocation/${locationId}`;
  },
  fetchServicesByLocationAndTrainer: (locationId, trainerId) => {
    return `${API_BASE_ENDPOINT}event-service/event-type/servicesByLocation/${locationId}?employeeId=${trainerId}`;
  },
  updateAppointment: (appointmentId) => {
    return `${API_BASE_ENDPOINT}event-manager-service/v1/events/${appointmentId}/reschedule`;
  }
  // updateAppointment: () => {
  //   return `${API_BASE_ENDPOINT}event-manager-service/events/rescheduleEvent`;
  // }
};

export const User = {};
