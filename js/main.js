// Builds one card per app from APPS and PRO_APPS (js/apps.js).
function appCard(app) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = app.url;
  card.style.setProperty("--accent", app.color);

  const icon = document.createElement("img");
  icon.src = app.icon;
  icon.alt = "";
  icon.width = 64;
  icon.height = 64;

  const text = document.createElement("div");
  const name = document.createElement("h3");
  name.textContent = app.name;
  const blurb = document.createElement("p");
  blurb.textContent = app.blurb;
  text.append(name, blurb);

  const open = document.createElement("span");
  open.className = "open";
  open.textContent = "Open";
  open.setAttribute("aria-hidden", "true");

  card.append(icon, text, open);
  return card;
}

document.getElementById("pro-apps").append(...PRO_APPS.map(appCard));
document.getElementById("apps").append(...APPS.map(appCard));
