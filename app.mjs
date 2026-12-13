import { cast, companions, notes } from "./cast.mjs";
import { elements, scenes, rank } from "./quiz.mjs";
import { saveCard } from "./card.mjs?v=cast9";

const main = document.querySelector("main");
const dialog = document.querySelector("dialog");
const answers = [];
let traveler = "";
function portrait(person, gallery = false) {
  const source =
    gallery || !["aang", "katara", "zuko", "iroh"].includes(person)
      ? "cast/"
      : "";
  return `<img class="portrait ${person}" src="assets/${source}${person}.webp" alt="${gallery ? "" : cast[person][0]}">`;
}
const names = Object.keys(elements);
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const number = (n) => String(n).padStart(2, "0");

function info(title, body) {
  dialog.querySelector("article").innerHTML =
    '<h2 id="title">' + title + "</h2>" + body;
  dialog.showModal();
}
document.querySelector("#about").onclick = () =>
  info(
    "About the quiz",
    `
<p>Imagine you’re travelling through the Four Nations. Choose what you’d actually do, even if it makes for a messy story.</p>
<p>Each answer counts once toward Water, Earth, Fire or Air. If two elements tie, your most recent choice between them leads. You can go back and change any answer.</p>
<p>This unofficial fan project is just for fun. Your answers stay in this tab and disappear on refresh.</p>`,
  );
