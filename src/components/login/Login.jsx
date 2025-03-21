import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";
import "../../css/login/login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailSignIn, setEmailSignIn] = useState("");
  const [passwordSignIn, setPasswordSignIn] = useState("");
  const [error, setError] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordSignIn, setShowPasswordSignIn] = useState(false);

  useEffect(() => {
    setError({ name: "", email: "", password: "" });
  }, [name, email, password]);

  const validateInputs = () => {
    let isValid = true;
    let errors = { name: "", email: "", password: "" };
    const namePattern =
      /^(([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪửữựỳỵỷỹỲỴỶỸa-z]+\s)+([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪửữựỳỵỷỹỲỴỶỸa-z]+))$/;
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

    if (!name.match(namePattern)) {
      errors.name = "Invalid name!";
      isValid = false;
    }
    if (!email.match(emailPattern)) {
      errors.email = "Invalid email!";
      isValid = false;
    } else {
      let users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some((user) => user.email === email)) {
        errors.email = "Email đã được sử dụng!";
        isValid = false;
      }
    }
    if (!password.match(passwordPattern)) {
      errors.password = "Password không hợp lệ!";
      isValid = false;
    }

    setError(errors);
    return isValid;
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    if (validateInputs()) {
      let users = JSON.parse(localStorage.getItem("users")) || [];
      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign Up Successful!");
      setIsSignUp(false);
    }
  };

  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(
      (user) => user.email === emailSignIn && user.password === passwordSignIn
    );

    if (user) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ email: user.email })
      );
      alert("Sign In Successful!");
      navigate("/");
      window.location.reload(); // Cập nhật lại HeaderTop ngay sau khi đăng nhập
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <Container>
      <section className="section11">
        <div
          className={`container ${isSignUp ? "right-panel-active" : ""}`}
          id="container"
        >
          {/* Form Đăng Ký */}
          <div className="form-container sign-up-container">
            <form onSubmit={handleSignUp}>
              <h1 className="title">Create Account</h1>
              <input
                className="login_input"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ marginTop: "20px" }}
              />
              <p className="result-name" style={{ color: "red" }}>
                {error.name}
              </p>
              <input
                className="login_input"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="result-email" style={{ color: "red" }}>
                {error.email}
              </p>
              <div className="password-wrapper">
                <input
                  className="login_input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <p className="result-password" style={{ color: "red" }}>
                {error.password}
              </p>
              <button type="submit">Sign Up</button>
            </form>
          </div>
          {/* Form Đăng Nhập */}
          <div className="form-container sign-in-container">
            <form onSubmit={handleSignIn}>
              <h1 className="title">Sign in</h1>
              <input
                className="login_input"
                type="email"
                placeholder="Email"
                value={emailSignIn}
                onChange={(e) => setEmailSignIn(e.target.value)}
                style={{ marginTop: "20px" }}
              />
              <div
                className="password-wrapper"
                style={{ marginTop: "20px", marginBottom: "20px" }}
              >
                <input
                  className="login_input"
                  type={showPasswordSignIn ? "text" : "password"}
                  placeholder="Password"
                  value={passwordSignIn}
                  onChange={(e) => setPasswordSignIn(e.target.value)}
                />
                <span
                  onClick={() => setShowPasswordSignIn(!showPasswordSignIn)}
                >
                  {showPasswordSignIn ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <button type="submit">Sign In</button>
            </form>
          </div>
          {/* Overlay */}
          <div className="overlay-container">
            <div className="overlay">
              <div className="overlay-left overlay-panel">
                <h1>Welcome Back!</h1>
                <p>Register now to become our member!!!</p>
                <button className="ghost" onClick={() => setIsSignUp(false)}>
                  Sign In
                </button>
              </div>
              <div className="overlay-panel overlay-right">
                <h1>Hi, You!</h1>
                <p>Welcome to our shop!!!</p>
                <button className="ghost" onClick={() => setIsSignUp(true)}>
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Login;
