import { Mail, FileText } from "lucide-react";
import { Nav, Clock, CopyMail } from "./widgets";
import {
  github,
  email,
  linkedin,
  jobs,
  projects,
  research,
  stack,
} from "./data";
import Activity from "./activity";
export const metadata = {
  title: "Ayush Srivastava · a2yshh",
  description:
    "Computer science at SRMIST, Chennai. Machine learning, language models and robotic manipulation.",
};
export const revalidate = 21600;
function Links({ full = false }) {
  return (
    <div className="links">
      <a href={github}>
        <img src="/github.svg" alt="" />
        GitHub
      </a>
      <a href={linkedin}>
        <img src="/linkedin.svg" alt="" />
        LinkedIn
      </a>
      <a href={"mailto:" + email}>
        <Mail />
        {full ? email : "Email"}
      </a>
      <a href="/resume.pdf">
        <FileText />
        Resume ↗
      </a>
      {full && <CopyMail />}
    </div>
  );
}
function Banner({ code, title }: { code: string; title: string }) {
  const path = "/blinkiesCafe-" + code;
  return (
    <h2>
      <picture>
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet={path + ".webp"}
        />
        <img width="255" height="34" alt={title} src={path + ".gif"} />
      </picture>
    </h2>
  );
}
export default function Page() {
  return (
    <>
      <NightSky />
      <Nav />
      <main id="home">
        <div className="hero">
          <div className="intro">
            <div className="welcome">
              welcome to my website!
              <i className="pc" />
            </div>
            <h1>
              Ayush <span>Srivastava</span>
            </h1>
            <p>
              pre-final year cs @ <b>SRMIST, Chennai</b>
              <br />
              data analytics intern @ <b>NIC</b>
            </p>
            <p>
              i work on machine learning, large language models
              <br className="wide" /> and data analytics.
            </p>
            <Links />
          </div>
          <aside>
            <div className="frame">
              <div>
                <span>♥ &nbsp;ayush.jpg</span>
                <span aria-hidden="true">─ □ ×</span>
              </div>
              <img
                src="/portrait.webp"
                alt="Ayush Srivastava"
                width="260"
                height="260"
              />
            </div>
            <Clock />
            {["a", "b", "c", "d", "e", "f"].map((c) => (
              <i key={c} className={"spark " + c} />
            ))}
          </aside>
        </div>
        <section id="about">
          <Banner code="hC" title="about me" />
          <div className="about">
            <ul>
              {[
                [
                  "star",
                  "i’m studying Computer Science & Engineering with a specialization in Big Data Analytics (2024–28).",
                ],
                [
                  "computer",
                  "i previously studied NLP ethics at IIT Kharagpur.",
                ],
                [
                  "games",
                  "currently interning at National Informatics Centre as a data analytics intern.",
                ],
              ].map(([icon, line]) => (
                <li key={icon}>
                  <img alt="" src={"/" + icon + ".png"} />
                  {line}
                </li>
              ))}
            </ul>
            <div className="cat">
              <img src="/cat.svg" alt="" />
              <span>z Z</span>
            </div>
          </div>
        </section>
        <section id="experience">
          <h2 className="badge">▣ &nbsp; experience ✦</h2>
          {jobs.map(([logo, name, role, location, date, ...items]) => (
            <article key={name} className="job">
              <img src={"/" + logo} alt="" />
              <div>
                <small>{date}</small>
                <h3>{name}</h3>
                <b>{role}</b> · {location}
                <ul>
                  {items.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
        <section id="projects">
          <h2 className="badge blue">✧ &nbsp; projects &nbsp; ✧</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map(([name, desc, tools, img, url, demo]) => (
              <article className="project" key={name}>
                <a href={url}>
                  <div className="bar">
                    ♥ &nbsp; {img}
                    <span>─ □ ×</span>
                  </div>
                  <img loading="lazy" src={"/" + img} alt="" />
                  <h3>{name} ↗</h3>
                </a>
                <p>{desc}</p>
                <small>{tools}</small>
                {demo && <a href={demo}>watch replay ↗</a>}
              </article>
            ))}
          </div>
        </section>
        <section id="research">
          <h2 className="badge lilac">✦ &nbsp; research &nbsp; ✦</h2>
          {research.map(([title, org, desc, url]) => (
            <article key={title}>
              <small>{org}</small>
              <h3>{title}</h3>
              {desc} {url && <a href={url}>code ↗</a>}
            </article>
          ))}
        </section>
        <section id="tools">
          <Banner code="dR" title="things i use" />
          {Object.entries(stack).map(([group, names]) => (
            <div className="tools" key={group}>
              <b>{group}</b>
              {names.map((n) => (
                <span key={n} tabIndex={0} data-name={n}>
                  <img
                    alt={n}
                    src={
                      "/" +
                      n
                        .toLowerCase()
                        .replaceAll("+", "plus")
                        .replace(/[. -]/g, "") +
                      ".svg"
                    }
                  />
                </span>
              ))}
            </div>
          ))}
        </section>
        <Activity />
        <section id="contact">
          <h2 className="badge">♡ &nbsp; say hi! &nbsp; ♡</h2>
          <Links full />
        </section>
        <div className="collection">
          {[
            "i ♥ machine learning",
            "powered by python",
            "attention is all you need",
            'git commit -m "oops"',
            "training...",
            "made with ♥",
          ].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <footer>
          <span aria-hidden="true" />
          <a href="https://blinkies.cafe/">ty blinkies.cafe !!</a>
          <a href="#home">back to top ↑</a>
        </footer>
      </main>
    </>
  );
}


function NightSky() {
  // Stable positions across renders. Each side scales with the empty page margin.
  const colors = ["#ffacd4", "#d4b3f4", "#fff4da"];
  return (
    <div className="night-sky" aria-hidden="true">
      {[0, 1].map((side) => {
        let seed = 137 + side * 501;
        const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        return (
          <svg key={side} shapeRendering="crispEdges">
            {Array.from({ length: 33 }, (_, i) => {
              const x = 6 + random() * 84 + "%";
              const y = 2 + (i + random()) * 2.9 + "%";
              const fill = colors[Math.floor(random() * colors.length)];
              const size = 1 + Math.floor(random() * 2.2);
              const sparkle = i % 7 === 2;
              const style = {
                animationDuration: 6 + random() * 10 + "s",
                animationDelay: -random() * 15 + "s",
              };
              return sparkle ? (
                <svg key={i} x={x} y={y} width="15" height="15" viewBox="0 0 15 15" style={style}>
                  <path fill={fill} d="M7 0h1v4h1v2h2v1h4v1h-4v1H9v2H8v4H7v-4H6V9H4V8H0V7h4V6h2V4h1z" />
                  <rect x="6" y="6" width="3" height="3" fill="#fff7f2" />
                </svg>
              ) : (
                <rect key={i} x={x} y={y} width={size} height={size} fill={fill}
                  opacity=".76" style={i % 5 === 0 ? style : undefined} />
              );
            })}
          </svg>
        );
      })}
    </div>
  );
}
