import { validateEmail, validateName } from "@/lib/donate-modal/validation";

export type GiveModalStep2Props = {
  step: 1 | 2 | 3;
  name: string;
  setName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  nameFieldInvalid: boolean;
  nameErrorText: string;
  setNameFieldInvalid: (invalid: boolean) => void;
  setNameErrorText: (text: string) => void;
  emailFieldInvalid: boolean;
  emailErrorText: string;
  setEmailFieldInvalid: (invalid: boolean) => void;
  setEmailErrorText: (text: string) => void;
  isStep2Valid: boolean;
  setStep: (step: 1 | 2 | 3) => void;
};

export function GiveModalStep2({
  step,
  name,
  setName,
  email,
  setEmail,
  nameFieldInvalid,
  nameErrorText,
  setNameFieldInvalid,
  setNameErrorText,
  emailFieldInvalid,
  emailErrorText,
  setEmailFieldInvalid,
  setEmailErrorText,
  isStep2Valid,
  setStep,
}: GiveModalStep2Props) {
  return (
    <div
      className={`give-modal__step${step === 2 ? " give-modal__step--active" : ""}`}
      data-step="2"
    >
      <h3 className="give-modal__section-heading">Billing Information:</h3>
      <div className="give-modal__section-content">
        <div className={`give-modal__field${nameFieldInvalid ? " give-modal__field--invalid" : ""}`}>
          <p className="give-modal__label">
            <span className="give-modal__asterisk">*</span> Your Name
          </p>
          <input
            className="give-modal__input give-modal__input-name"
            type="text"
            placeholder="First and last name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => {
              const msg = validateName(name);
              if (msg) {
                setNameFieldInvalid(true);
                setNameErrorText(msg);
              } else {
                setNameFieldInvalid(false);
                setNameErrorText("");
              }
            }}
            onFocus={() => {
              setNameFieldInvalid(false);
              setNameErrorText("");
            }}
          />
          <span className="give-modal__error" hidden={!nameErrorText} aria-live="polite">
            {nameErrorText}
          </span>
        </div>
        <div className={`give-modal__field${emailFieldInvalid ? " give-modal__field--invalid" : ""}`}>
          <p className="give-modal__label">
            <span className="give-modal__asterisk">*</span> Your Email Address
          </p>
          <input
            className="give-modal__input give-modal__input-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => {
              const msg = validateEmail(email);
              if (msg) {
                setEmailFieldInvalid(true);
                setEmailErrorText(msg);
              } else {
                setEmailFieldInvalid(false);
                setEmailErrorText("");
              }
            }}
            onFocus={() => {
              setEmailFieldInvalid(false);
              setEmailErrorText("");
            }}
          />
          <span className="give-modal__error" hidden={!emailErrorText} aria-live="polite">
            {emailErrorText}
          </span>
        </div>
        <p className="give-modal__note">
          You will receive emails from the Online Zoo, including updates and news on the latest
          discoveries and translations. You can unsubscribe at any time.
        </p>
        <div className="give-modal__nav">
          <div className="give-modal__dots">
            <span className="give-modal__dot give-modal__dot--active" data-step="1" />
            <span className="give-modal__dot give-modal__dot--active" data-step="2" />
            <span className="give-modal__dot" data-step="3" />
          </div>
          <button className="give-modal__btn give-modal__btn--back" type="button" onClick={() => setStep(1)}>
            Back
          </button>
          <button
            className="give-modal__btn give-modal__btn--next"
            type="button"
            disabled={!isStep2Valid}
            onClick={() => isStep2Valid && setStep(3)}
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
}
