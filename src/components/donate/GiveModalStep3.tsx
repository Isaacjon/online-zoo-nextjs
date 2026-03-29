import { YEARS } from "@/components/donate/donateModalConstants";
import { formatCardDigits } from "@/lib/donate-modal/formatCard";
import type { SavedCard } from "@/lib/donate-modal/storage";
import { validateCard, validateCvv, validateExp } from "@/lib/donate-modal/validation";

const MONTHS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"] as const;

export type GiveModalStep3Props = {
  step: 1 | 2 | 3;
  showSaveCardCheckbox: boolean;
  showSavedCards: boolean;
  savedCards: SavedCard[];
  savedCardId: string;
  setSavedCardId: (id: string) => void;
  fillFromSaved: (card: SavedCard) => void;
  card: string;
  setCard: (value: string) => void;
  cvv: string;
  setCvv: (value: string) => void;
  expMonth: string;
  setExpMonth: (value: string) => void;
  expYear: string;
  setExpYear: (value: string) => void;
  cardFieldInvalid: boolean;
  cardErrorText: string;
  setCardFieldInvalid: (invalid: boolean) => void;
  setCardErrorText: (text: string) => void;
  cvvFieldInvalid: boolean;
  cvvErrorText: string;
  setCvvFieldInvalid: (invalid: boolean) => void;
  setCvvErrorText: (text: string) => void;
  expFieldInvalid: boolean;
  expErrorText: string;
  setExpFieldInvalid: (invalid: boolean) => void;
  setExpErrorText: (text: string) => void;
  saveCardChecked: boolean;
  setSaveCardChecked: (checked: boolean) => void;
  isStep3Valid: boolean;
  submitting: boolean;
  onSubmit: () => void | Promise<void>;
  setStep: (step: 1 | 2 | 3) => void;
};

