import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  setDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyAaaYuP4WyadEdTnOg5LcicFERizacIp_Y",
  authDomain: "kisiwa-quest.firebaseapp.com",
  projectId: "kisiwa-quest",
  storageBucket: "kisiwa-quest.firebasestorage.app",
  messagingSenderId: "662906275355",
  appId: "1:662906275355:web:fc4bc46f7a504e4a3c9abe",
});
const auth = getAuth(app),
  db = getFirestore(app),
  COL = "listings";

const GROUPS = {
  package: {
    "safari-packages": "Safari Packages",
    "zanzibar-packages": "Zanzibar Packages",
  },
  tour: {
    "safari-tours": "Safari Tours",
    "zanzibar-tours": "Zanzibar Tours",
  },
};
const ALL = { ...GROUPS.package, ...GROUPS.tour };
const BASIS = { 1: "Per person", 2: "Per 2 people" };

const $ = (s) => document.querySelector(s);
const h = (t, p = {}, ...k) => {
  const e = document.createElement(t);
  let v;
  for (const [a, b] of Object.entries(p)) {
    if (a === "value") v = b;
    else if (a === "class") e.className = b;
    else if (a.startsWith("on")) e.addEventListener(a.slice(2), b);
    else if (b === true) e.setAttribute(a, "");
    else if (b !== false && b != null) e.setAttribute(a, b);
  }
  e.append(...k.flat().filter((x) => x != null && x !== false));
  if (v !== undefined) e.value = v;
  return e;
};
const show = (id) => {
  for (const s of ["login", "list", "edit"]) $("#" + s).hidden = s !== id;
};
function toast(msg, bad) {
  const t = h("div", { class: "toast" + (bad ? " bad" : "") }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---------- auth ---------- */
$("#login").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("#lerr").textContent = "";
  try {
    await signInWithEmailAndPassword(
      auth,
      $("#em").value.trim(),
      $("#pw").value,
    );
  } catch {
    $("#lerr").textContent = "Email or password is wrong.";
  }
});
$("#out").addEventListener("click", () => signOut(auth));
onAuthStateChanged(auth, (u) => {
  $("#out").hidden = !u;
  if (u) {
    show("list");
    loadList();
  } else show("login");
});

/* ---------- images from the repo's images folder ---------- */
let images = null;
const exists = async (u) => {
  try {
    return (await fetch(u, { method: "HEAD" })).ok;
  } catch {
    return false;
  }
};
async function loadImages() {
  if (images) return images;
  const found = [];
  for (let s = 1; s <= 500; s += 20) {
    const batch = await Promise.all(
      Array.from({ length: 20 }, async (_, i) => {
        const n = s + i;
        for (const x of ["jpg", "jpeg"])
          if (await exists(`images/${n}.${x}`)) return `${n}.${x}`;
        return null;
      }),
    );
    const hits = batch.filter(Boolean);
    if (!hits.length) break;
    found.push(...hits);
  }
  return (images = found);
}
function pickImage() {
  return new Promise((res) => {
    const grid = h("div", { class: "grid" }, "Loading images…");
    const close = (v) => {
      m.remove();
      res(v);
    };
    const m = h(
      "div",
      { class: "modal" },
      h(
        "div",
        { class: "sheet" },
        h(
          "div",
          { class: "bar" },
          h("strong", {}, "Choose an image"),
          h(
            "button",
            { type: "button", class: "sec", onclick: () => close(null) },
            "Close",
          ),
        ),
        grid,
      ),
    );
    document.body.append(m);
    loadImages().then((list) => {
      grid.replaceChildren(
        ...(list.length
          ? list.map((f) =>
              h(
                "button",
                {
                  type: "button",
                  class: "thumb",
                  onclick: () => close(f),
                },
                h("img", { src: "images/" + f, loading: "lazy", alt: f }),
                h("span", {}, f),
              ),
            )
          : [
              h(
                "p",
                {},
                "No images found in the images folder. Open this page from your site or a local server, not as a file.",
              ),
            ]),
      );
    });
  });
}

