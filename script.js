// Live clocks: IANA time zones account for daylight saving automatically.
const clocks = [...document.querySelectorAll("[data-timezone]")].map(element => ({
  element,
  formatter: new Intl.DateTimeFormat("en-GB", {
    timeZone: element.dataset.timezone,
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  })
}));
function tick() {
  const now = new Date();
  clocks.forEach(({element, formatter}) => {
    element.textContent = formatter.format(now);
  });
}
tick();
setInterval(tick, 1000);

const byId = id => document.getElementById(id);
function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch { return null; }
}
async function loadContent() {
  const response = await fetch("./content.json", {cache: "no-cache"});
  if (!response.ok) throw new Error("Unable to load content.json");
  const content = await response.json();
  const fields = {
    company: "company", company_type: "company-type", address: "address",
    last_updated: "last-updated", copyright: "copyright",
    newsletter_title: "newsletter-title", newsletter_consent: "newsletter-consent"
  };
  for (const [key, id] of Object.entries(fields)) {
    if (typeof content[key] === "string") byId(id).textContent = content[key];
  }
  if (content.company) document.title = content.company;
  for (const key of ["url", "instagram"]) {
    const url = httpsUrl(content[key]);
    if (url) {
      byId(key).href = url;
      byId(key).textContent = content[key];
    }
  }
  if (typeof content.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email)) {
    byId("email").href = "mailto:" + content.email;
    byId("email").textContent = content.email;
  }
  const action = httpsUrl(content.newsletter_form_action);
  const link = httpsUrl(content.newsletter_url);
  if (action) {
    const form = byId("newsletter-form");
    form.action = action;
    byId("newsletter-email").name = content.newsletter_email_field || "EMAIL";
    for (const field of content.newsletter_hidden_fields || []) {
      if (!field.name) continue;
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = field.name;
      input.value = field.value || "";
      byId("newsletter-hidden").append(input);
    }
    byId("newsletter-email").disabled = false;
    byId("subscribe").disabled = false;
    byId("newsletter-status").hidden = true;
  } else if (link) {
    byId("newsletter-form").hidden = true;
    byId("newsletter-link").href = link;
    byId("newsletter-link").hidden = false;
    byId("newsletter-status").hidden = true;
  }
}
loadContent().catch(error => console.warn(error.message));
