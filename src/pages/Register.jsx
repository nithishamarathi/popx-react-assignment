import "./Register.css";
import { Link } from "react-router-dom";
function Register() {
  return (
  <>
  <div className="register-container">
  <h2>Create your PopX account</h2>

  <input type="text" placeholder="Full Name" />
  <input type="text" placeholder="Phone Number" />
  <input type="email" placeholder="Email Address" />
  <input type="password" placeholder="Password" />
  <input type="text" placeholder="Company Name" />

  <p>Are you an Agency?</p>

  <label>
    <input type="radio" name="agency" /> Yes
  </label>

  <label>
    <input type="radio" name="agency" /> No
  </label>
    <Link to="/account">
  <button>Create Account</button>
  </Link>
</div>
</>
  );  
}

export default Register;