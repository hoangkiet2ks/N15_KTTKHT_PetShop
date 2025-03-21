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
      let users = JSON.parse(localStorage.getItem("users")) || []; // Lấy danh sách users hiện có

      // Tìm ID lớn nhất hiện tại và tăng lên 1 cho user mới
      const newId =
        users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;

      // Thêm tài khoản mới với ID mới tạo
      users.push({ id: newId, name, email, password });

      // Lưu lại danh sách users vào localStorage
      localStorage.setItem("users", JSON.stringify(users));

      // Lưu thông tin user đã đăng ký vào localStorage ngay sau khi sign up
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ id: newId, name, email })
      );
      alert("Sign Up Successful!");
      setIsSignUp(false); // Chuyển về màn hình đăng nhập sau khi đăng ký thành công
    }
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || []; // Lấy mảng users từ localStorage
    let user = users.find(
      (user) => user.email === emailSignIn && user.password === passwordSignIn
    );

    if (user) {
      // Nếu đăng nhập thành công, lưu thông tin user vào localStorage
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({id: user.id, name: user.name, email: user.email })
      );
      alert("Sign In Successful!");
      navigate("/"); // Điều hướng về trang chủ
      window.location.reload(); // Tải lại trang để cập nhật trạng thái
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  };

  const navigate = useNavigate();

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
