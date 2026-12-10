(function () {
var L = {
  bn: { hello: "হ্যালো!", sub: "আজ কী করতে চান?", c1: "নতুন কিছু শিখুন", c2: "ছবির বর্ণনা লিখুন", c3: "লিখুন বা কোড করুন", ph: "Lumivo-কে জিজ্ঞেস করুন…", home: "হোম", explore: "এক্সপ্লোর", hist: "হিস্টোরি", prof: "প্রোফাইল", theme: "থিম বেছে নিন", lang: "ভাষা", t1: "রাত", t2: "অরোরা", t3: "সন্ধ্যা", t4: "বেগুনি", p1: "আমি নতুন কিছু শিখতে চাই। ", p2: "আমাকে একটা ছবির বর্ণনা লিখে দাও: ", p3: "আমাকে একটা কোড লিখে দাও: ", err: "সমস্যা হয়েছে: ", novoice: "এই ব্রাউজারে ভয়েস চলে না। Chrome ব্যবহার করুন।", nomic: "মাইক ব্যবহারের অনুমতি দিন (ব্রাউজারের সেটিংস থেকে)।" },
  en: { hello: "Hello!", sub: "What do you want to do today?", c1: "Learn something new", c2: "Write an image description", c3: "Write or code", ph: "Ask Lumivo…", home: "Home", explore: "Explore", hist: "History", prof: "Profile", theme: "Choose theme", lang: "Language", t1: "Night", t2: "Aurora", t3: "Sunset", t4: "Violet", p1: "I want to learn something new. ", p2: "Write an image description for me: ", p3: "Write some code for me: ", err: "Something went wrong: ", novoice: "Voice is not supported in this browser. Try Chrome.", nomic: "Please allow microphone access in your browser settings." }
};
var phone = document.getElementById("phone");
var panel = document.getElementById("panel");
var inp = document.getElementById("inp");
var msgs = document.getElementById("msgs");
var sws = document.querySelectorAll(".sw");
var lgs = document.querySelectorAll(".lg");
var fileIn = document.getElementById("file");
var prev = document.getElementById("prev");
var pimg = document.getElementById("pimg");
var mic = document.getElementById("mic");
var chat = [];
var busy = false;
var lang = "en";
var pend = null;
var rec = null;
var recOn = false;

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
function bubble(c, t, img) {
  var d = document.createElement("div");
  d.className = "b " + c + (c === "a" ? " glass" : "");
  if (img) {
    var im = document.createElement("img");
    im.src = img;
    d.appendChild(im);
  }
  d.appendChild(document.createTextNode(t));
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}

function clearPend() {
  pend = null;
  prev.className = "";
  pimg.removeAttribute("src");
  fileIn.value = "";
}
document.getElementById("pl").addEventListener("click", function () { fileIn.click(); });
document.getElementById("px").addEventListener("click", clearPend);
fileIn.addEventListener("change", function () {
  var f = fileIn.files && fileIn.files[0];
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function () {
    var im = new Image();
    im.onload = function () {
      var max = 1024;
      var s = Math.min(1, max / Math.max(im.width, im.height));
      var c = document.createElement("canvas");
      c.width = Math.round(im.width * s);
      c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      var url = c.toDataURL("image/jpeg", 0.8);
      pend = { mime: "image/jpeg", data: url.split(",")[1], url: url };
      pimg.src = url;
      prev.className = "on";
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(f);
});

var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
mic.addEventListener("mousedown", function (e) { e.preventDefault(); });
mic.addEventListener("click", function () {
  if (!SR) { chatOn(); bubble("a", L[lang].novoice); return; }
  if (recOn) { rec.stop(); return; }
  rec = new SR();
  rec.lang = lang === "bn" ? "bn-BD" : "en-US";
  rec.interimResults = true;
  rec.continuous = false;
  var base = inp.value;
  rec.onresult = function (e) {
    var t = "";
    for (var i = 0; i < e.results.length; i++) { t += e.results[i][0].transcript; }
    inp.value = (base ? base + " " : "") + t;
  };
  rec.onend = function () { recOn = false; mic.className = "ib2"; };
  rec.onerror = function (e) {
    recOn = false;
    mic.className = "ib2";
    if (e.error === "not-allowed") { chatOn(); bubble("a", L[lang].nomic); }
  };
  recOn = true;
  mic.className = "ib2 rec";
  rec.start();
});

async function sendMsg() {
  var v = inp.value.trim();
  if ((!v && !pend) || busy) return;
  busy = true;
  chatOn();
  var img = pend;
  bubble("u", v, img ? img.url : null);
  var entry = { role: "user", text: v };
  if (img) entry.image = { mime: img.mime, data: img.data };
  chat.push(entry);
  inp.value = "";
  clearPend();
  var w = bubble("a", "…");
  var last = -1;
  for (var q = 0; q < chat.length; q++) { if (chat[q].image) last = q; }
  var payload = chat.map(function (m, i) {
    var o = { role: m.role, text: m.text };
    if (m.image && i === last) o.image = m.image;
    return o;
  });
  var ctrl = new AbortController();
  var tm = setTimeout(function () { ctrl.abort(); }, 40000);
  try {
    var r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: payload }),
      signal: ctrl.signal
    });
    var txt = await r.text();
    var d;
    try { d = JSON.parse(txt); } catch (e2) { throw new Error("HTTP " + r.status + " " + txt.slice(0, 150)); }
    if (!r.ok) throw new Error(d.error || ("HTTP " + r.status));
    w.textContent = d.reply;
    chat.push({ role: "model", text: d.reply });
  } catch (e) {
    w.textContent = L[lang].err + (e.name === "AbortError" ? "timeout (40s)" : e.message);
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
  clearPend();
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
