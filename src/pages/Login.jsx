import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="login-container">
      <h1>Sign in to your PopX account</h1>

      <p>Lorem ipsm dolor sit amet, consectetur adipiscing elit.</p>

      <input type="email" placeholder="Email Address" />
      <br /><br />

      <input type="password" placeholder="Password" />
      <br /><br />

      <Link to="/account">
        <button>Login</button>
      </Link>
    </div>
  );
}

export default Login;