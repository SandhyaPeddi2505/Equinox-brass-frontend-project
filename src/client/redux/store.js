import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { REDUX_KEYS } from "@config/app-config";
import permissionsReducer from "@redux/slices/permissions";
import registerMemberReducer from "@redux/slices/registerMember";
import sampleCRUD from "@redux/slices/sampleCRUD";
import usersSlice from "@redux/slices/users.slice";
import sampleCRUDDetails from "@redux/slices/sampleCRUDDetails";
import updateEquipInfoReducer from "@redux/slices/updateEquipInfo";
import cycleAndBookableReducers from "@redux/slices/cyclingAndBookable";
import studioLayoutReducers from "@redux/slices/studioLayout";
import searchInfoReducers from "@redux/slices/searchInfo";
import searchMemberReducers from "@redux/slices/searchMember";
import globalReducer from "@redux/slices/global";
import userRolesDataReducers from "@redux/slices/userRoleData";
import userRolePermissionReducers from "@redux/slices/userPermissions";
import EventTypeReducers from "@redux/slices/eventTypeSlice";
import locationDefultReducers from "@redux/slices/locationDefultSlice";
import notesReducers from "@redux/slices/notesSlice";
import calendarReducers from "@redux/slices/calendarSlice";
import locationsSlice from "@redux/slices/locations.slice";
import masterSlice from "@redux/slices/master.slice";
import serviceGroupDetails from "@redux/slices/serviceGroup";
import serviceDetails from "@redux/slices/serviceDetails";
import customAvaiablitySlice from "@redux/slices/customAvaiablity.slice";
import services from "@redux/slices/services.slice"; // ADD ONS/COMPLIMENTORY
import servicePackgeDetails from "@redux/slices/servicePackage.slice";
import clientDetails from "@redux/slices/client/details.slice";
import clientPreferences from "@redux/slices/client/preferences.slice";
import usersRolesSlice from "@redux/slices/usersRoles.slice";
import clientHistorySlice from "@redux/slices/client/clientHistory.slice";
import techniciansSlice from "@redux/slices/technicianSlice";

import addNewClientSlice from "@redux/slices/addNewClient";
import navigationMenuSlice from "@redux/slices/navigationMenuSlice";
import appointmentSlice from "@redux/slices/appointmentSlice";
import practitionerSlice from "@redux/slices/practitioner.slice";
import refreshClientDetails from "@redux/slices/client/refreshClientInfo.slice";
/* ------------- Assemble The Reducers ------------- */
export const reducers = combineReducers({
  userPermissions: permissionsReducer,
  [REDUX_KEYS.REGISTER_MEMBER]: registerMemberReducer,
  [REDUX_KEYS.SAMPLE_CRUD]: sampleCRUD,
  [REDUX_KEYS.SAMPLE_CRUD_Details]: sampleCRUDDetails,
  [REDUX_KEYS.USERS]: usersSlice,
  [REDUX_KEYS.LOCATIONS]: locationsSlice,
  [REDUX_KEYS.SERVICE_GROUP]: serviceGroupDetails,
  [REDUX_KEYS.SERVICE_PACKAGE]: servicePackgeDetails,
  [REDUX_KEYS.MASTER]: masterSlice,
  [REDUX_KEYS.USERS_ROLES]: usersRolesSlice,
  [REDUX_KEYS.CLIENT_HISTORY]: clientHistorySlice,
  updateEquipInfo: updateEquipInfoReducer,
  studioLayoutTypes: studioLayoutReducers,
  calendarReducer: calendarReducers,
  searchInfo: searchInfoReducers,
  searchMember: searchMemberReducers,
  globalReducer,
  userRoleData: userRolesDataReducers,
  [REDUX_KEYS.USER_PERMISSIONS]: userRolePermissionReducers,
  eventTypeReducer: EventTypeReducers,
  addNewClientReducer: addNewClientSlice,
  locationDefultReducer: locationDefultReducers,
  notesReducer: notesReducers,
  techniciansSliceReducer: techniciansSlice,
  [REDUX_KEYS.SERVICE_DETAILS]: serviceDetails,
  [REDUX_KEYS.CUSTOM_AVAIABLITY]: customAvaiablitySlice,
  [REDUX_KEYS.SERVICES]: services,
  clientDetails: clientDetails,
  [REDUX_KEYS.CLIENT_PREFERENCE]: clientPreferences,
  navigationMenus: navigationMenuSlice,
  [REDUX_KEYS.APPOINTMENT]: appointmentSlice,
  practitioner: practitionerSlice,
  refreshClientDetails: refreshClientDetails,
  ...cycleAndBookableReducers
});

export default configureStore({
  reducer: reducers
});
