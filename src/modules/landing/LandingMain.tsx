import { GiveDonateButton } from "@/components/donate/DonateTriggerButtons";
import { LandingPets } from "./LandingPets";
import { LandingTestimonials } from "./LandingTestimonials";
import type { LandingFeedbackInitial, LandingPetsInitial } from "./landingServerTypes";
import { SupportAnimalsSection } from "./SupportAnimalsSection";
import "./landing.css";

export type LandingMainProps = {
  petsInitial: LandingPetsInitial;
  feedbackInitial: LandingFeedbackInitial;
};

export function LandingMain({ petsInitial, feedbackInitial }: LandingMainProps) {
  return (
    <main>

      <section className="hero container">
        <div className="hero__content">
          <h2 className="hero__title">Watch your favorite animal online</h2>
          <p className="hero__description body">
            Explore the exciting and mysterious world of wild animals in a
            natural setting without leaving your home.
          </p>
          <button className="btn_orange hero__btn">
            <span>VIEW LIVE CAM</span>
            <img
              src="/assets/icons/union.svg"
              alt=""
              width="24"
              height="22"
              className="btn__icon"
            />
          </button>
        </div>
        <div className="hero__banner">
          <img
            className="hero__banner-img"
            src="/assets/images/hero-banner-sm.jpg"
            alt="panda"
          />
        </div>
        <div className="hero__banner-md">
          <img
            className="hero__banner-img"
            src="/assets/images/hero-banner.jpg"
            alt="panda"
          />
        </div>
      </section>

      <section className="welcome">
        <div className="welcome__container">
          <div className="welcome__block welcome__block--1">
            <div className="welcome__image">
              <img
                src="/assets/images/welcome.png"
                alt="Bear in natural habitat"
              />
            </div>
            <div className="welcome__text">
              <h2 className="welcome__title">Welcome to the Online Zoo!</h2>
              <p className="welcome__description">
                On our website, using live webcams, fans of all ages can observe
                various animals. Among them, are Giant pandas, eagles,
                alligators, forest gorillas, African lions, and others. It is
                the whole natural world in real-time in front of our cameras. We
                hope you will enjoy watching closely and explore animals’
                behavior and habitats! Note: animals are not always on view on
                cameras, so please check back if you don't see anything.
              </p>
            </div>
          </div>
          <div className="welcome__block welcome__block--2">
            <div className="welcome__image">
              <img
                src="/assets/images/how-we-work.png"
                alt="Two eagles in a tree"
              />
            </div>
            <div className="welcome__text">
              <h2 className="welcome__title">How we work</h2>
              <p className="welcome__description body">
                Online Zoo is a nonprofit committed to inspiring awareness and
                preservation of nature and wild animals in our zoo and
                worldwide. To continue these efforts, we need your help. We're
                so grateful to our supporters. All donations, large and small,
                go a long way to the conservation efforts of our pets.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="donate" id="donate">
        <div className="donate__container">
          <div className="donate__content">
            <h2 className="donate__title">Your donation makes a difference!</h2>
            <p className="donate__description body">
              The Online Zoo's animal webcams are some of the most famous on the
              internet. Tune in to watch your favourite animals — live, 24/7!
            </p>
          </div>

          <div className="donate__action">
            <p className="donate__action-title">Quick Donate</p>
            <GiveDonateButton
              className="btn_donate"
              aria-label="Choose donation amount"
            >
              <span>$ Donation amount</span>
              <span className="icon">
                <img
                  src="/assets/icons/union.svg"
                  alt=""
                  width="24"
                  height="22"
                />
              </span>
            </GiveDonateButton>
          </div>
        </div>
      </section>

      <LandingPets initial={petsInitial} />

      <section className="paynfeed">
        <div className="paynfeed__container container">
          <h2 className="paynfeed__heading">Pay and Feed</h2>

          <div className="paynfeed__steps">
            <article className="paynfeed__step">
              <header className="paynfeed__step-header">
                <span className="paynfeed__step-num">01</span>
                <span className="paynfeed__step-line" aria-hidden="true"></span>
              </header>
              <div className="paynfeed__step-body">
                <div className="paynfeed__step-photo">
                  <img src="/assets/images/feed/paynfeed-step-1.jpg" alt="Chimpanzee" />
                </div>
                <div className="paynfeed__step-text">
                  <div className="paynfeed__step-icon">
                    <img src="/assets/icons/feed/paynfeed-icon-1.svg" alt="" />
                  </div>
                  <h3 className="paynfeed__step-title">Your donation has an impact</h3>
                  <p className="paynfeed__step-desc">
                    Providing our animals with high-quality nutritious diets is
                    just one element of animal care at our Zoo. We do all the
                    best so that our animals can eat food similar to what they
                    might find in their natural habitats while making sure they
                    get the right mix of nutrients, proteins, and vitamins to be
                    happy and healthy. Please help us provide nutritious food
                    for our animals by donating. The generosity of people like
                    you can help us make sure that our animals enjoy good food
                    that keeps them in great condition.
                  </p>
                </div>
              </div>
            </article>

            <article className="paynfeed__step">
              <header className="paynfeed__step-header">
                <span className="paynfeed__step-num">02</span>
                <span className="paynfeed__step-line" aria-hidden="true"></span>
              </header>
              <div className="paynfeed__step-body">
                <div className="paynfeed__step-photo">
                  <img src="/assets/images/feed/paynfeed-step-2.jpg" alt="Bananas in hands" />
                </div>
                <div className="paynfeed__step-text">
                  <div className="paynfeed__step-icon">
                    <img src="/assets/icons/feed/paynfeed-icon-2.svg" alt="" />
                  </div>
                  <h3 className="paynfeed__step-title">Make a donation</h3>
                  <p className="paynfeed__step-desc">
                    You can donate through your credit card without any fees. It
                    is easy and safe. We do not keep donors' personal
                    information on an online network. Choose an amount to give
                    and the pet's name if needed. One of the most effective ways
                    you can give is by making regular donations.
                  </p>
                </div>
              </div>
            </article>

            <article className="paynfeed__step">
              <header className="paynfeed__step-header">
                <span className="paynfeed__step-num">03</span>
                <span className="paynfeed__step-line" aria-hidden="true"></span>
              </header>
              <div className="paynfeed__step-body">
                <div className="paynfeed__step-photo">
                  <img src="/assets/images/feed/paynfeed-step-3.jpg" alt="Chimpanzee eating" />
                </div>
                <div className="paynfeed__step-text">
                  <div className="paynfeed__step-icon">
                    <img src="/assets/icons/feed/paynfeed-icon-3.svg" alt="" />
                  </div>
                  <h3 className="paynfeed__step-title">
                    Bring your food charity — straight to your favorites pets.
                  </h3>
                  <p className="paynfeed__step-desc">
                    After your donation, the animal receives its favorite foods.
                    You can support your favorite animals or any animal you care
                    about and make a real personal impact. Never doubt that your
                    donation can make a difference even if it is small.
                  </p>
                  <GiveDonateButton className="btn_orange paynfeed__action">
                    <span>Donate Now</span>
                    <img src="/assets/icons/union.svg" alt="" width="24" height="22" className="btn__icon" />
                  </GiveDonateButton>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <LandingTestimonials initial={feedbackInitial} />

      <SupportAnimalsSection />
    
    </main>
  );
}
