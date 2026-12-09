(function () {
var L = {
  bn: { hello: "হ্যালো!", sub: "আজ কী করতে চান?", c1: "নতুন কিছু শিখুন", c2: "ছবির বর্ণনা লিখুন", c3: "লিখুন বা কোড করুন", ph: "Lumivo-কে জিজ্ঞেস করুন…", home: "হোম", explore: "এক্সপ্লোর", hist: "হিস্টোরি", prof: "প্রোফাইল", theme: "থিম বেছে নিন", lang: "ভাষা", t1: "রাত", t2: "অরোরা", t3: "সন্ধ্যা", t4: "বেগুনি", p1: "আমি নতুন কিছু শিখতে চাই। ", p2: "আমাকে একটা ছবির বর্ণনা লিখে দাও: ", p3: "আমাকে একটা কোড লিখে দাও: ", err: "সমস্যা হয়েছে: " },
  en: { hello: "Hello!", sub: "What do you want to do today?", c1: "Learn something new", c2: "Write an image description", c3: "Write or code", ph: "Ask Lumivo…", home: "Home", explore: "Explore", hist: "History", prof: "Profile", theme: "Choose theme", lang: "Language", t1: "Night", t2: "Aurora", t3: "Sunset", t4: "Violet", p1: "I want to learn something new. ", p2: "Write an image description for me: ", p3: "Write some code for me: ", err: "Something went wrong: " }
};
var phone = document.getElementById("phone");
var panel = document.getElementById("panel");
var inp = document.getElementById("inp");
var msgs = document.getElementById("msgs");
var sws = document.querySelectorAll(".sw");
var lgs = document.querySelectorAll(".lg");
var chat = [];
var busy = false;
var lang = "en";

function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  var els = document.querySelectorAll("[data-i]");
  for (var i = 0; i < els.length; i++) {
    els[i].textContent = L[l][els[i].getAttribute("data-i")];
  }
  inp.placeholder = L[l].ph;
  for (var j = 0; j < lgs.length; j++) {
    lgs[j].className = "lg" + (lgs[j].getAttribute("data-l") === l ? " on" : "");
  }
  try { localStorage.setItem("lumivo-lang", l); } catch (e) {}
}
for (var a = 0; a < lgs.length; a++) {
  lgs[a].addEventListener("click", function () { setLang(this.getAttribute("data-l")); });
}

function setTheme(t) {
  phone.setAttribute("data-t", t);
  for (var i = 0; i < sws.length; i++) {
    sws[i].className = "sw" + (sws[i].getAttribute("data-t") === t ? " on" : "");
  }
  try { localStorage.setItem("lumivo-theme", t); } catch (e) {}
}
for (var b = 0; b < sws.length; b++) {
  sws[b].addEventListener("click", function () { setTheme(this.getAttribute("data-t")); });
}
document.getElementById("tb").addEventListener("click", function () {
  panel.style.display = panel.style.display === "block" ? "none" : "block";
});

var savedTheme = null, savedLang = null;
try {
  savedTheme = localStorage.getItem("lumivo-theme");
  savedLang = localStorage.getItem("lumivo-lang");
} catch (e) {}
if (savedTheme) setTheme(savedTheme);
var phoneLang = (navigator.language || "en").toLowerCase().indexOf("bn") === 0 ? "bn" : "en";
setLang(savedLang || phoneLang);

function chatOn() { phone.classList.add("chat"); }
function chatOff() { phone.classList.remove("chat"); }
function bubble(c, t) {
  var d = document.createElement("div");
  d.className = "b " + c + (c === "a" ? " glass" : "");
  d.textContent = t;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}

async function sendMsg() {
  var v = inp.value.trim();
  if (!v || busy) return;
  busy = true;
  chatOn();
  bubble("u", v);
  chat.push({ role: "user", text: v });
  inp.value = "";
  var w = bubble("a", "…");
  var ctrl = new AbortController();
  var tm = setTimeout(function () { ctrl.abort(); }, 15000);
  try {
    var r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chat }),
      signal: ctrl.signal
    });
    var txt = await r.text();
    var d;
    try { d = JSON.parse(txt); } catch (e2) { throw new Error("HTTP " + r.status + " " + txt.slice(0, 150)); }
    if (!r.ok) throw new Error(d.error || ("HTTP " + r.status));
    w.textContent = d.reply;
    chat.push({ role: "model", text: d.reply });
  } catch (e) {
    w.textContent = L[lang].err + (e.name === "AbortError" ? "timeout (15s), no reply from server" : e.message);
    chat.pop();
  }
  clearTimeout(tm);
  busy = false;
  msgs.scrollTop = msgs.scrollHeight;
}

inp.addEventListener("focus", chatOn);
inp.addEventListener("blur", function () {
  setTimeout(function () { if (!msgs.children.length) chatOff(); }, 250);
});
inp.addEventListener("keydown", function (e) { if (e.key === "Enter") sendMsg(); });
document.getElementById("sd").addEventListener("mousedown", function (e) { e.preventDefault(); });
document.getElementById("sd").addEventListener("click", sendMsg);
document.getElementById("mb").addEventListener("click", function () {
  msgs.innerHTML = "";
  chat = [];
  busy = false;
  inp.blur();
  chatOff();
});
var cards = document.querySelectorAll(".card");
for (var k = 0; k < cards.length; k++) {
  cards[k].addEventListener("click", function () {
    inp.value = L[lang][this.getAttribute("data-pk")];
    inp.focus();
  });
}
})();
