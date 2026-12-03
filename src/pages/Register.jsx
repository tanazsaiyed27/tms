
import "./Register.css";

// From Uiverse.io by Yaya12085 - https://uiverse.io/Yaya12085/short-turtle-53
// MIT License, Copyright (c) Yaya12085 (Yaya Mohamed)

function Register() {
  return (
    <form className="register-form">
      <p className="title">Register</p>

      <p className="message">
        Signup now and get full access to our app.
      </p>

      <div className="flex">
        <label>
          <input required placeholder=" " type="text" className="input" />
          <span>Firstname</span>
        </label>

        <label>
          <input required placeholder=" " type="text" className="input" />
          <span>Lastname</span>
        </label>
      </div>

      <label>
        <input required placeholder=" " type="email" className="input" />
        <span>Email</span>
      </label>

      <label>
        <input required placeholder=" " type="password" className="input" />
        <span>Password</span>
      </label>

      <label>
        <input required placeholder=" " type="password" className="input" />
        <span>Confirm password</span>
      </label>

      <button className="submit" type="submit">Submit</button>

      <p className="signin">
        Already have an account? <a href="/login">Signin</a>
      </p>
    </form>
  );
}

export default Register;