/* ---------- list ---------- */
let listings = [];
async function loadList() {
  const box = $("#groups");
  box.replaceChildren(h("p", { class: "muted" }, "Loading listings…"));
  try {
    listings = (await getDocs(collection(db, COL))).docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  } catch {
    box.replaceChildren(
      h(
        "p",
        { class: "err" },
        "Could not load listings. Check your connection and the Firestore rules.",
      ),
    );
    return;
  }
  box.replaceChildren();
  if (!listings.length)
    box.append(
      h(
        "p",
        { class: "muted" },
        "No listings yet. Create the first one with New listing.",
      ),
    );
  for (const [g, name] of Object.entries(ALL)) {
    const items = listings
      .filter((l) => l.group === g)
      .sort(
        (a, b) =>
          (a.order || 0) - (b.order || 0) ||
          String(a.title).localeCompare(b.title),
      );
    if (!items.length) continue;
    box.append(h("h2", {}, `${name} (${items.length})`));
    for (const l of items) {
      box.append(
        h(
          "div",
          { class: "card listing" },
          h(
            "div",
            {},
            h("strong", {}, l.title),
            h(
              "div",
              { class: "muted" },
              `$${l.pricing?.amount ?? "?"} · ${BASIS[l.pricing?.basis] || ""} · ${l.days?.length || 0} ${l.type === "tour" ? "tour" : "day(s)"} · order ${l.order ?? 0}`,
            ),
          ),
          h(
            "div",
            { class: "row" },
            h("button", { class: "sec", onclick: () => openEdit(l) }, "Edit"),
            h(
              "button",
              { class: "danger", onclick: () => remove(l) },
              "Delete",
            ),
          ),
        ),
      );
    }
  }
}
async function remove(l) {
  if (!confirm(`Delete “${l.title}”? This cannot be undone.`)) return;
  try {
    await deleteDoc(doc(db, COL, l.id));
    toast("Listing deleted");
    loadList();
  } catch {
    toast("Delete failed. Are you signed in as the owner?", true);
  }
}

/* ---------- edit form ---------- */
let cur;
const blankDay = () => ({
  title: "",
  mainImage: "",
  shortDesc: "",
  longDesc: "",
  extraImages: ["", ""],
});
function newListing() {
  const g = "safari-packages";
  return {
    type: "package",
    group: g,
    title: "",
    amount: "",
    basis: 1,
    order:
      Math.max(
        0,
        ...listings.filter((l) => l.group === g).map((l) => l.order || 0),
      ) + 1,
    days: [blankDay()],
    included: "",
    notIncluded: "",
  };
}
function openEdit(l) {
  cur = {
    id: l.id,
    type: l.type,
    group: l.group,
    title: l.title || "",
    amount: l.pricing?.amount ?? "",
    basis: l.pricing?.basis || 1,
    order: l.order ?? 0,
    days: (l.days || []).map((d) => ({
      ...blankDay(),
      ...d,
      extraImages: [d.extraImages?.[0] || "", d.extraImages?.[1] || ""],
    })),
    included: (l.included || []).join("\n"),
    notIncluded: (l.notIncluded || []).join("\n"),
  };
  if (!cur.days.length) cur.days = [blankDay()];
  renderForm();
  show("edit");
  window.scrollTo(0, 0);
}
$("#new").addEventListener("click", () => {
  cur = newListing();
  renderForm();
  show("edit");
  window.scrollTo(0, 0);
});
$("#back").addEventListener("click", () => {
  show("list");
  loadList();
});

const inp = (o, k, a = {}) =>
  h("input", {
    value: o[k],
    oninput: (e) => {
      o[k] = e.target.value;
    },
    ...a,
  });
const area = (o, k, rows) =>
  h("textarea", {
    rows,
    value: o[k],
    oninput: (e) => {
      o[k] = e.target.value;
    },
  });
const fld = (label, el) => h("label", { class: "f" }, h("span", {}, label), el);

