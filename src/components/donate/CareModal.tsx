import { CARE_QUICK_AMOUNTS } from "@/components/donate/donateModalConstants";

type CareModalProps = {
  careOpen: boolean;
  closeCare: () => void;
  openGive: (initialAmount?: string) => void;
};

export function CareModal({ careOpen, closeCare, openGive }: CareModalProps) {
  return (
    <div
      className={`care-modal${careOpen ? " is-open" : ""}`}
      id="care-modal"
      aria-hidden={!careOpen}
    >
      <div className="care-modal__backdrop" onClick={closeCare} role="presentation" />
      <div
        className="care-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="care-modal-title"
      >
        <button
          className="care-modal__close"
          type="button"
          aria-label="Close donation popup"
          onClick={closeCare}
        >
          <img src="/assets/icons/close-hamburger.svg" alt="" width={30} height={30} />
        </button>
        <div className="care-modal__image">
          <img
            src="/assets/images/care-modal.jpg"
            alt="Lion paw and human hand together"
            width={800}
            height={600}
          />
        </div>
        <div className="care-modal__body">
          <h2 className="care-modal__title" id="care-modal-title">
            TOGETHER WE CARE, SAVE AND PROTECT!
          </h2>
          <p className="care-modal__text">
            Your most generous gift not only cares for countless animals, but it also offers hope
            and a vital lifeline to the world&apos;s most endangered wildlife relying on us to
            survive.
          </p>
          <div className="care-modal__amounts">
            {CARE_QUICK_AMOUNTS.map((v) => (
              <button
                key={v}
                className="care-modal__amount"
                type="button"
                onClick={() => {
                  closeCare();
                  openGive(v);
                }}
              >
                ${v}
              </button>
            ))}
            <button
              className="care-modal__amount"
              type="button"
              onClick={() => {
                closeCare();
                openGive("custom");
              }}
            >
              OTHER AMOUNT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
