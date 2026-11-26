import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell container-custom">
        <div className="footer-brand">
          <p className="footer-logo">
            Kyaw Zayar Min<span aria-hidden="true">.</span>
          </p>
          <p>Senior Full Stack Developer building reliable digital products.</p>
        </div>

        <nav className="footer-socials" aria-label="Social links">
          <a
            href="https://github.com/kyaw321312ka-del"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-monogram" aria-hidden="true">GH</span>
          </a>
          <a
            href="https://www.linkedin.com/in/kyaw-kyaw-72a9a6439"
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-monogram" aria-hidden="true">in</span>
          </a>
          <a href="mailto:kyaw321312ka@gmail.com" aria-label="Email">
            <Mail size={20} aria-hidden="true" />
          </a>
        </nav>

        <p className="footer-copyright">
          © Kyaw Zayar Min. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
