import React from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import styles from "./Footer.module.css";

// X icon component
const XIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.694L2.896 21.75H.588l7.728-8.835L.461 2.25h6.679l4.632 6.132 5.544-6.132zM17.15 19.038h1.83L6.969 4.137H5.05l12.1 14.901z" />
  </svg>
);

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      {/* Animated Waves Background */}
      <div className={styles.background}>
        <svg
          className={`${styles.wavesSvg} ${styles.waves}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className={`${styles.wave} ${styles.wave1}`}
            d="M0,160 C150,200 350,120 600,150 C850,180 1050,140 1200,160 L1200,200 L0,200 Z"
          />
          <path
            className={`${styles.wave} ${styles.wave2}`}
            d="M0,170 C200,220 400,140 600,160 C800,180 1000,130 1200,150 L1200,200 L0,200 Z"
          />
          <path
            className={`${styles.wave} ${styles.wave3}`}
            d="M0,180 C250,230 450,150 600,170 C750,190 950,140 1200,160 L1200,200 L0,200 Z"
          />
        </svg>
      </div>

      {/* Footer Content */}
      <section className={styles.footerContent}>
        <div className={styles.logo}>
          <span className="text-[#245a15]">
            visa<span className="text-[#f5c73d]">.ma</span>
          </span>
        </div>
        <p className="text-[#00000] tracking-widest text-sm font-semibold uppercase">
          The Gold Standard of Travel
        </p>

        <ul className={styles.socials}>
          <li>
            <a
              href="#"
              className={`${styles.socialsLink} ${styles.facebook}`}
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </li>
          <li>
            <a
              href="#"
              className={`${styles.socialsLink} ${styles.x}`}
              aria-label="X"
              title="X"
            >
              <XIcon className="w-5 h-5" />
            </a>
          </li>
          <li>
            <a
              href="#"
              className={`${styles.socialsLink} ${styles.instagram}`}
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </li>
          <li>
            <a
              href="#"
              className={`${styles.socialsLink} ${styles.linkedin}`}
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </li>
        </ul>

        <ul className={styles.links}>
          <li className={styles.linksItem}>
            <a href="#" className={styles.linksLink}>
              HOME
            </a>
          </li>
          <li className={styles.linksItem}>
            <a href="#" className={styles.linksLink}>
              BLOG
            </a>
          </li>
          <li className={styles.linksItem}>
            <a href="#" className={styles.linksLink}>
              CONTACT
            </a>
          </li>

        </ul>

        <div className={styles.bottomBar}>
          <div className={styles.separator} />
          <p className={styles.legal}>
            © 2025 VISA.MA LUXURY SERVICES
          </p>
        </div>
      </section>
      <div className={styles.sandEffect} />
    </footer>
  );
}
