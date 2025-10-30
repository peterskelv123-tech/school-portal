import "./Scss/bootstrap/custom.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { StaffLoginPage } from "./pages";
import { Suspense, lazy } from "react";
import { DashboardLayout } from "./layout";
import { setCredentials, updateRoute } from "./redux/Action";
import { allRoutesAvailable } from "./components/allConsts";
const AdminDashboard = lazy(() =>
  import("./pages/adminDashboard/AdminDashboard")
);
function App() {
  const dispatch = useDispatch();
  const allStyleSettings = useSelector(
    (state) => state.auth.defaultStylesOption
  );
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userDetail = localStorage.getItem("userDetail");
    if (token && userDetail) {
      const parsedUser = JSON.parse(userDetail); // Parse the JSON string
      dispatch(setCredentials(parsedUser, token));
      switch (parsedUser.role) {
        case "1":
          dispatch(updateRoute(allRoutesAvailable["AdminRoutes"]));
          break;
        default:
          dispatch(updateRoute([]));
          break;
      }
    }
  }, []);
  useEffect(() => {
    const body = document.body;
    body.dataset.navStyle = allStyleSettings[
      "Vertical & Horizontal Menu Styles"
    ]
      ?.toLowerCase()
      .replace(/\s+/g, "-");
    body.dataset.navLayout =
      allStyleSettings["Navigation Styles"]?.toLowerCase();
    body.dataset.themeMode =
      allStyleSettings["Theme color mode"]?.toLowerCase();
    body.setAttribute("dir", allStyleSettings["Directions"]?.toLowerCase());
  }, [allStyleSettings]);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StaffLoginPage />} />
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <AdminDashboard />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;
