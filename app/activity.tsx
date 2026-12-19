import { github } from "./data";
async function read(url: string) {
  try {
    const r = await fetch(url, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(6500),
    });
    if (r.ok) return await r.text();
  } catch {}
}
export default async function Activity() {
  const [html, raw] = await Promise.all([
    read("https://github.com/users/a2yshh/contributions"),
    read("https://api.github.com/users/a2yshh/repos?per_page=100"),
  ]);
  const counts = new Map(
    Array.from(
      (html || "").matchAll(
        /for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on/g,
      ),
      (m) => [m[1], Number(m[2].replaceAll(",", "")) || 0],
    ),
  );
  const days = Array.from(
    (html || "").matchAll(
      /data-date="([\d-]+)" id="([^"]+)" data-level="([0-4])"/g,
    ),
    (m) => ({ date: m[1], level: +m[3], count: counts.get(m[2]) }),
  ).sort((a, b) => a.date.localeCompare(b.date));
  const repos: { language: string }[] = raw ? JSON.parse(raw) : [];
  const languages: Record<string, number> = {};
  for (const { language: l } of repos)
    if (l) languages[l] = (languages[l] || 0) + 1;
  return (
    <section id="github">
      <h2 className="badge green">✧ my stats . . .</h2>
      <div className="flex flex-wrap gap-5 justify-between">
        {days.length >= 365 && days.every((d) => d.count !== undefined) && (
          <strong>
            {days.reduce((s, d) => s + (d.count || 0), 0)} contributions in the
            last year
          </strong>
        )}
        {repos.length > 0 && repos.length < 100 && (
          <span>{repos.length} public repositories</span>
        )}
        <a href={github}>@a2yshh ↗</a>
      </div>
      {days.length >= 365 && (
        <div className="heat">
          {days.map(({ date, count, level }) => (
            <i
              key={date}
              title={
                date +
                (count === undefined ? "" : " · " + count + " contributions")
              }
              style={{
                background: [
                  "#21262D",
                  "#572C46",
                  "#963F71",
                  "#D65D9C",
                  "#FF8CC6",
                ][level],
              }}
            />
          ))}
        </div>
      )}
      {repos.length > 0 && repos.length < 100 && (
        <small>
          Top languages by repository ·{" "}
          {Object.keys(languages)
            .sort((a, b) => languages[b] - languages[a])
            .slice(0, 4)
            .join(" / ")}
        </small>
      )}
    </section>
  );
}
