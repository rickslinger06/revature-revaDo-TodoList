/* eslint-disable @typescript-eslint/no-explicit-any */
import { jwtDecode } from "jwt-decode";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../app/store";
import type { LoginRequest } from "../../data/LoginRequest";
import { setUserDetails } from "../../features/user/userSlice";
import { getCurrentUser, login } from "../../services/AuthService";

type TokenPayload = {
  sub: string;
  role: string;
};


const  Login = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState<LoginRequest>({
    username: "",
    password: "",
  });

  const[errorMessage,setErrorMessage] = useState("");

  const handleChanges = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validate = () => {
    let isValid = true;

    const newErrors: LoginRequest = {
      username: "",
      password: "",
    };

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
      isValid = false;
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!validate()) return;

  try {
    const data = await login(form);

    const accessToken = data.accessToken;
    localStorage.setItem("accessToken", accessToken);

    const decoded = jwtDecode<TokenPayload>(accessToken);
    const userId = decoded.sub;

    const userDetails = await getCurrentUser(userId);

    dispatch(setUserDetails(userDetails));

    navigate("/dashboard");

  } catch (err: any) {
    if (err.response?.status === 401 || err.response?.status === 500) {
      setErrorMessage("Invalid Username or Password");
    } else {
      setErrorMessage("An error occurred. Please try again.");
    }
  }
};

  return (
    <>
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <div className="card">
        <div className="card-body">
          <h4 className="card-title text-center mb-4">Login</h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                className="form-control"
                onChange={handleChanges}
                type="text"
                name="username"
                value={form.username}
                placeholder="Enter Username"
              />
              {errors.username && (
                <div className="text-danger mt-1">{errors.username}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                className="form-control"
                onChange={handleChanges}
                type="password"
                name="password"
                value={form.password}
                placeholder="Enter Password"
              />
              {errors.password && (
                <div className="text-danger mt-1">{errors.password}</div>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>
          <div>
            {errorMessage && (
                <div className="text-danger mt-3 text-center muted">{errorMessage}</div>
            )}
          </div>
        </div>
           <div className="text-center mb-3">
            <Link to={"/register"} className="text-muted small">Create an account</Link>
        </div>
      </div>
      
    </div>
    </>
  );
}

export default Login;