require("fs").mkdirSync("node_modules/.reference", { recursive: true });
const { chromium } = require("playwright");
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  try {
    for (let width of [1280, 390, 768, 320]) {
      let p = await b.newPage({
        viewport: { width, height: 920 },
        permissions: ["clipboard-read", "clipboard-write"],
        reducedMotion: width === 320 ? "reduce" : "no-preference",
      });
      p.on("pageerror", (e) => console.log(e.message.slice(0, 150)));
      await p.goto("http://localhost:" + (process.argv[2] || 3140), {
        waitUntil: "networkidle",
      });
      await p.screenshot({ path: "node_modules/.reference/" + width + ".png" });
      console.log(
        width,
        await p.evaluate(async () => {
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode().catch(() => null);
            }),
          );
          return [
            document.body.scrollWidth,
            [...document.images]
              .filter((i) => !i.naturalWidth)
              .map((i) => i.src),
            document.querySelector("#github")?.innerText.slice(0, 180),
            document.querySelectorAll(".heat i").length,
          ];
        }),
      );
      if (width < 760) await p.locator("nav button").click({ timeout: 2000 });
      await p.locator('nav a[href="#contact"]').click({ timeout: 2000 });
      await p.locator("#contact button").click({ timeout: 4000 });
      console.log(
        await p.evaluate(async () => [
          location.hash,
          await navigator.clipboard.readText(),
          document
            .getAnimations()
            .map((a) => a.animationName)
            .filter(Boolean).length,
        ]),
      );
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