export function GiveModalStep3({
  step,
  showSaveCardCheckbox,
  showSavedCards,
  savedCards,
  savedCardId,
  setSavedCardId,
  fillFromSaved,
  card,
  setCard,
  cvv,
  setCvv,
  expMonth,
  setExpMonth,
  expYear,
  setExpYear,
  cardFieldInvalid,
  cardErrorText,
  setCardFieldInvalid,
  setCardErrorText,
  cvvFieldInvalid,
  cvvErrorText,
  setCvvFieldInvalid,
  setCvvErrorText,
  expFieldInvalid,
  expErrorText,
  setExpFieldInvalid,
  setExpErrorText,
  saveCardChecked,
  setSaveCardChecked,
  isStep3Valid,
  submitting,
  onSubmit,
  setStep,
}: GiveModalStep3Props) {
  return (
    <div
      className={`give-modal__step${step === 3 ? " give-modal__step--active" : ""}`}
      data-step="3"
    >
      <h3 className="give-modal__section-heading">Payment Information:</h3>
      <div className="give-modal__section-content">
        <div
          className={`give-modal__saved-cards-wrap${!showSavedCards ? " give-modal__saved-cards-wrap--hidden" : ""}`}
        >
          <p className="give-modal__label">Saved cards</p>
          <select
            className="give-modal__saved-cards-select give-modal__select-native"
            value={savedCardId}
            onChange={(e) => {
              const id = e.target.value;
              setSavedCardId(id);
              const c = savedCards.find((x) => x.id === id);
              if (c) fillFromSaved(c);
            }}
          >
            <option value="">Select a saved card</option>
            {savedCards.map((c) => (
              <option key={c.id} value={c.id}>
                {c.masked}
              </option>
            ))}
          </select>
        </div>
        <div className="give-modal__card-fields-wrap">
          <div className="give-modal__fields-row">
            <div className={`give-modal__field${cardFieldInvalid ? " give-modal__field--invalid" : ""}`}>
              <p className="give-modal__label">
                <span className="give-modal__asterisk">*</span> Credit Card Number
              </p>
              <input
                className="give-modal__input give-modal__input-card"
                type="text"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                value={card}
                onChange={(e) => {
                  setCard(formatCardDigits(e.target.value));
                }}
                onBlur={() => {
                  const msg = validateCard(card);
                  if (msg) {
                    setCardFieldInvalid(true);
                    setCardErrorText(msg);
                  } else {
                    setCardFieldInvalid(false);
                    setCardErrorText("");
                  }
                }}
                onFocus={() => {
                  setCardFieldInvalid(false);
                  setCardErrorText("");
                }}
              />
              <span className="give-modal__error" hidden={!cardErrorText} aria-live="polite">
                {cardErrorText}
              </span>
            </div>
            <div className={`give-modal__field${cvvFieldInvalid ? " give-modal__field--invalid" : ""}`}>
              <p className="give-modal__label">
                <span className="give-modal__asterisk">*</span> CVV Number
              </p>
              <input
                className="give-modal__input give-modal__input-cvv"
                type="text"
                placeholder="123"
                maxLength={3}
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                onBlur={() => {
                  const msg = validateCvv(cvv);
                  if (msg) {
                    setCvvFieldInvalid(true);
                    setCvvErrorText(msg);
                  } else {
                    setCvvFieldInvalid(false);
                    setCvvErrorText("");
                  }
                }}
                onFocus={() => {
                  setCvvFieldInvalid(false);
                  setCvvErrorText("");
                }}
              />
              <span className="give-modal__error" hidden={!cvvErrorText} aria-live="polite">
                {cvvErrorText}
              </span>
            </div>
          </div>
          <div className={`give-modal__field give-modal__field--full${expFieldInvalid ? " give-modal__field--invalid" : ""}`}>
            <p className="give-modal__label">
              <span className="give-modal__asterisk">*</span> Expiration Date
            </p>
            <div className="give-modal__date-row">
              <div className="give-modal__select-wrap give-modal__select-wrap--native">
                <select
                  className={`give-modal__select-native give-modal__select-month${!expMonth ? " give-modal__select-native--empty" : ""}`}
                  value={expMonth}
                  onChange={(e) => {
                    setExpMonth(e.target.value);
                    const msg = validateExp(e.target.value, expYear);
                    if (msg) {
                      setExpFieldInvalid(true);
                      setExpErrorText(msg);
                    } else {
                      setExpFieldInvalid(false);
                      setExpErrorText("");
                    }
                  }}
                >
                  <option value="">Month</option>
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="give-modal__select-wrap give-modal__select-wrap--native">
                <select
                  className={`give-modal__select-native give-modal__select-year${!expYear ? " give-modal__select-native--empty" : ""}`}
                  value={expYear}
                  onChange={(e) => {
                    setExpYear(e.target.value);
                    const msg = validateExp(expMonth, e.target.value);
                    if (msg) {
                      setExpFieldInvalid(true);
                      setExpErrorText(msg);
                    } else {
                      setExpFieldInvalid(false);
                      setExpErrorText("");
                    }
                  }}
                >
                  <option value="">Year</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <span className="give-modal__error" hidden={!expErrorText} aria-live="polite">
              {expErrorText}
            </span>
          </div>
          <label
            className={`give-modal__checkbox-wrap give-modal__save-card-wrap${!showSaveCardCheckbox ? " give-modal__save-card-wrap--hidden" : ""}`}
          >
            <input
              className="give-modal__checkbox give-modal__save-card"
              type="checkbox"
              checked={saveCardChecked}
              onChange={(e) => setSaveCardChecked(e.target.checked)}
            />
            <span className="give-modal__checkbox-box">
              <img
                src="/assets/icons/check.svg"
                alt=""
                className="give-modal__checkbox-icon"
                width={14}
                height={11}
              />
            </span>
            <span className="give-modal__checkbox-text">Save card info for future donations</span>
          </label>
        </div>
        <div className="give-modal__nav">
          <div className="give-modal__dots">
            <span className="give-modal__dot give-modal__dot--active" data-step="1" />
            <span className="give-modal__dot give-modal__dot--active" data-step="2" />
            <span className="give-modal__dot give-modal__dot--active" data-step="3" />
          </div>
          <button className="give-modal__btn give-modal__btn--back" type="button" onClick={() => setStep(2)}>
            Back
          </button>
          <button
            className="give-modal__btn give-modal__btn--submit"
            type="button"
            disabled={!isStep3Valid || submitting}
            onClick={() => void onSubmit()}
          >
            COMPLETE DONATION
          </button>
        </div>
      </div>
    </div>
  );
}
