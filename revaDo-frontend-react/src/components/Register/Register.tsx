import { useState } from "react";
import { Link } from "react-router-dom";
import type { RegisterRequest } from "../../data/RegisterRequest";
import { register } from "../../services/AuthService";


export default function Register() {

  const [form, setForm] = useState<RegisterRequest>({
    username: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {
      username: "",
      email: "",
      password: ""
    };

    if (!form.username) {
      newErrors.username = "Username required";
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return !newErrors.username && !newErrors.email && !newErrors.password;
  };

  const onSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (validate()) {
       register(form)
        .then(() => {
            alert("Registration successful! Please login.");
            window.location.href = "/login";
        })
    }
  };

  return (
    <section className="userRegistration mt-5">
      <div className="container w-50">
        <h5 className="text-center mb-3">User Registration</h5>

        <div className="card">
          <div className="card-body">

            <form onSubmit={onSubmit}>

              {/* Username */}
              <div className="mb-3">
                <label className="form-label">Username</label>

                <input
                  type="text"
                  name="username"
                  placeholder="Please enter your username"
                  className="form-control"
                  value={form.username}
                  onChange={handleChange}
                />

                {errors.username && (
                  <small className="text-danger">{errors.username}</small>
                )}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  className="form-control"
                  value={form.password}
                  onChange={handleChange}
                />

                {errors.password && (
                  <small className="text-danger">{errors.password}</small>
                )}
              </div>

              <button type="submit" className="btn btn-primary">
                Register
              </button>

            </form>

            <p className="mt-3 text-center">
              <span className="text-muted">Already have an account?</span>
              <Link to="/login" className="text-primary ms-1">
                Login
              </Link>
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}