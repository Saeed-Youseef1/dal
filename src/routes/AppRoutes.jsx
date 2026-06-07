import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Navbar from "../components/Navbar";
import ContainersPage from "../pages/ContainersPage";
import NotFound from "../pages/NotFound";
import LoginPage from "../pages/Login";
import RequestContractForm from "../pages/RequestContract";
import { More } from "../pages/More";
import { Contact } from "../pages/Contact";
import { Services } from "../pages/Services";
import ContainerDetail from "../pages/ContainersPage";
import { Profile } from "../pages/Profile";
import ScrollToTop from "../components/ScrollToTop";
import About from "../pages/about";
import ProtectedRoute from "./ProtectedRoute";
import ResetPasswordPage from "../pages/ResetPasswordPage";
import { Requests } from "../pages/Requests";
import { AdminRoute } from "./ProtectedAdminRoute";
import { AddUsers } from "../pages/AddUsers";

const AppRoutes = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/more" element={<More />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/requests"
          element={
            <AdminRoute>
              <Requests />
            </AdminRoute>
          }
        />
        <Route path="/profile/addUser" element={<AddUsers></AddUsers>} />
        <Route path="/container/:id" element={<ContainerDetail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/requestContract" element={<RequestContractForm />} />
        <Route
          path="/reset-password"
          element={<ResetPasswordPage></ResetPasswordPage>}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <h1 className="h-[80px] md:h-[0px]"></h1>
    </Router>
  );
};

export default AppRoutes;
