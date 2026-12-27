import { lazy, Suspense, useEffect } from "react";
import { App as Device } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "../App";
const PublicMapPage = lazy(() => import("../features/public/PublicMapPage"));
const PrivacyPage = lazy(() => import("../features/public/PrivacyPage"));
const ReportIssuePage = lazy(
  () => import("../features/citizen/ReportIssuePage"),
);
const AuthorityOverviewPage = lazy(
  () => import("../features/authority/AuthorityOverviewPage"),
);
const AuthorityQueuePage = lazy(
  () => import("../features/authority/AuthorityQueuePage"),
);
const AuthorityLoginPage = lazy(
  () => import("../features/authority/AuthorityLoginPage"),
);
const StaffProfilePage = lazy(
  () => import("../features/authority/StaffProfilePage"),
);
const TrackComplaintPage = lazy(
  () => import("../features/public/TrackComplaintPage"),
);
import ProtectedRoute from "../components/ui/ProtectedRoute";

export default function AppRouter() {
  useEffect(() => {
    if (Capacitor.getPlatform() !== "android") return;
    const listener = Device.addListener("backButton", () => {
      if (!window.dispatchEvent(new Event("city-back", { cancelable: true })))
        return;
      if (window.history.state?.idx > 0) window.history.back();
      else if (location.hash && location.hash !== "#/") location.replace("#/");
      else Device.minimizeApp();
    });
    return () => {
      listener.then((handle) => handle.remove());
    };
  }, []);
  return (
    <HashRouter>
      <Suspense fallback={<progress aria-label="Loading" />}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/map" element={<PublicMapPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/track" element={<TrackComplaintPage />} />
          <Route path="/citizen" element={<ReportIssuePage />} />
          <Route path="/authority/login" element={<AuthorityLoginPage />} />
          <Route
            path="/authority"
            element={
              <ProtectedRoute>
                <AuthorityOverviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/authority/queue"
            element={
              <ProtectedRoute>
                <AuthorityQueuePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/authority/profile"
            element={
              <ProtectedRoute>
                <StaffProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
