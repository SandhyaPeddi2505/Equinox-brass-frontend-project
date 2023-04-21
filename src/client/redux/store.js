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
import calendarReducers from "@redux/slices/calendarSlice";
import userRoleReducers from "@redux/slices/userRole";
import userRolesDataReducers from "@redux/slices/userRoleData";
import userRolePermissionReducers from "@redux/slices/userPermissions";
import EventTypeReducers from "@redux/slices/eventTypeSlice";

/* ------------- Assemble The Reducers ------------- */
export const reducers = combineReducers({
  userPermissions: permissionsReducer,
  [REDUX_KEYS.REGISTER_MEMBER]: registerMemberReducer,
  [REDUX_KEYS.SAMPLE_CRUD]: sampleCRUD,
  [REDUX_KEYS.SAMPLE_CRUD_Details]: sampleCRUDDetails,
  [REDUX_KEYS.USERS]: usersSlice,
  updateEquipInfo: updateEquipInfoReducer,
  studioLayoutTypes: studioLayoutReducers,
  calendarReducer: calendarReducers,
  searchInfo: searchInfoReducers,
  searchMember: searchMemberReducers,
  globalReducer,
  userRole: userRoleReducers,
  userRoleData: userRolesDataReducers,
  [REDUX_KEYS.USER_PERMISSIONS]: userRolePermissionReducers,
  eventTypeReducer: EventTypeReducers,
  ...cycleAndBookableReducers
});

export default configureStore({
  reducer: reducers
});
