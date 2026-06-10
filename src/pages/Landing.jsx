import "./Landing.css";
import { Link } from "react-router-dom";
function Landing() {
  return (
    <div className="container">
    <div className="content">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet.</p>
        <Link to="/register">
          <button className="create-btn">Create Account</button>
        </Link>
        <Link to="/login">
          <button className="login-btn">Already Registered? Login</button>
        </Link>
      </div>
    </div>
  );
}

export default Landing;