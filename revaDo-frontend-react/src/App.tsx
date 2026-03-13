import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import type { AppDispatch } from "./app/store";
import Admin from "./components/admin/Admin";
import Dashboard from "./components/Dashboard/Dashboard";
import Login from "./components/Login/Login";
import Navbar from "./components/Navbar/Navbar";
import Profiles from "./components/Profile/Profiles";
import Register from "./components/Register/Register";
import { clearUserDetails, setUserDetails } from "./features/user/userSlice";
import { getCurrentUser } from "./services/AuthService";

type TokenPayload = {
  sub: string;
};

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const restoreUser = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        dispatch(clearUserDetails());
        return;
      }

      try {
        const decoded = jwtDecode<TokenPayload>(token);
        const user = await getCurrentUser(decoded.sub);
        dispatch(setUserDetails(user));
      } catch {
        dispatch(clearUserDetails());
      }
    };

    restoreUser();
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profiles/>} />
             <Route path="/admin" element={<Admin/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;