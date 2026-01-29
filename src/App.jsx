import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Home from "./components/Home";
import ProductCard from "./components/Product";
import CartList from "./components/CartList";
import Header from "./components/Header";
import LandingPage from "./components/landing/LandingPage";
import StudentList from "./components/StudentList";
import Page from "./components/profile";

function App() {
  return (
    <div className="w-[1536px] mx-auto">
      <BrowserRouter>
      <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/list" element={<ProductCard />} />
          <Route path="/cart" element={<CartList />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/profile" element={<Page />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
