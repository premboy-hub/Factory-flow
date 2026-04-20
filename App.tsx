import type { ReactElement } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { getToken } from "./app/api";
import { Layout } from "./app/components/Layout";
import { Alerts } from "./app/pages/Alerts";
import { Dashboard } from "./app/pages/Dashboard";
import { Login } from "./app/pages/Login";
import { Production } from "./app/pages/Production";
import { Settings } from "./app/pages/Settings";
import { Workers } from "./app/pages/Workers";

function RequireAuth({ children }: { children: ReactElement }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

function GuestOnly({ children }: { children: ReactElement }) {
  return getToken() ? <Navigate to="/" replace /> : children;
}

function FallbackRedirect() {
  return <Navigate to={getToken() ? "/" : "/login"} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <GuestOnly>
              <Login />
            </GuestOnly>
          }
        />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="workers" element={<Workers />} />
          <Route path="production" element={<Production />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<FallbackRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}
