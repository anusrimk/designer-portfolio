import Image from "next/image";
import CursorToggle from "@/components/CursorToggle";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-available">
          <span className="footer-pulse" />
          Currently available for projects
        </div>
        <p className="footer-intro">
          Whether it&apos;s a product, startup, community, campaign, or just an idea scribbled in Notes at 2AM — I&apos;d love to hear about it.
        </p>
        <div className="footer-headline">
          Let&apos;s build<br />something cool.
        </div>
        <div className="footer-sub">Mumbai · UI/UX · Graphic Design</div>
        <div className="footer-links">
          <a href="mailto:anusrikarmokar@gmail.com">(Email)</a>
          <a href="https://linkedin.com/in/anusrikarmokar" target="_blank" rel="noopener noreferrer">(LinkedIn)</a>
          <a href="https://figma.com/@anusri" target="_blank" rel="noopener noreferrer">(Figma)</a>
          <a href="/Anusri-Karmokar-Resume.pdf" download>Resume ↓</a>
        </div>
      </div>

      <div className="footer-character-wrap">
        <div className="footer-character">
          <Image
            src="/happyp2.png"
            alt=""
            aria-hidden="true"
            width={500}
            height={315}
            className="footer-snitch"
          />
        </div>
      </div>

      {/* Decorative: the name is repeated as text in the footer bar */}
      <div className="footer-giant-name" aria-hidden="true">
        {"Anusri Karmokar".split("").map((ch, i) => (
          <span key={i} className="footer-giant-char">{ch}</span>
        ))}
      </div>

      <div className="footer-bar">
        <span>© 2026 Anusri Karmokar</span>
        <CursorToggle />
        <span>WIP 2023–Present ✳</span>
      </div>
    </footer>
  );
}
