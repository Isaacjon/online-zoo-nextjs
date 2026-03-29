"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { ApiError } from "@/lib/api/client";
import { register as authRegister } from "@/lib/auth";
import {
  validateConfirmPassword,
  validateEmail,
  validateLogin,
  validateName,
  validatePassword,
} from "./validation";
import "./register.css";

const INVALID = "feedback-form__row--invalid";

type FieldKey = "login" | "password" | "confirm" | "name" | "email";

export function RegisterMain() {
  const router = useRouter();
  const { syncFromStorage } = useAuth();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ro, setRo] = useState({
    login: true,
    password: true,
    confirm: true,
    name: true,
    email: true,
  });
  const [inv, setInv] = useState<Record<FieldKey, boolean>>({
    login: false,
    password: false,
    confirm: false,
    name: false,
    email: false,
  });
  const [err, setErr] = useState<Record<FieldKey, string>>({
    login: "",
    password: "",
    confirm: "",
    name: "",
    email: "",
  });
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const skipBlurRef = useRef(false);

  const isFormValid =
    validateLogin(login.trim()) === null &&
    validatePassword(password) === null &&
    validateConfirmPassword(password, confirm) === null &&
    validateName(name.trim()) === null &&
    validateEmail(email.trim()) === null;

  function clearField(key: FieldKey) {
    setInv((s) => ({ ...s, [key]: false }));
    setErr((s) => ({ ...s, [key]: "" }));
    setFormError("");
  }

  function blurField(key: FieldKey) {
    if (skipBlurRef.current) {
      skipBlurRef.current = false;
      return;
    }
    let msg: string | null = null;
    if (key === "login") msg = validateLogin(login.trim());
    else if (key === "password") msg = validatePassword(password);
    else if (key === "confirm") msg = validateConfirmPassword(password, confirm);
    else if (key === "name") msg = validateName(name.trim());
    else if (key === "email") msg = validateEmail(email.trim());

    if (msg) {
      setInv((s) => ({ ...s, [key]: true }));
      setErr((s) => ({ ...s, [key]: msg }));
    } else {
      setInv((s) => ({ ...s, [key]: false }));
      setErr((s) => ({ ...s, [key]: "" }));
    }
  }

  function focusField(key: FieldKey) {
    setRo((s) => ({ ...s, [key]: false }));
    clearField(key);
  }

  function preventSpace(e: React.KeyboardEvent) {
    if (e.key === " ") e.preventDefault();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    const msgs = {
      login: validateLogin(login.trim()),
      password: validatePassword(password),
      confirm: validateConfirmPassword(password, confirm),
      name: validateName(name.trim()),
      email: validateEmail(email.trim()),
    } as const;
    (Object.keys(msgs) as FieldKey[]).forEach((k) => {
      const m = msgs[k];
      if (m) {
        setInv((s) => ({ ...s, [k]: true }));
        setErr((s) => ({ ...s, [k]: m }));
      } else {
        setInv((s) => ({ ...s, [k]: false }));
        setErr((s) => ({ ...s, [k]: "" }));
      }
    });
    if (Object.values(msgs).some(Boolean)) return;

    setLoading(true);
    try {
      await authRegister({
        login: login.trim(),
        password,
        name: name.trim(),
        email: email.trim(),
      });
      syncFromStorage();
      router.push("/");
      router.refresh();
    } catch (e: unknown) {
      const message =
        e instanceof ApiError ? e.message : "Something went wrong. Please, try again later.";
      setFormError(message);
      setLoading(false);
    }
  }

  return (
    <main>
      <section className="touch" aria-labelledby="register-heading">
        <div className="touch__inner container">
          <div className="touch__grid">
            <div className="touch__intro">
              <h2 id="register-heading" className="touch__heading">
                Registration
              </h2>
              <p className="touch__description">
                Create an account to access your profile, save your favourite animals, and make
                donations. Already have an account?
                <Link href="/sign-in" className="touch__link">
                  Sign in here
                </Link>
                .
              </p>
            </div>

            <form className="touch__form feedback-form" noValidate autoComplete="off" onSubmit={handleSubmit}>
              <div className={`feedback-form__row${inv.login ? ` ${INVALID}` : ""}`} id="register-login-row">
                <label htmlFor="register-login" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Login
                </label>
                <div className="feedback-form__input-wrap">
                  <input
                    id="register-login"
                    type="text"
                    className="feedback-form__input"
                    name="login"
                    placeholder="Enter your login"
                    autoComplete="off"
                    readOnly={ro.login}
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    onBlur={() => blurField("login")}
                    onFocus={() => focusField("login")}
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
                <span className="feedback-form__error" id="register-login-error" role="alert">
                  {err.login}
                </span>
              </div>

              <div className={`feedback-form__row${inv.password ? ` ${INVALID}` : ""}`} id="register-password-row">
                <label htmlFor="register-password" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Password
                </label>
                <div className="feedback-form__input-wrap feedback-form__input-wrap--password">
                  <input
                    id="register-password"
                    type={showPw ? "text" : "password"}
                    className="feedback-form__input"
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="off"
                    readOnly={ro.password}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => blurField("password")}
                    onFocus={() => focusField("password")}
                    onKeyDown={preventSpace}
                  />
                  <button
                    type="button"
                    id="register-password-toggle"
                    className="feedback-form__password-toggle"
                    aria-label={showPw ? "Hide password" : "Show password"}
                    title={showPw ? "Hide password" : "Show password"}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowPw((v) => !v)}
                  >
                    <img
                      src={showPw ? "/assets/icons/eye-off.svg" : "/assets/icons/eye.svg"}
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
                <span className="feedback-form__error" id="register-password-error" role="alert">
                  {err.password}
                </span>
              </div>

              <div className={`feedback-form__row${inv.confirm ? ` ${INVALID}` : ""}`} id="register-confirm-row">
                <label htmlFor="register-confirm" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Confirm Password
                </label>
                <div className="feedback-form__input-wrap feedback-form__input-wrap--password">
                  <input
                    id="register-confirm"
                    type={showConfirm ? "text" : "password"}
                    className="feedback-form__input"
                    name="confirm"
                    placeholder="Confirm your password"
                    autoComplete="off"
                    readOnly={ro.confirm}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    onBlur={() => blurField("confirm")}
                    onFocus={() => focusField("confirm")}
                    onKeyDown={preventSpace}
                  />
                  <button
                    type="button"
                    id="register-confirm-toggle"
                    className="feedback-form__password-toggle"
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    title={showConfirm ? "Hide password" : "Show password"}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowConfirm((v) => !v)}
                  >
                    <img
                      src={showConfirm ? "/assets/icons/eye-off.svg" : "/assets/icons/eye.svg"}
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
                <span className="feedback-form__error" id="register-confirm-error" role="alert">
                  {err.confirm}
                </span>
              </div>

              <div className={`feedback-form__row${inv.name ? ` ${INVALID}` : ""}`} id="register-name-row">
                <label htmlFor="register-name" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Name
                </label>
                <div className="feedback-form__input-wrap">
                  <input
                    id="register-name"
                    type="text"
                    className="feedback-form__input"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="off"
                    readOnly={ro.name}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => blurField("name")}
                    onFocus={() => focusField("name")}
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
                <span className="feedback-form__error" id="register-name-error" role="alert">
                  {err.name}
                </span>
              </div>

              <div className={`feedback-form__row${inv.email ? ` ${INVALID}` : ""}`} id="register-email-row">
                <label htmlFor="register-email" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">
                    *
                  </span>
                  Email
                </label>
                <div className="feedback-form__input-wrap">
                  <input
                    id="register-email"
                    type="email"
                    className="feedback-form__input"
                    name="email"
                    placeholder="Enter your email"
                    autoComplete="off"
                    readOnly={ro.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => blurField("email")}
                    onFocus={() => focusField("email")}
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
                <span className="feedback-form__error" id="register-email-error" role="alert">
                  {err.email}
                </span>
              </div>

              <span className="feedback-form__form-error" id="register-form-error" role="alert">
                {formError}
              </span>
              <button
                type="submit"
                className={`touch__submit btn_turquoise${loading ? " is-loading" : ""}`}
                id="register-btn"
                disabled={!isFormValid || loading}
                onMouseDown={() => {
                  skipBlurRef.current = true;
                }}
              >
                <span className="register-form__btn-text">REGISTER</span>
                <img
                  src="/assets/icons/union.svg"
                  alt=""
                  width={24}
                  height={22}
                  className="btn__icon register-form__btn-icon"
                />
                <span className="register-form__loader" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
