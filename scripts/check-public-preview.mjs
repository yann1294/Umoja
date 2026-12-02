// Run against a candidate preview deployment before promoting it.
const base = process.argv[2];
if (!base || !/^https:\/\//.test(base)) {
  console.error("Usage: node scripts/check-public-preview.mjs https://candidate-preview.example");
  process.exit(2);
}
const routes = [
  ["/en/talent", "en", "Public talent"],
  ["/fr/talent", "fr", "Talents publics"],
  ["/en/work", "en", "Selected work"],
  ["/fr/work", "fr", "Réalisations choisies"],
];
let failed = false;
for (const [route, locale, heading] of routes) {
  try {
    const response = await fetch(new URL(route, base), {
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      headers: { accept: "text/html" },
    });
    const html = await response.text();
    const ok =
      response.status === 200 &&
      response.headers.get("content-type")?.includes("text/html") &&
      html.includes(`<html lang="${locale}"`) &&
      html.includes(heading) &&
      /<h1\b/.test(html) &&
      !html.includes("Application error");
    console.log(`${ok ? "PASS" : "FAIL"} ${route} HTTP ${response.status}`);
    if (!ok) failed = true;
  } catch (error) {
    failed = true;
    console.error(`FAIL ${route} ${error.message}`);
  }
}
if (failed) process.exitCode = 1;
