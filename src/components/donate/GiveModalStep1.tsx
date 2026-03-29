import type { Dispatch, RefObject, SetStateAction } from "react";
import type { Pet } from "@/lib/api/types";
import { PRESET_AMOUNTS } from "@/components/donate/donateModalConstants";

export type GiveModalStep1Props = {
  step: 1 | 2 | 3;
  activePresetKey: string | null;
  setPreset: (value: string) => void;
  customAmount: string;
  onCustomInput: (value: string) => void;
  customRowInvalid: boolean;
  customErrorText: string;
  selectWrapRef: RefObject<HTMLDivElement | null>;
  selectOpen: boolean;
  setSelectOpen: Dispatch<SetStateAction<boolean>>;
  selectedPetId: number | null;
  selectedPetLabel: string;
  pets: Pet[];
  petsLoading: boolean;
  petsFetchFailed: boolean;
  loadPets: () => Promise<void>;
  pickPet: (pet: Pet) => void;
  monthly: boolean;
  setMonthly: (checked: boolean) => void;
  isStep1Valid: boolean;
  setStep: (step: 1 | 2 | 3) => void;
};

export function GiveModalStep1({
  step,
  activePresetKey,
  setPreset,
  customAmount,
  onCustomInput,
  customRowInvalid,
  customErrorText,
  selectWrapRef,
  selectOpen,
  setSelectOpen,
  selectedPetId,
  selectedPetLabel,
  pets,
  petsLoading,
  petsFetchFailed,
  loadPets,
  pickPet,
  monthly,
  setMonthly,
  isStep1Valid,
  setStep,
}: GiveModalStep1Props) {
  return (
    <div
      className={`give-modal__step${step === 1 ? " give-modal__step--active" : ""}`}
      data-step="1"
    >
      <h3 className="give-modal__section-heading">Donation Information:</h3>
      <div className="give-modal__section-content">
        <p className="give-modal__label give-modal__label--centered">
          <span className="give-modal__asterisk">*</span> Choose your donation amount:
        </p>
        <div className="give-modal__amount-grid">
          {PRESET_AMOUNTS.map((v) => (
            <button
              key={v}
              className={`give-modal__amount-option${activePresetKey === v ? " give-modal__amount-option--active" : ""}`}
              type="button"
              onClick={() => setPreset(v)}
            >
              ${v}
            </button>
          ))}
        </div>
        <div className={`give-modal__custom-row${customRowInvalid ? " give-modal__custom-row--invalid" : ""}`}>
          <button
            className={`give-modal__custom-btn${activePresetKey === "custom" ? " is-active" : ""}`}
            type="button"
            onClick={() => {
              setPreset("custom");
            }}
          >
            OTHER AMOUNT
          </button>
          <input
            className="give-modal__input give-modal__input--custom"
            type="text"
            inputMode="numeric"
            placeholder="Enter amount"
            maxLength={10}
            value={customAmount}
            onChange={(e) => onCustomInput(e.target.value)}
            onBeforeInput={(e) => {
              const data = (e.nativeEvent as InputEvent).data ?? "";
              if (/[-eE+]/.test(data)) e.preventDefault();
            }}
          />
          <span className="give-modal__error" hidden={!customErrorText} aria-live="polite">
            {customErrorText}
          </span>
        </div>
        <div className="give-modal__pet-row">
          <span className="give-modal__pet-label">FOR SPECIAL PET</span>
          <div
            className={`give-modal__select-wrap${selectedPetId ? " give-modal__select-wrap--chosen" : ""}${selectOpen ? " is-open" : ""}`}
            ref={selectWrapRef}
          >
            <button
              className="give-modal__select-trigger"
              type="button"
              aria-expanded={selectOpen}
              onClick={(e) => {
                e.stopPropagation();
                setSelectOpen((o) => !o);
              }}
            >
              <span className="give-modal__select-text">
                {selectedPetLabel || "Choose your favourite"}
              </span>
              <span className="give-modal__select-arrow" aria-hidden="true">
                <img src="/assets/icons/down-arrow.svg" alt="" width={17} height={10} />
              </span>
            </button>
            <ul className="give-modal__select-list">
              {petsLoading ? (
                <li className="give-modal__select-item">Loading…</li>
              ) : pets.length > 0 ? (
                pets.map((pet) => (
                  <li key={pet.id}>
                    <button
                      type="button"
                      className={`give-modal__select-item${selectedPetId === pet.id ? " give-modal__select-item--chosen" : ""}`}
                      onClick={() => pickPet(pet)}
                    >
                      {pet.name} ({pet.commonName})
                    </button>
                  </li>
                ))
              ) : petsFetchFailed ? (
                <li>
                  <button
                    type="button"
                    className="give-modal__select-item give-modal__select-item--retry"
                    onClick={() => void loadPets()}
                  >
                    Unable to load pets. Tap to retry
                  </button>
                </li>
              ) : (
                <li className="give-modal__select-item">No pets</li>
              )}
            </ul>
          </div>
        </div>
        <label className="give-modal__checkbox-wrap">
          <input
            className="give-modal__checkbox"
            type="checkbox"
            checked={monthly}
            onChange={(e) => setMonthly(e.target.checked)}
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
          <span className="give-modal__checkbox-text">Make this a monthly recurring gift</span>
        </label>
        <div className="give-modal__nav">
          <div className="give-modal__dots">
            <span
              className={`give-modal__dot${step >= 1 ? " give-modal__dot--active" : ""}`}
              data-step="1"
            />
            <span
              className={`give-modal__dot${step >= 2 ? " give-modal__dot--active" : ""}`}
              data-step="2"
            />
            <span
              className={`give-modal__dot${step >= 3 ? " give-modal__dot--active" : ""}`}
              data-step="3"
            />
          </div>
          <span className="give-modal__spacer" />
          <button
            className="give-modal__btn give-modal__btn--next btn_turquoise"
            type="button"
            disabled={!isStep1Valid}
            onClick={() => isStep1Valid && setStep(2)}
          >
            NEXT
            <span className="give-modal__btn-arrow">
              <img src="/assets/icons/union.svg" alt="" width={24} height={22} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
