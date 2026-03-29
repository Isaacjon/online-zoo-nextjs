"use client";

import "./contact.css";

export function ContactMain() {
  return (
<>
<main>
      <section className="touch" aria-labelledby="touch-heading">
        <div className="touch__banner">
          <img src="/assets/images/contact.jpg" alt="Get in Touch" />
        </div>

        <div className="touch__inner container">
          <div className="touch__grid">
            <div className="touch__intro">
              <h2 id="touch-heading" className="touch__heading">Get in Touch</h2>
              <p className="touch__description">
                Whether you have a question, or would like to say hello, we're
                happy to hear from you. Please use the form to send us a message
                and we'll get back to you as soon as we can. Whether you have a
                question, or would like to say hello, we're happy to hear from
                you. Please use the form to send us a message and we'll get back
                to you as soon as we can.
              </p>
            </div>

            <form
              className="touch__form feedback-form"
              action="#"
              method="post"
              noValidate
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="feedback-form__row">
                <label htmlFor="touch-name" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">*</span> Your Name
                </label>
                <input id="touch-name" type="text" className="feedback-form__input" name="name" placeholder="First and last name" required />
              </div>
              <div className="feedback-form__row">
                <label htmlFor="touch-email" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">*</span> Your Email Address
                </label>
                <input id="touch-email" type="email" className="feedback-form__input" name="email" placeholder="Enter your email" required />
              </div>
              <div className="feedback-form__row">
                <label htmlFor="touch-subject" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">*</span> Subject
                </label>
                <input id="touch-subject" type="text" className="feedback-form__input" name="subject" placeholder="Enter the subject" required />
              </div>
              <div className="feedback-form__row">
                <label htmlFor="touch-message" className="feedback-form__label">
                  <span className="feedback-form__asterisk" aria-hidden="true">*</span> Message
                </label>
                <textarea id="touch-message" className="feedback-form__textarea" name="message" placeholder="Enter your message" required></textarea>
              </div>
              <button type="submit" className="touch__submit btn_turquoise">
                <span>SEND MESSAGE</span>
                <img
                  src="/assets/icons/union.svg"
                  alt=""
                  width="24"
                  height="22"
                  className="btn__icon"
                />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