function slot(label, get, set) {
  const v = get();
  return h(
    "div",
    { class: "slot" },
    h("span", {}, label),
    v
      ? h("img", { src: "images/" + v, alt: v })
      : h("div", { class: "ph" }, "No image"),
    h(
      "div",
      { class: "row" },
      h(
        "button",
        {
          type: "button",
          class: "sec",
          onclick: async () => {
            const f = await pickImage();
            if (f) {
              set(f);
              renderForm();
            }
          },
        },
        v ? "Change image" : "Choose image",
      ),
      v
        ? h(
            "button",
            {
              type: "button",
              class: "ghost",
              onclick: () => {
                set("");
                renderForm();
              },
            },
            "Remove",
          )
        : null,
    ),
  );
}
function dayCard(d, i) {
  const tour = cur.type === "tour",
    n = cur.days.length;
  const mv = (delta) => () => {
    const j = i + delta;
    [cur.days[i], cur.days[j]] = [cur.days[j], cur.days[i]];
    renderForm();
  };
  return h(
    "section",
    { class: "card day" },
    h(
      "div",
      { class: "row between" },
      h("h3", {}, tour ? "Tour details" : `Day ${i + 1}`),
      tour
        ? null
        : h(
            "div",
            { class: "row" },
            i > 0
              ? h(
                  "button",
                  { type: "button", class: "sec", onclick: mv(-1) },
                  "Move up",
                )
              : null,
            i < n - 1
              ? h(
                  "button",
                  { type: "button", class: "sec", onclick: mv(1) },
                  "Move down",
                )
              : null,
            n > 1
              ? h(
                  "button",
                  {
                    type: "button",
                    class: "danger",
                    onclick: () => {
                      if (confirm(`Remove day ${i + 1}?`)) {
                        cur.days.splice(i, 1);
                        renderForm();
                      }
                    },
                  },
                  "Remove day",
                )
              : null,
          ),
    ),
    fld("Title", inp(d, "title")),
    fld("Short description", area(d, "shortDesc", 2)),
    fld("Long description", area(d, "longDesc", 6)),
    h(
      "div",
      { class: "slots" },
      slot(
        "Main image",
        () => d.mainImage,
        (v) => {
          d.mainImage = v;
        },
      ),
      slot(
        "Extra image 1",
        () => d.extraImages[0],
        (v) => {
          d.extraImages[0] = v;
        },
      ),
      slot(
        "Extra image 2",
        () => d.extraImages[1],
        (v) => {
          d.extraImages[1] = v;
        },
      ),
    ),
  );
}
function renderForm() {
  $("#etitle").textContent = cur.id ? "Edit listing" : "New listing";
  const tour = cur.type === "tour";
  const typeSel = h(
    "select",
    {
      value: cur.type,
      onchange: (e) => {
        cur.type = e.target.value;
        if (!GROUPS[cur.type][cur.group])
          cur.group = Object.keys(GROUPS[cur.type])[0];
        if (cur.type === "tour") cur.days = cur.days.slice(0, 1);
        renderForm();
      },
    },
    h("option", { value: "package" }, "Package (several days)"),
    h("option", { value: "tour" }, "Tour (single day)"),
  );
  const grpSel = h(
    "select",
    {
      value: cur.group,
      onchange: (e) => {
        cur.group = e.target.value;
      },
    },
    Object.entries(GROUPS[cur.type]).map(([k, v]) =>
      h("option", { value: k }, v),
    ),
  );
  const basisSel = h(
    "select",
    {
      value: String(cur.basis),
      onchange: (e) => {
        cur.basis = Number(e.target.value);
      },
    },
    Object.entries(BASIS).map(([k, v]) => h("option", { value: k }, v)),
  );

  $("#form").replaceChildren(
    h(
      "div",
      { class: "card" },
      h("div", { class: "cols" }, fld("Type", typeSel), fld("Group", grpSel)),
      fld("Title", inp(cur, "title")),
      h(
        "div",
        { class: "cols cols3" },
        fld(
          "Price (USD)",
          inp(cur, "amount", {
            type: "number",
            min: "0",
            step: "any",
            inputmode: "decimal",
          }),
        ),
        fld("Price is", basisSel),
        fld("Display order", inp(cur, "order", { type: "number", step: "1" })),
      ),
    ),
    ...cur.days.map(dayCard),
    tour
      ? null
      : h(
          "button",
          {
            type: "button",
            class: "sec",
            onclick: () => {
              cur.days.push(blankDay());
              renderForm();
            },
          },
          "Add day",
        ),
    h(
      "div",
      { class: "card" },
      fld("What’s included (one item per line)", area(cur, "included", 6)),
      fld(
        "What’s not included (one item per line)",
        area(cur, "notIncluded", 6),
      ),
    ),
    h(
      "div",
      { class: "save row" },
      h("button", { type: "button", onclick: save }, "Save listing"),
      h(
        "button",
        {
          type: "button",
          class: "sec",
          onclick: () => {
            show("list");
            loadList();
          },
        },
        "Cancel",
      ),
    ),
  );
}

const lines = (s) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
function validate() {
  if (!cur.title.trim()) return "Add a title.";
  if (!(Number(cur.amount) > 0)) return "Enter a price in USD.";
  if (!GROUPS[cur.type][cur.group])
    return "Pick a group that matches the listing type.";
  for (const [i, d] of cur.days.entries()) {
    const n = cur.type === "tour" ? "The tour" : `Day ${i + 1}`;
    if (!d.title.trim()) return `${n} needs a title.`;
    if (!d.mainImage) return `${n} needs a main image.`;
  }
  return "";
}
async function save() {
  const err = validate();
  if (err) {
    toast(err, true);
    return;
  }
  const data = {
    type: cur.type,
    group: cur.group,
    title: cur.title.trim(),
    pricing: { amount: Number(cur.amount), basis: Number(cur.basis) },
    order: Number(cur.order) || 0,
    days: cur.days.map((d) => ({
      title: d.title.trim(),
      mainImage: d.mainImage,
      shortDesc: d.shortDesc.trim(),
      longDesc: d.longDesc.trim(),
      extraImages: d.extraImages.filter(Boolean),
    })),
    included: lines(cur.included),
    notIncluded: lines(cur.notIncluded),
    updatedAt: serverTimestamp(),
  };
  try {
    if (cur.id) await setDoc(doc(db, COL, cur.id), data);
    else await addDoc(collection(db, COL), data);
    toast("Listing saved");
    show("list");
    loadList();
  } catch {
    toast("Save failed. Are you signed in as the owner?", true);
  }
}