document.querySelector("#art").onclick = () =>
  info(
    "Artwork credits",
    `
<p>Character guide thumbnails from <a href="https://www.avatarstudiosofficial.com/characters/" target="_blank" rel="noopener">Avatar Studios</a> © Nickelodeon. These portraits are separate from the Creative Commons stills below.</p>
<p>Series stills from Avatar Legends (<a href="https://commons.wikimedia.org/wiki/File:Aang_-_end.png">Aang</a>, <a href="https://commons.wikimedia.org/wiki/File:Zuko,_ATLA.png">Zuko</a>) and Avatar: The Last Airbender (<a href="https://commons.wikimedia.org/wiki/File:Katara_character.png">Katara</a>, <a href="https://commons.wikimedia.org/wiki/File:Iroh_white_lotus.png">Iroh</a>), via Wikimedia Commons. Resized, framed and converted to WebP under <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. Dialogue is original fan writing.</p>
<p>Katsushika Hokusai’s <em>Thirty-six Views of Mount Fuji</em>, shown in detail. View the public domain prints on Wikimedia Commons.</p>
${["The Great Wave off Kanagawa", "Lake Hakone", "Fine Wind, Clear Morning", "Asakusa Honganji Temple"].map((title, i) => `<p><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${["The_Great_Wave_off_Kanagawa", "The_lake_of_Hakone_in_the_Segami_province", "Red_Fuji_southern_wind_clear_morning", "Asakusa_Honganji_temple_in_th_Eastern_capital"][i]}.jpg">${title}</a></p>`).join("")}
<p>Icons by <a href="assets/lucide-license.txt" target="_blank" rel="noopener">Lucide</a></p>`,
  );

function show(view, html) {
  main.className = view;
  main.innerHTML = html;
  const heading = main.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function print(key) {
  return `<img class="woodcut" src="assets/${key}.webp" alt=""><span class="badge"><img src="assets/${key}.svg" alt=""></span>`;
}
function home() {
  show(
    "home",
    `
 <section>
 <div class="label">Avatar: The Last Airbender</div>
 <h1>The Elements<br><em>Within</em></h1>
 <p>There’s one more spot on Appa’s saddle. Join the crew and find out which element you’d bend.</p>
 <form id="journey"><input id="traveler" maxlength="24" autocomplete="off" aria-label="Your name (optional)" placeholder="Your name (optional)">
 <button class="primary">Begin your journey <span>→</span></button>
 </form><small>10 questions &nbsp; · &nbsp; About 3 minutes</small>
 <div class="gallery" aria-label="Explore each element">
 ${names.map((key) => `<button class="scroll ${key}" data-key="${key}"><img alt="" src="assets/${key}.svg">${capitalize(key)}</button>`).join("")}
 </div>
 </section>
 <aside class="cast" aria-label="Your travelling companions">
 ${Object.entries(cast)
   .map(
     ([id, [name]]) =>
       `<button data-person="${id}" aria-haspopup="dialog">${portrait(id, true)}<span>${name}</span></button>`,
   )
   .join("")}
 </aside>`,
  );
  for (const button of main.querySelectorAll("[data-person]")) {
    const person = button.dataset.person;
    const [name, description] = cast[person];
    button.onclick = () =>
      info(
        name,
        `<div class="profile">${portrait(person, true)}</div><p>${description}</p>`,
      );
  }
  const input = main.querySelector("#traveler");
  input.value = traveler;
  main.querySelector("#journey").onsubmit = (event) => {
    event.preventDefault();
    traveler = input.value.trim();
    question(0);
  };
  for (const button of main.querySelectorAll(".scroll")) {
    const key = button.dataset.key;
    const data = elements[key];
    button.onclick = () =>
      info(
        capitalize(key),
        `<div class="label">${data.nation}</div><p>${data.story}</p><em>${data.gift}</em>`,
      );
  }
}

function question(index) {
  const [place, prompt, options] = scenes[index];
  const step = index + 1;
  const [person, line] = companions[index];
  show(
    "question",
    `
 <section>
 <div class="row"><button id="back">← Back</button><span class="label">Question ${number(step)} / ${scenes.length}</span></div>
 <progress value="${step}" max="${scenes.length}" aria-label="Quiz progress"></progress>
 <aside class="conversation">${portrait(person)}<div><div class="label">${cast[person][0]} · ${place}</div><blockquote></blockquote></div></aside>
 <h1>${prompt}</h1>
 ${Object.entries(options)
   .map(
     ([key, text], i) => `
 <button class="choice" data-key="${key}" aria-pressed="${answers[index] === key}"><b>${"ABCD"[i]}</b>${text}</button>`,
   )
   .join("")}
 </section>`,
  );
  const text = line.replace(", {name}", () =>
    traveler ? ", " + traveler : "",
  );
  main.querySelector("blockquote").textContent = ["appa", "momo"].includes(
    person,
  )
    ? text
    : `“${text}”`;
  main.querySelector("#back").onclick = () =>
    index ? question(index - 1) : home();
  for (const choice of main.querySelectorAll(".choice")) {
    choice.onclick = (event) => {
      if (event.detail > 1) return;
      answers[index] = choice.dataset.key;
      if (step === scenes.length) result();
      else question(step);
    };
  }
}

function result() {
  const scores = rank(answers);
  const [first, second] = scores;
  const key = first.key;
  const [mentor, note] = notes[key];
  const data = elements[key];
  const companion = second.count ? capitalize(second.key) : "";
  show(
    "result " + key,
    `
 <aside class="panel">${print(key)}</aside>
 <section>
 <div class="label">${data.nation} · ${data.gift}</div>
 <h1>${capitalize(key)}<em>bender</em></h1>
 <p>${data.story}</p>
 ${companion ? `<p><strong>${first.count === second.count ? "Tied with" : "Secondary element ·"} ${companion}.</strong> ${elements[second.key].influence}</p>` : ""}
 <aside class="conversation farewell">${portrait(mentor)}<div><div class="label">A note from ${cast[mentor][0]}</div><blockquote>“${note}”</blockquote></div></aside>
 <details><summary>Your balance &amp; practice</summary>
 ${scores.map(({ key, count }) => `<div class="score ${key}">${capitalize(key)}<meter min="0" max="${scenes.length}" value="${count}" aria-label="${key} choices"></meter>${(count * 100) / scenes.length}%</div>`).join("")}
 <p>${data.snag} ${data.practice}</p></details>
 <button class="primary">Save result card</button>
 <p role="status"></p>
 <div class="row"><button id="back">← Review answers</button><button id="reset">Start over</button></div>
 </section>`,
  );
  main.querySelector("#back").onclick = () => question(scenes.length - 1);
  main.querySelector("#reset").onclick = () => {
    answers.length = 0;
    home();
  };
  const save = main.querySelector(".primary");
  const status = main.querySelector("[role=status]");
  save.onclick = async () => {
    save.disabled = true;
    try {
      await saveCard(
        main.querySelector(".woodcut"),
        capitalize(key),
        data,
        companion,
        first.count === second.count,
        cast[mentor][0],
      );
    } catch {
      status.textContent =
        "Couldn’t save this card. Please try again after the print loads.";
    } finally {
      save.disabled = false;
    }
  };
}

home();
