import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUser } from "../redux/userSlice";
import { auth } from "../firebase/config";
import "./Inscription.css";

function Inscription() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      let user;

      if (isLogin) {
        const result = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        user = result.user;

      } else {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await updateProfile(result.user, {
          displayName: name
        });

        user = result.user;
      }

      dispatch(
        setUser({
          uid: user.uid,
          name: user.displayName || name,
          email: user.email
        })
      );

      navigate("/accueil");

    } catch (error) {
      console.error("Firebase error:", error);

      if (error.code === "auth/email-already-in-use") {
        setMessage("This email is already registered. Please login.");
      } else if (error.code === "auth/invalid-credential") {
        setMessage("Email or password is incorrect.");
      } else if (error.code === "auth/weak-password") {
        setMessage("Password must contain at least 6 characters.");
      } else if (error.code === "auth/invalid-email") {
        setMessage("Please enter a valid email address.");
      } else {
        setMessage("Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="logo">🍒 Cherry</div>

        <h1>{isLogin ? "Welcome Back!" : "Create your account"}</h1>

        <p className="subtitle">
          {isLogin
            ? "Login to continue sharing your moments."
            : "Join Cherry and share your moments."}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              setMessage("");
            }}
          >
            Sign Up
          </button>

          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              setMessage("");
            }}
          >
            Login
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <>
              <label htmlFor="name">Full name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label htmlFor="email">Email address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Create Account"}
          </button>

        </form>

        {message && (
          <p className="auth-message" role="alert">
            {message}
          </p>
        )}

        <p className="login-link">
          {isLogin
            ? "Don't have an account? "
            : "Already have an account? "}

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </a>
        </p>

      </div>

      <p className="footer-text">
        Share your world, one post at a time. 🍒
      </p>
    </div>
  );
}

export default Inscription;
