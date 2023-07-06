import { REDUX_KEYS } from "@config/app-config";
import commonReducer from "./common";
import printSignupClasses from "./printSignupClasses";
import manageBookingReducer from "./manageBooking";
import bookingPenaltyReportReducer from "./bookingPenalty";

const cycleAndBookableReducers = {
  [REDUX_KEYS.CYCLING_AND_BOOKING_COMMON]: commonReducer,
  [REDUX_KEYS.PRINT_SIGNUP_CLASSES]: printSignupClasses,
  [REDUX_KEYS.CYCLING_AND_BOOKING_MANAGE_BOOKING]: manageBookingReducer,
  bookingPenaltyReport: bookingPenaltyReportReducer
};

export default cycleAndBookableReducers;
