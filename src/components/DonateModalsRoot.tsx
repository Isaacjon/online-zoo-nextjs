"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth } from "@/components/AuthProvider";
import { CareModal } from "@/components/donate/CareModal";
import { DonateModalContext, type DonateModalApi } from "@/components/donate/DonateModalContext";
import { PRESET_AMOUNTS, SUCCESS_MSG, ERROR_MSG } from "@/components/donate/donateModalConstants";
import { GiveModalStep1 } from "@/components/donate/GiveModalStep1";
import { GiveModalStep2 } from "@/components/donate/GiveModalStep2";
import { GiveModalStep3 } from "@/components/donate/GiveModalStep3";
import { getPets, submitDonation } from "@/lib/api/api";
import type { Pet } from "@/lib/api/types";
import { getProfile, isLoggedIn } from "@/lib/auth";
import { formatCardDigits } from "@/lib/donate-modal/formatCard";
import {
  validateCard,
  validateCvv,
  validateEmail,
  validateExp,
  validateName,
  validateOtherAmount,
} from "@/lib/donate-modal/validation";
import {
  getSavedCards,
  maskCardNumber,
  saveCard,
  type SavedCard,
} from "@/lib/donate-modal/storage";

type Step = 1 | 2 | 3;

export function DonateModalProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const loggedIn = profile !== null;

  const [careOpen, setCareOpen] = useState(false);
  const [giveOpen, setGiveOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [pets, setPets] = useState<Pet[]>([]);
  const [petsLoading, setPetsLoading] = useState(false);
  const [petsFetchFailed, setPetsFetchFailed] = useState(false);
  const [activePresetKey, setActivePresetKey] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [selectedPetId, setSelectedPetId] = useState<number | null>(null);
  const [selectedPetLabel, setSelectedPetLabel] = useState("");
  const [selectOpen, setSelectOpen] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [card, setCard] = useState("");
  const [cvv, setCvv] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [saveCardChecked, setSaveCardChecked] = useState(false);
  const [savedCardId, setSavedCardId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; isError: boolean } | null>(
    null
  );
  const [customRowInvalid, setCustomRowInvalid] = useState(false);
  const [customErrorText, setCustomErrorText] = useState("");
  const [nameFieldInvalid, setNameFieldInvalid] = useState(false);
  const [nameErrorText, setNameErrorText] = useState("");
  const [emailFieldInvalid, setEmailFieldInvalid] = useState(false);
  const [emailErrorText, setEmailErrorText] = useState("");
  const [cardFieldInvalid, setCardFieldInvalid] = useState(false);
  const [cardErrorText, setCardErrorText] = useState("");
  const [cvvFieldInvalid, setCvvFieldInvalid] = useState(false);
  const [cvvErrorText, setCvvErrorText] = useState("");
  const [expFieldInvalid, setExpFieldInvalid] = useState(false);
  const [expErrorText, setExpErrorText] = useState("");

  const selectWrapRef = useRef<HTMLDivElement>(null);
  const successCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetForm = useCallback(() => {
    setStep(1);
    setActivePresetKey(null);
    setCustomAmount("");
    setSelectedPetId(null);
    setSelectedPetLabel("");
    setSelectOpen(false);
    setMonthly(false);
    setName("");
    setEmail("");
    setCard("");
    setCvv("");
    setExpMonth("");
    setExpYear("");
    setSaveCardChecked(false);
    setSavedCardId("");
    setToast(null);
    setCustomRowInvalid(false);
    setCustomErrorText("");
    setNameFieldInvalid(false);
    setNameErrorText("");
    setEmailFieldInvalid(false);
    setEmailErrorText("");
    setCardFieldInvalid(false);
    setCardErrorText("");
    setCvvFieldInvalid(false);
    setCvvErrorText("");
    setExpFieldInvalid(false);
    setExpErrorText("");
  }, []);

  const loadPets = useCallback(async () => {
    setPetsLoading(true);
    setPetsFetchFailed(false);
    try {
      const res = await getPets();
      setPets(res.data ?? []);
    } catch {
      setPets([]);
      setPetsFetchFailed(true);
    } finally {
      setPetsLoading(false);
    }
  }, []);

  const openGive = useCallback(
    (initialAmount?: string) => {
      setCareOpen(false);
      setGiveOpen(true);
      resetForm();
      if (initialAmount === "custom") {
        setActivePresetKey("custom");
      } else if (
        initialAmount &&
        (PRESET_AMOUNTS as readonly string[]).includes(initialAmount)
      ) {
        setActivePresetKey(initialAmount);
      }
      void loadPets();
    },
    [loadPets, resetForm]
  );

  const closeGive = useCallback(() => {
    if (successCloseTimeoutRef.current !== null) {
      clearTimeout(successCloseTimeoutRef.current);
      successCloseTimeoutRef.current = null;
    }
    setGiveOpen(false);
    setSelectOpen(false);
    resetForm();
  }, [resetForm]);

  const openCare = useCallback(() => {
    setGiveOpen(false);
    setCareOpen(true);
  }, []);

  const closeCare = useCallback(() => {
    setCareOpen(false);
  }, []);

  useEffect(() => {
    if (!careOpen && !giveOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (careOpen) closeCare();
      else if (giveOpen) closeGive();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [careOpen, giveOpen, closeCare, closeGive]);

  useEffect(() => {
    return () => {
      if (successCloseTimeoutRef.current !== null) {
        clearTimeout(successCloseTimeoutRef.current);
        successCloseTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (giveOpen) {
      document.body.classList.add("give-modal-open");
      document.body.classList.remove("care-modal-open");
    } else if (careOpen) {
      document.body.classList.add("care-modal-open");
      document.body.classList.remove("give-modal-open");
    } else {
      document.body.classList.remove("give-modal-open", "care-modal-open");
    }
    return () => {
      document.body.classList.remove("give-modal-open", "care-modal-open");
    };
  }, [giveOpen, careOpen]);

  useEffect(() => {
    if (!selectOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (!selectWrapRef.current?.contains(e.target as Node)) setSelectOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => window.removeEventListener("pointerdown", onPointerDown, true);
  }, [selectOpen]);

  useEffect(() => {
    if (step === 2 && giveOpen) {
      const p = getProfile();
      if (p) {
        setName(p.name);
        setEmail(p.email);
      }
    }
  }, [step, giveOpen]);

  const savedCards = loggedIn ? getSavedCards() : [];

  const showSavedCards = loggedIn && savedCards.length > 0 && step === 3;

  const getSelectedAmount = useCallback((): number | null => {
    if (activePresetKey && activePresetKey !== "custom") {
      const n = parseInt(activePresetKey, 10);
      return Number.isFinite(n) && n > 0 ? n : null;
    }
    if (activePresetKey === "custom") {
      const err = validateOtherAmount(customAmount);
      if (err) return null;
      const n = parseFloat(customAmount.trim());
      return n > 0 ? n : null;
    }
    return null;
  }, [activePresetKey, customAmount]);

  const isStep1Valid =
    getSelectedAmount() !== null && selectedPetId !== null;

  const isStep2Valid =
    validateName(name) === null && validateEmail(email) === null;

  const isStep3Valid = useMemo(
    () =>
      validateCard(card) === null &&
      validateCvv(cvv) === null &&
      validateExp(expMonth, expYear) === null,
    [card, cvv, expMonth, expYear]
  );

  function setPreset(value: string) {
    setActivePresetKey(value);
    if (value !== "custom") setCustomAmount("");
  }

  function onCustomInput(v: string) {
    let val = v;
    if (/^0+\d/.test(val)) val = val.replace(/^0+(?=\d)/, "");
    const dotIdx = val.indexOf(".");
    if (dotIdx !== -1 && val.length - dotIdx - 1 > 2) {
      val = val.slice(0, dotIdx + 3);
    }
    const trimmed = val.trim();
    if (trimmed && trimmed !== "0" && parseFloat(trimmed) === 0 && !trimmed.endsWith(".")) {
      val = "";
    }
    setCustomAmount(val);
    if (val.trim()) setPreset("custom");
    if (val.trim()) {
      const err = validateOtherAmount(val);
      if (err) {
        setCustomRowInvalid(true);
        setCustomErrorText(err);
      } else {
        setCustomRowInvalid(false);
        setCustomErrorText("");
      }
    } else {
      setCustomRowInvalid(false);
      setCustomErrorText("");
    }
  }

  function fillFromSaved(c: SavedCard) {
    setCard(formatCardDigits(c.cardNumber));
    setCvv(c.cvv);
    setExpMonth(c.expMonth);
    setExpYear(c.expYear);
  }

  async function onSubmit() {
    const amount = getSelectedAmount();
    if (!amount || !selectedPetId) return;
    if (!isStep3Valid) return;

    const shouldSave = saveCardChecked && isLoggedIn();
    const cardNum = card.replace(/\s/g, "");

    if (shouldSave && cardNum.length === 16) {
      saveCard({
        last4: cardNum.slice(-4),
        masked: maskCardNumber(cardNum),
        cardNumber: cardNum,
        expMonth,
        expYear,
        cvv,
      });
    }

    setSubmitting(true);
    try {
      await submitDonation({
        name: name.trim(),
        email: email.trim(),
        amount,
        petId: selectedPetId,
      });
      setToast({
        message: SUCCESS_MSG.replace("[amount]", `$${amount}`).replace(
          "[pet name]",
          selectedPetLabel || "your chosen pet"
        ),
        isError: false,
      });
      if (successCloseTimeoutRef.current !== null) {
        clearTimeout(successCloseTimeoutRef.current);
      }
      successCloseTimeoutRef.current = setTimeout(() => {
        successCloseTimeoutRef.current = null;
        closeGive();
      }, 2500);
    } catch {
      setToast({ message: ERROR_MSG, isError: true });
    } finally {
      setSubmitting(false);
    }
  }

  function pickPet(pet: Pet) {
    setSelectedPetId(pet.id);
    setSelectedPetLabel(`${pet.name} (${pet.commonName})`);
    setSelectOpen(false);
  }

  const donateApi = useMemo<DonateModalApi>(
    () => ({
      openGive,
      openCare,
    }),
    [openGive, openCare]
  );

  return (
    <DonateModalContext.Provider value={donateApi}>
      {children}
      <CareModal careOpen={careOpen} closeCare={closeCare} openGive={openGive} />

      <div
        className={`give-modal${giveOpen ? " is-open" : ""}`}
        id="give-modal"
        aria-hidden={!giveOpen}
      >
        <div className="give-modal__backdrop" onClick={closeGive} role="presentation" />
        <div
          className="give-modal__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="give-modal-title"
        >
          {toast ? (
            <div
              className={`give-modal__toast${toast.isError ? " give-modal__toast--error" : ""} give-modal__toast--visible`}
            >
              {toast.message}
            </div>
          ) : null}

          <header className="give-modal__header">
            <h2 className="give-modal__heading" id="give-modal-title">
              MAKE YOUR DONATION
            </h2>
          </header>

          <GiveModalStep1
            step={step}
            activePresetKey={activePresetKey}
            setPreset={setPreset}
            customAmount={customAmount}
            onCustomInput={onCustomInput}
            customRowInvalid={customRowInvalid}
            customErrorText={customErrorText}
            selectWrapRef={selectWrapRef}
            selectOpen={selectOpen}
            setSelectOpen={setSelectOpen}
            selectedPetId={selectedPetId}
            selectedPetLabel={selectedPetLabel}
            pets={pets}
            petsLoading={petsLoading}
            petsFetchFailed={petsFetchFailed}
            loadPets={loadPets}
            pickPet={pickPet}
            monthly={monthly}
            setMonthly={setMonthly}
            isStep1Valid={isStep1Valid}
            setStep={setStep}
          />

          <GiveModalStep2
            step={step}
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            nameFieldInvalid={nameFieldInvalid}
            nameErrorText={nameErrorText}
            setNameFieldInvalid={setNameFieldInvalid}
            setNameErrorText={setNameErrorText}
            emailFieldInvalid={emailFieldInvalid}
            emailErrorText={emailErrorText}
            setEmailFieldInvalid={setEmailFieldInvalid}
            setEmailErrorText={setEmailErrorText}
            isStep2Valid={isStep2Valid}
            setStep={setStep}
          />

          <GiveModalStep3
            step={step}
            showSaveCardCheckbox={loggedIn}
            showSavedCards={showSavedCards}
            savedCards={savedCards}
            savedCardId={savedCardId}
            setSavedCardId={setSavedCardId}
            fillFromSaved={fillFromSaved}
            card={card}
            setCard={setCard}
            cvv={cvv}
            setCvv={setCvv}
            expMonth={expMonth}
            setExpMonth={setExpMonth}
            expYear={expYear}
            setExpYear={setExpYear}
            cardFieldInvalid={cardFieldInvalid}
            cardErrorText={cardErrorText}
            setCardFieldInvalid={setCardFieldInvalid}
            setCardErrorText={setCardErrorText}
            cvvFieldInvalid={cvvFieldInvalid}
            cvvErrorText={cvvErrorText}
            setCvvFieldInvalid={setCvvFieldInvalid}
            setCvvErrorText={setCvvErrorText}
            expFieldInvalid={expFieldInvalid}
            expErrorText={expErrorText}
            setExpFieldInvalid={setExpFieldInvalid}
            setExpErrorText={setExpErrorText}
            saveCardChecked={saveCardChecked}
            setSaveCardChecked={setSaveCardChecked}
            isStep3Valid={isStep3Valid}
            submitting={submitting}
            onSubmit={onSubmit}
            setStep={setStep}
          />
        </div>
      </div>
    </DonateModalContext.Provider>
  );
}

/** @deprecated */
export const DonateModalsRoot = DonateModalProvider;

export { useDonateModal } from "@/components/donate/DonateModalContext";
