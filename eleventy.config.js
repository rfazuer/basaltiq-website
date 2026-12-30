const TZ = "America/New_York";
export default function (cfg) {
  cfg.addPassthroughCopy("src/assets");
  cfg.addPassthroughCopy("src/robots.txt");
  cfg.addFilter("longDate", d => new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: TZ }).format(d));
  cfg.addFilter("iso", d => new Date(d).toISOString());
  cfg.addFilter("head", (a, n) => a.slice(0, n));
  cfg.addFilter("canonicalPath", u => u);
  cfg.addFilter("shareImage", i => (i || "/assets/img/hero.webp").replace(/\.webp$/, "-share.jpg"));
  cfg.addFilter("absUrls", h => h.replace(/(href|src)="\//g, '$1="https://www.basaltiq.com/'));
}
export const config = { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
