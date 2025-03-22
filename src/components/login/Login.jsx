import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";
import "../../css/login/login.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const namePattern = /^[a-zA-ZÀ-ỹ\s]{3,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailSignIn, setEmailSignIn] = useState("");
  const [passwordSignIn, setPasswordSignIn] = useState("");
  const [error, setError] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordSignIn, setShowPasswordSignIn] = useState(false);

  useEffect(() => {
    // Xóa lỗi khi người dùng nhập lại
    setError({ name: "", email: "", password: "", confirmPassword: "" });

    // Tự động điền thông tin đăng nhập nếu có trong localStorage
    const savedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (savedUser) {
      setEmailSignIn(savedUser.email || "");
      setPasswordSignIn(savedUser.password || ""); // Chỉ dùng nếu bạn lưu mật khẩu, nhưng không khuyến khích
    }
  }, [name, email, password, confirmPassword]);

  const validateInputs = () => {
    let isValid = true;
    let errors = { name: "", email: "", password: "", confirmPassword: "" };

    if (!name.trim().match(namePattern)) {
      errors.name = "Tên không hợp lệ!";
      isValid = false;
    }
    if (!email.match(emailPattern)) {
      errors.email = "Email không hợp lệ!";
      isValid = false;
    } else {
      let users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some((user) => user.email === email)) {
        errors.email = "Email đã được sử dụng!";
        isValid = false;
      }
    }
    if (!password.match(passwordPattern)) {
      errors.password =
        "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!";
      isValid = false;
    }
    if (password !== confirmPassword) {
      errors.confirmPassword = "Mật khẩu xác nhận không khớp!";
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

      alert("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
      setIsSignUp(false);

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      // Lưu thông tin user đã đăng ký vào localStorage ngay sau khi sign up
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ id: newId, name, email })
      );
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
        JSON.stringify({ id: user.id, name: user.name, email: user.email })
      );
      alert("Đăng nhập thành công!");
      navigate("/");
      setTimeout(() => window.location.reload(), 200); // Tránh lag UI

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

              <div className="password-wrapper">
                <input
                  className="login_input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <span onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <p className="result-password" style={{ color: "red" }}>
                {error.confirmPassword}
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
                style={{ margin: "20px auto" }}
              />

              <div className="password-wrapper">
                <input
                  className="login_input"
                  type={showPasswordSignIn ? "text" : "password"}
                  placeholder="Password"
                  value={passwordSignIn}
                  onChange={(e) => setPasswordSignIn(e.target.value)}
                  style={{ margin: "20px auto" }}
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
