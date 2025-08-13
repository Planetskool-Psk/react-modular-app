import React, { lazy } from "react";
import { Route } from "react-router-dom";

// Local module components - our new modules
const AuthModule = lazy(() => import("../../module-auth/src/Module"));
const DashboardModule = lazy(() => import("../../module-dashboard/src/Module"));
const CoursesModule = lazy(() => import("../../module-courses/src/Module"));

const AppRoutes = (
  <>
    {/* Our new modules */}
    <Route path="/auth/*" element={<AuthModule />} />
    <Route path="/dashboard/*" element={<DashboardModule />} />
    <Route path="/courses/*" element={<CoursesModule />} />
  </>
);

export default AppRoutes;
