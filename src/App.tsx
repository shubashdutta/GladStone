import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PATH from "./constants/path";
import { useAuthContext } from "./hooks/contextConsumer.hook";
import Layout from "./layout/Layout";
import PrivateRouteWrapper from "./layout/PrivateRouteWrapper";
import PublicRouteWrapper from "./layout/PublicRouteWrapper";
import ConfirmResetPassword from "./pages/auth/conformResetPassword";
import Login from "./pages/auth/login";
import ResetPasswordChange from "./pages/auth/resetPassword";

const App = () => {
  const { isLoggedIn } = useAuthContext();


  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route element={<PrivateRouteWrapper isLoggedIn={isLoggedIn} />}>
            <Route path="/*" element={<Layout />} />
          </Route>
          <Route element={<PublicRouteWrapper isLoggedIn={isLoggedIn} />}>
            <Route path={PATH.login} element={<Login />} />
            <Route
              path={PATH.resetPassword}
              element={<ResetPasswordChange />}
            />
            <Route
              path={PATH.confirmPasswordReset}
              element={<ConfirmResetPassword />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
