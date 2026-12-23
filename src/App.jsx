
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/login.jsx";
import About from "./pages/auth/About.jsx";
import Forgotpassword from "./pages/auth/Forgotpassword.jsx";
import Quotation from "./components/home/Quotation.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/quotation" element={<Quotation />} />
      </Route>
        <Route path='/login' element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/forgot-password" element={<Forgotpassword/>} />
    </Routes>
  );
}
