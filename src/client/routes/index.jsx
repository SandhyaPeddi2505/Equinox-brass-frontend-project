// import packages
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import { Backdrop, CircularProgress } from "@mui/material";

// import route paths
import * as paths from "./routePaths";

// import components
import ProtectedRoute from "./protectedRoute";
const BaseLayout = lazy(() => import("@components/layout"));
const Login = lazy(() => import("@pages/login"));
const Home = lazy(() => import("@pages/common/home"));
const RouteNotFound = lazy(() => import("@pages/common/pageNotFound"));

// MEMBERS
const SearchMembers = lazy(() => import("@pages/members/searchMembers"));
const RegisterMember = lazy(() => import("@pages/members/registerMember"));
const MemberDetails = lazy(() => import("@pages/members/memberDetails"));

const EmployeeList = lazy(() => import("@pages/employees/employeeList"));
const EmployeeCreate = lazy(() => import("@pages/employees/employeeCreate"));

// GROUP FITNESS
const GFprintInstructorSignin = lazy(() => import("@pages/groupFitness/printInstructorSignInSheet"));
const GFclassCount = lazy(() => import("@pages/groupFitness/classCounts"));
const GFclassInfo = lazy(() => import("@pages/groupFitness/classInfo"));
const GFpastUpcommingClasses = lazy(() => import("@pages/groupFitness/pastAndUpcomingClasses"));
const GFschedules = lazy(() => import("@pages/groupFitness/schedules"));
const GFinstructorInfo = lazy(() => import("@pages/groupFitness/instructorInfo"));
const GFclubSummaryReport = lazy(() => import("@pages/groupFitness/clubSummaryReport"));
const GFglobalMsg = lazy(() => import("@pages/groupFitness/globalMessage")); //

// CYCLING BOOKABLE CLASSES
const CBCprintClassSignup = lazy(() => import("@pages/cyclingBookableClasses/printClassSignUpSheet"));
const CBCmanageBooking = lazy(() => import("@pages/cyclingBookableClasses/manageBooking"));
const CBCupdateEquipmentInfo = lazy(() => import("@pages/cyclingBookableClasses/updateEquipmentInfo"));
const CBCstudioLayout = lazy(() => import("@pages/cyclingBookableClasses/studioLayout"));
const CBCbookingPenaltyReport = lazy(() => import("@pages/cyclingBookableClasses/bookingAndPenaltyReport"));

// BOOK A VISIT
const BACupdateSlotCapacity = lazy(() => import("@pages/bookVisit/updateSlotCapacity"));
const BACmanageBooking = lazy(() => import("@pages/bookVisit/manageBooking"));
const BACbulkUpdateCapacity = lazy(() => import("@pages/bookVisit/bulkUpdateCapacity"));

// SECURITIES
const SCadminUser = lazy(() => import("@pages/securities/users"));
const SCadminUserAccess = lazy(() => import("@pages/securities/adminUserAccess"));
const SCroles = lazy(() => import("@pages/securities/roles"));
const SCpermissions = lazy(() => import("@pages/securities/permissions"));
const SCadminUserBookingReport = lazy(() => import("@pages/securities/adminUserBookingReport"));

// ANCILLARY
const ANCsearchPt = lazy(() => import("@pages/ancillary/searchPT"));
const ANCsearchPilates = lazy(() => import("@pages/ancillary/searchPilates"));
const ANCsearchKidsClubStaff = lazy(() => import("@pages/ancillary/searchKidsClubStaff"));

// PAY PER EVENT
const PPEeventInfo = lazy(() => import("@pages/payPerEvent/eventInfo"));
const PPEschedules = lazy(() => import("@pages/payPerEvent/schedules"));
const PPEinstructorInfo = lazy(() => import("@pages/payPerEvent/instructorInfo"));

// IN CLUB AUDIO
const ICmanageClubAudio = lazy(() => import("@pages/inClubAudio/manageInClubAudio"));

