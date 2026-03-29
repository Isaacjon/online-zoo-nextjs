import Link from "next/link";
import "./map.css";

const PINS: { href: string; className: string; label: string; icon: string }[] = [
  { href: "/animal?animal=eagle", className: "pin pin--eagle", label: "Eagle", icon: "/assets/icons/map/eagle.svg" },
  { href: "/animal?animal=alligator", className: "pin pin--alligator", label: "Alligator", icon: "/assets/icons/map/alligator.svg" },
  { href: "/animal?animal=lion", className: "pin pin--lion", label: "Lion", icon: "/assets/icons/map/lion.svg" },
  { href: "/animal?animal=gorilla", className: "pin pin--gorilla", label: "Gorilla", icon: "/assets/icons/map/gorilla.svg" },
  { href: "/animal?animal=lemur", className: "pin pin--lemur", label: "Lemur", icon: "/assets/icons/map/lemur.svg" },
  { href: "/animal?animal=panda", className: "pin pin--panda", label: "Panda", icon: "/assets/icons/map/panda.svg" },
  { href: "/animal?animal=tiger", className: "pin pin--tiger", label: "Tiger", icon: "/assets/icons/map/tiger.svg" },
  { href: "/animal?animal=koala", className: "pin pin--koala", label: "Koala", icon: "/assets/icons/map/coala.svg" },
];

export function MapMain() {
  return (
    <main>
      <section className="zoo-map">
        <h2 className="zoo-map__heading">Find where are the animals live</h2>
        <div className="zoo-map__canvas">
          <img src="/assets/images/map/map.jpg" alt="World map" className="zoo-map__img" />
          {PINS.map(({ href, className, label, icon }) => (
            <Link key={href} href={href} className={className} aria-label={label}>
              <span className="pin__icon">
                <img src={icon} alt="" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
