import { Routes, Route, Outlet } from "react-router-dom";

import Login from "./components/Login";
import SignUp from "./components/SignUp";
import LandingPage from "./components/landing/LandingPage";
import PublicHeader from "./components/landing/PublicHeader";
import Header from "./components/Header";

import Home from "./components/Home";
import ProductCard from "./components/Product";
import CartList from "./components/CartList";
import StudentList from "./components/StudentList";
import Page from "./components/profile";

import ProtectedRoute from "./components/ProtectedRoute";
import CollapsedDemo1 from "./components/practical-task/collapsed-Demo1";
import PaginationDemo2 from "./components/practical-task/pagination-Demo2";
import DigitalClock from "./components/practical-task/digital-clock-demo3";

const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route
        element={
          <>
            <PublicHeader />
            <Outlet />
          </>
        }
      >
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      {/* PRIVATE ROUTES */}
      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <>
              <Header />
              <Outlet />
            </>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/list" element={<ProductCard />} />
          <Route path="/cart" element={<CartList />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/profile" element={<Page />} />
          <Route path="/collapsed-demo-1" element={<CollapsedDemo1 />} />
          <Route path="/pagination-demo-2" element={<PaginationDemo2 />} />
          <Route path="/pagination-demo-2" element={<PaginationDemo2 />} />
          <Route path="/digital-clock" element={<DigitalClock />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
