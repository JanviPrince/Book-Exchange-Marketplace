export default function Auth({ registerForm, loginForm, setRegisterForm, setLoginForm, onRegister, onLogin }) {
  return (
    <div className="grid-two">
      <form className="card" onSubmit={onRegister}>
        <h2>Create Account</h2>
        <input
          placeholder="Name"
          value={registerForm.name}
          onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={registerForm.email}
          onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={registerForm.password}
          onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
          required
        />
        <button className="btn" type="submit">Register</button>
      </form>

      <form className="card" onSubmit={onLogin}>
        <h2>Welcome Back</h2>
        <input
          placeholder="Email"
          type="email"
          value={loginForm.email}
          onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={loginForm.password}
          onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
          required
        />
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}