// CALENDAR
const Calendar = lazy(() => import("@pages/calendar"));
// SAMPLE CRUD
const SampleCrudList = lazy(() => import("@pages/sampleCrud/mainList"));
const SampleCrudDetails = lazy(() => import("@pages/sampleCrud/details"));
const SampleCrudRegister = lazy(() => import("@pages/sampleCrud/register"));
const SampleCrudEdit = lazy(() => import("@pages/sampleCrud/edit"));
// ROLES
const RolesMain = lazy(() => import("@pages/roles/main"));
// SERVICES
const ServicesMain = lazy(() => import("@pages/services/main"));
// users
const Users = lazy(() => import("@pages/users"));
// EVENTSTYPES
const EventTypes = lazy(() => import("@pages/eventTypes"));

// component
const AllRoutes = () => {
  const isAuthenticated = useIsAuthenticated();
  const { inProgress } = useMsal();

  return (
    <BrowserRouter>
      <Backdrop open={inProgress !== InteractionStatus.None}>
        <CircularProgress />
      </Backdrop>
      <BaseLayout>
        <Suspense
          fallback={
            <Backdrop open>
              <CircularProgress />
            </Backdrop>
          }
        >
          <Routes>
            <Route index path={paths.rootPath} element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path={paths.homePath} element={<Home />} />

              <Route path={paths.calendar} element={<Outlet />}>
                <Route path={paths.calendarView} element={<Calendar />} />
              </Route>

              <Route path={paths.members} element={<Outlet />}>
                <Route path={paths.searchMembers} element={<SearchMembers />} />
                <Route path={paths.registerMember} element={<RegisterMember />} />
                <Route path={paths.memberDetails} element={<MemberDetails />} />
              </Route>

              <Route path={paths.employees} element={<Outlet />}>
                <Route path={paths.employeeList} element={<EmployeeList />} />
                <Route path={paths.employeeCreate} element={<EmployeeCreate />} />
              </Route>

              <Route path={paths.cyclingBookable} element={<Outlet />}>
                <Route path={paths.cbcPrintClassSignupSheet} element={<CBCprintClassSignup />} />
                <Route path={paths.cbcManageBooking} element={<CBCmanageBooking />} />
                <Route path={paths.cbcUpdateEquipmentInfo} element={<CBCupdateEquipmentInfo />} />
                <Route path={paths.cbcStudioLayout} element={<CBCstudioLayout />} />
                <Route path={paths.cbcBookingPenaltyReport} element={<CBCbookingPenaltyReport />} />
              </Route>

              <Route path={paths.securities} element={<Outlet />}>
                <Route path={paths.secUsers} element={<SCadminUser />} />
                <Route path={paths.secUsersAccess} element={<SCadminUserAccess />} />
                <Route path={paths.secRoles} element={<SCroles />} />
                <Route path={paths.secPermissions} element={<SCpermissions />} />
                <Route path={paths.secAdminUserBookingReport} element={<SCadminUserBookingReport />} />
              </Route>

              <Route path={paths.sampleCrud} element={<Outlet />}>
                <Route path={paths.sampleCrudList} element={<SampleCrudList />} />
                <Route path={paths.sampleCrudListDetails} element={<SampleCrudDetails />} />
                <Route path={paths.sampleCrudListEdit} element={<SampleCrudEdit />} />
                <Route path={paths.sampleCrudRegister} element={<SampleCrudRegister />} />
              </Route>
              <Route path={paths.events} element={<Outlet />}>
                <Route path={paths.eventsView} element={<EventTypes />} />
              </Route>

              <Route path={paths.roles} element={<Outlet />}>
                <Route path={paths.rolesMain} element={<RolesMain />} />
              </Route>
              <Route path={paths.users} element={<Users />}>
                <Route path={paths.usersMain} element={<RolesMain />} />
              </Route>
              <Route path={paths.services} element={<Outlet />}>
                <Route path={paths.servicesMain} element={<ServicesMain />} />
              </Route>
            </Route>
            <Route path={paths.pageNotFound} element={<RouteNotFound />} />

            <Route
              path="*"
              element={<Navigate replace to={!isAuthenticated ? paths.rootPath : paths.pageNotFound} />}
            />
          </Routes>
        </Suspense>
      </BaseLayout>
    </BrowserRouter>
  );
};

export default AllRoutes;
