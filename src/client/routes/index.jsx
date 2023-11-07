// import packages

import * as paths from "./routePaths";

import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";

import { InteractionStatus } from "@azure/msal-browser";
import ProtectedRoute from "./protectedRoute";
import Backdrop from "@components/loader";
import { ApmRoutes } from "@elastic/apm-rum-react";
import { isLocalhost } from "@utils/common.js";
// import route paths

// import components

const BaseLayout = lazy(() => import("@components/layout"));
const Login = lazy(() => import("@pages/login"));
const Home = lazy(() => import("@pages/common/home"));
const RouteNotFound = lazy(() => import("@pages/common/pageNotFound"));

const EmployeeList = lazy(() => import("@pages/employees/employeeList"));
const EmployeeCreate = lazy(() => import("@pages/employees/employeeCreate"));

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
const Services = lazy(() => import("@pages/services"));
// CLIENT
const Client = lazy(() => import("@pages/client"));
const ClientDetails = lazy(() => import("@pages/client/components/clientDetails"));
// Practitioner
const PractitionerMain = lazy(() => import("@pages/practitioner/profileDetails"));
const Practitioner = lazy(() => import("@pages/practitioner"));

// users
const Users = lazy(() => import("@pages/users"));

// Appointment
const Appointment = lazy(() => import("@pages/appointment"));
// Appointment Details Calendar
const AppointmentDetails = lazy(() => import("@pages/calendar/components/appointmentDetails"));
// EVENTSTYPES
const EventTypes = lazy(() => import("@pages/eventTypes"));

// SAMPLE CRUD
const SelectUnselectChips = lazy(() => import("@components/selectUnselectChips"));

// TMP GROUPWISE CHECKBOXES
const GroupwiseCheckboxes = lazy(() => import("@components/groupwiseCheckboxes"));
const TmpClientPref = lazy(() => import("@pages/client/preferences/addEditPreferencesDialog"));
const TmpProfile = lazy(() => import("@pages/services/main/ServiceProfile"));

// LOCATIONS
const Locations = lazy(() => import("@pages/locations"));
// STAFF-CALENDAR
const StaffCalendar = lazy(() => import("@pages/staff-calendar"));

// component
const AllRoutes = () => {
  const isAuthenticated = useIsAuthenticated();
  const { inProgress } = useMsal();

  return (
    <BrowserRouter>
      <BaseLayout>
        {!isLocalhost() ? (
          <ApmRoutes>
            <Suspense>
              <Routes>
                <Route index path={paths.rootPath} element={<Login />} />
                <Route element={<ProtectedRoute />}>
                  <Route path={paths.homePath} element={<Home />} />

                  <Route path={paths.calendar} element={<Outlet />}>
                    <Route path={paths.calendarView} element={<Calendar />} />
                  </Route>

                  <Route path={paths.employees} element={<Outlet />}>
                    <Route path={paths.employeeList} element={<EmployeeList />} />
                    <Route path={paths.employeeCreate} element={<EmployeeCreate />} />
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
                  <Route path={paths.appointment} element={<Appointment />} />
                  <Route path={paths.staffCalendar} element={<StaffCalendar />} />
                  <Route path={paths.services} element={<Services />} />
                  <Route path={paths.client} element={<Client />} />
                  <Route path={paths.clientDetails} element={<ClientDetails />} />
                  <Route path={paths.practitioner} element={<Outlet />}>
                    <Route path={paths.practitionerMain} element={<PractitionerMain />} />
                    <Route path={paths.practitioner} element={<Practitioner />} />
                  </Route>
                  <Route path={paths.locations} element={<Locations />} />
                  <Route path={paths.appointmentDetails} element={<AppointmentDetails />} />
                  <Route path={paths.selectChipsTmp} element={<SelectUnselectChips />} />
                  <Route path={paths.groupwiseCheckboxes} element={<GroupwiseCheckboxes />} />
                  <Route path={paths.tmpClientPref} element={<TmpClientPref />} />
                  <Route path={paths.tmpProfile} element={<TmpProfile />} />
                </Route>
                <Route path={paths.pageNotFound} element={<RouteNotFound />} />

                <Route
                  path="*"
                  element={<Navigate replace to={!isAuthenticated ? paths.rootPath : paths.pageNotFound} />}
                />
              </Routes>
            </Suspense>
          </ApmRoutes>
        ) : (
          <Suspense>
            <Routes>
              <Route index path={paths.rootPath} element={<Login />} />
              <Route element={<ProtectedRoute />}>
                <Route path={paths.homePath} element={<Home />} />

                <Route path={paths.calendar} element={<Outlet />}>
                  <Route path={paths.calendarView} element={<Calendar />} />
                </Route>

                <Route path={paths.employees} element={<Outlet />}>
                  <Route path={paths.employeeList} element={<EmployeeList />} />
                  <Route path={paths.employeeCreate} element={<EmployeeCreate />} />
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
                <Route path={paths.appointment} element={<Appointment />} />
                <Route path={paths.staffCalendar} element={<StaffCalendar />} />
                <Route path={paths.services} element={<Services />} />
                <Route path={paths.client} element={<Client />} />
                <Route path={paths.clientDetails} element={<ClientDetails />} />
                <Route path={paths.practitioner} element={<Outlet />}>
                  <Route path={paths.practitionerMain} element={<PractitionerMain />} />
                  <Route path={paths.practitioner} element={<Practitioner />} />
                </Route>
                <Route path={paths.locations} element={<Locations />} />
                <Route path={paths.appointmentDetails} element={<AppointmentDetails />} />
                <Route path={paths.selectChipsTmp} element={<SelectUnselectChips />} />
                <Route path={paths.groupwiseCheckboxes} element={<GroupwiseCheckboxes />} />
                <Route path={paths.tmpClientPref} element={<TmpClientPref />} />
                <Route path={paths.tmpProfile} element={<TmpProfile />} />
              </Route>
              <Route path={paths.pageNotFound} element={<RouteNotFound />} />

              <Route
                path="*"
                element={<Navigate replace to={!isAuthenticated ? paths.rootPath : paths.pageNotFound} />}
              />
            </Routes>
          </Suspense>
        )}
      </BaseLayout>
    </BrowserRouter>
  );
};

export default AllRoutes;
