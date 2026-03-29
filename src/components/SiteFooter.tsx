import Link from "next/link";
import { CareDonateButton } from "@/components/donate/DonateTriggerButtons";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top container">
          <div className="footer__logos">
            <Link href="/" className="footer__logo" aria-label="Online Zoo - Home">
              <img src="/assets/icons/online-zoo-logo.svg" alt="Online Zoo" width={96} height={50} />
            </Link>
            <a
              href="https://www.yemdigital.com/"
              className="footer__yem"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Yem Digital"
            >
              <img src="/assets/icons/yem-logo.svg" alt="Yem Digital" width={50} height={50} />
            </a>
            <a
              href="https://rs.school/js/"
              className="footer__rs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RS School"
            >
              <img src="/assets/icons/rs-school-js-logo.svg" alt="RS School" width={138} height={52} />
            </a>
          </div>
          <nav className="footer__nav">
            <ul className="footer__nav-list">
              <li>
                <Link href="/" className="footer__nav-link">
                  ABOUT
                </Link>
              </li>
              <li>
                <Link href="/map" className="footer__nav-link">
                  MAP
                </Link>
              </li>
              <li>
                <Link href="/animal" className="footer__nav-link">
                  ZOOS
                </Link>
              </li>
              <li>
                <Link href="/contact" className="footer__nav-link">
                  CONTACT US
                </Link>
              </li>
            </ul>
          </nav>
          <CareDonateButton className="btn_turquoise-outlined">
            <span>Donate for volunteers</span>
            <img
              src="/assets/icons/union.svg"
              alt=""
              width={24}
              height={22}
              className="btn__icon"
            />
          </CareDonateButton>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="YouTube">
              <img src="/assets/icons/youtube.svg" alt="" width={40} height={40} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Instagram">
              <img src="/assets/icons/instagram.svg" alt="" width={40} height={40} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Facebook">
              <img src="/assets/icons/facebook.svg" alt="" width={40} height={40} />
            </a>
          </div>
        </div>
        <div className="footer__divider" />
        <div className="footer__bottom container">
          <div className="footer__copyright">
            <span>© 2025</span>
            <span>© Yem Digital</span>
            <span>© RSSchool</span>
          </div>
          <div className="footer__social">
            <a href="#" className="footer__social-link" aria-label="YouTube">
              <img src="/assets/icons/youtube.svg" alt="" width={40} height={40} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Instagram">
              <img src="/assets/icons/instagram.svg" alt="" width={40} height={40} />
            </a>
            <a href="#" className="footer__social-link" aria-label="Facebook">
              <img src="/assets/icons/facebook.svg" alt="" width={40} height={40} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
