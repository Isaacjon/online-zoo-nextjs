"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { login as authLogin } from "@/lib/auth";
import {
  FORM_ERROR_MESSAGE,
  validateLogin,
  validatePassword,
} from "./validation";
import "./sign-in.css";

const INVALID = "feedback-form__row--invalid";

export function SignInMain() {
  const router = useRouter();
  const { syncFromStorage } = useAuth();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loginReadOnly, setLoginReadOnly] = useState(true);
  const [passwordReadOnly, setPasswordReadOnly] = useState(true);
  const [loginInvalid, setLoginInvalid] = useState(false);
  const [passwordInvalid, setPasswordInvalid] = useState(false);
  const [loginErrorText, setLoginErrorText] = useState("");
  const [passwordErrorText, setPasswordErrorText] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const skipBlurRef = useRef(false);

  const isFormValid =
    validateLogin(login.trim()) === null && validatePassword(password) === null;

  function handleLoginBlur() {
    if (skipBlurRef.current) {
      skipBlurRef.current = false;
      return;
    }
    const msg = validateLogin(login.trim());
    if (msg) {
      setLoginInvalid(true);
      setLoginErrorText(msg);
    } else {
      setLoginInvalid(false);
      setLoginErrorText("");
    }
  }

  function handlePasswordBlur() {
    if (skipBlurRef.current) {
      skipBlurRef.current = false;
      return;
    }
    const msg = validatePassword(password);
    if (msg) {
      setPasswordInvalid(true);
      setPasswordErrorText(msg);
    } else {
      setPasswordInvalid(false);
      setPasswordErrorText("");
    }
  }

  function handleLoginFocus() {
    setLoginReadOnly(false);
    setLoginInvalid(false);
    setLoginErrorText("");
    setFormError("");
  }

  function handlePasswordFocus() {
    setPasswordReadOnly(false);
    setPasswordInvalid(false);
    setPasswordErrorText("");
    setFormError("");
  }

  function preventSpace(e: React.KeyboardEvent) {
    if (e.key === " ") e.preventDefault();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    const loginMsg = validateLogin(login.trim());
    const passwordMsg = validatePassword(password);
    if (loginMsg) {
      setLoginInvalid(true);
      setLoginErrorText(loginMsg);
    } else {
      setLoginInvalid(false);
      setLoginErrorText("");
    }
    if (passwordMsg) {
      setPasswordInvalid(true);
      setPasswordErrorText(passwordMsg);
    } else {
      setPasswordInvalid(false);
      setPasswordErrorText("");
    }
    if (loginMsg || passwordMsg) return;

    setLoading(true);
    try {
      await authLogin({ login: login.trim(), password });
      syncFromStorage();
      router.push("/");
      router.refresh();
    } catch {
      setFormError(FORM_ERROR_MESSAGE);
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="touch" aria-labelledby="sign-in-heading">
        <div className="touch__inner container">
          <div className="touch__grid">
            <div className="touch__intro">
              <h2 id="sign-in-heading" className="touch__heading">
                Sign In
              </h2>
              <p className="touch__description">
                Sign in to your account to access your profile, save your favourite animals, and make
                donations. Don&apos;t have an account yet?
                <Link href="/register" className="touch__link">
                  Register here
                </Link>
                .
              </p>
            </div>

            <form className="touch__form feedback-form" noValidate autoComplete="off" onSubmit={handleSubmit}>
              <div
                className={`feedback-form__row${loginInvalid ? ` ${INVALID}` : ""}`}
                id="login-row"
              >
                <label htmlFor="sign-in-login" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Login
                </label>
                <div className="feedback-form__input-wrap">
                  <input
                    id="sign-in-login"
                    type="text"
                    className="feedback-form__input"
                    name="login"
                    placeholder="Enter your login"
                    autoComplete="off"
                    readOnly={loginReadOnly}
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    onBlur={handleLoginBlur}
                    onFocus={handleLoginFocus}
                    onKeyDown={preventSpace}
                  />
                  <img
                    src="/assets/icons/error.svg"
                    alt=""
                    className="feedback-form__error-icon"
                    width={24}
                    height={24}
                    aria-hidden="true"
                  />
                </div>
                <span className="feedback-form__error" id="login-error" role="alert">
                  {loginErrorText}
                </span>
              </div>
              <div
                className={`feedback-form__row${passwordInvalid ? ` ${INVALID}` : ""}`}
                id="password-row"
              >
                <label htmlFor="sign-in-password" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Password
                </label>
                <div className="feedback-form__input-wrap feedback-form__input-wrap--password">
                  <input
                    id="sign-in-password"
                    type={showPassword ? "text" : "password"}
                    className="feedback-form__input"
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="off"
                    readOnly={passwordReadOnly}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={handlePasswordBlur}
                    onFocus={handlePasswordFocus}
                    onKeyDown={preventSpace}
                  />
                  <button
                    type="button"
                    className="feedback-form__password-toggle"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    title={showPassword ? "Hide password" : "Show password"}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    <img
                      src={showPassword ? "/assets/icons/eye-off.svg" : "/assets/icons/eye.svg"}
                      alt=""
                      className="feedback-form__password-toggle-icon"
                      width={24}
                      height={24}
                      aria-hidden="true"
                    />
                  </button>
                  <img
                    src="/assets/icons/error.svg"
                    alt=""
                    className="feedback-form__error-icon"
                    width={24}
                    height={24}
                    aria-hidden="true"
                  />
                </div>
                <span className="feedback-form__error" id="password-error" role="alert">
                  {passwordErrorText}
                </span>
              </div>
              <span className="feedback-form__form-error" id="form-error" role="alert">
                {formError}
              </span>
              <button
                type="submit"
                className={`touch__submit btn_turquoise${loading ? " is-loading" : ""}`}
                id="sign-in-btn"
                disabled={!isFormValid || loading}
                onMouseDown={() => {
                  skipBlurRef.current = true;
                }}
              >
                <span className="sign-in-form__btn-text">SIGN IN</span>
                <img
                  src="/assets/icons/union.svg"
                  alt=""
                  width={24}
                  height={22}
                  className="btn__icon sign-in-form__btn-icon"
                />
                <span className="sign-in-form__loader" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
