"use client";
import { useState, useEffect } from "react";
import { Menu, X, Copy, Moon } from "lucide-react";
import { email } from "./data";
const links = ["about", "experience", "projects", "research", "contact"];
export function Nav() {
  const [open, set] = useState(false),
    [active, mark] = useState("");
  useEffect(() => {
    function update() {
      let current = "";
      for (const s of document.querySelectorAll("section"))
        if (s.getBoundingClientRect().top < 170) current = s.id;
      mark(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "contact"
          : current,
      );
    }
    update();
    addEventListener("scroll", update);
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <nav>
        <a className="brand" href="#home" onClick={() => set(false)}>
          <i className="pc" />
          a2yshh
        </a>
        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={open ? "open" : ""} onClick={() => set(false)}>
          {links.map((l) => (
            <a
              key={l}
              href={"#" + l}
              aria-current={active === l ? "location" : undefined}
            >
              {l}
            </a>
          ))}
          <a className="resume" href="/resume.pdf">
            resume ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
export function Clock() {
  const [time, set] = useState("--:--:--");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => set(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <small>
      <Moon size={15} fill="#ffda82" color="#ffda82" />
      {time} IST
    </small>
  );
}
export function CopyMail() {
  const [label, set] = useState("copy email");
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set("copied!");
        } catch {
          window.prompt("Copy email", email);
        }
        setTimeout(() => set("copy email"), 2000);
      }}
    >
      <Copy size={15} />
      <span aria-live="polite">{label}</span>
    </button>
  );
}
