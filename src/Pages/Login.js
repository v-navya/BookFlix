import "./Login.css";
const Login = () => {
  return (
    <div className="login-page">
  <div className="login-card">
    <h1>Login</h1>

    <input type="email" placeholder="Enter Email" />
    <input type="password" placeholder="Enter Password" />

    <button>Login</button>
  </div>
</div>
  );
}

export default Login;