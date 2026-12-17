(function () {
var L = {
  en: { hello: "Hello", sub: "What do you want to do today?", c1: "Learn something new", c2: "Write an image description", c3: "Write or code", ph: "Ask Lumivo…", fph: "Ask a follow-up…", wp: "Wallpaper & theme", tc: "Theme color", bl: "Blur (when chat starts)", off: "Without blur", on: "With blur", cx: "Cancel", sv: "Save", home: "Home", explore: "Explore", history: "History", profile: "Profile", newchat: "New chat", out: "Sign out", fu: "Ask follow-up", copy: "Copy", share: "Share", listen: "Listen", like: "Like", dislike: "Dislike", regen: "Regenerate", copied: "Copied!", saved: "Saved!", likeMsg: "Glad you liked it!", disMsg: "Sorry about that! I will try to do better.", none: "No chats yet.", delAll: "Delete all", del: "Delete", yes: "Yes", no: "Cancel", outQ: "Sign out from Lumivo?", delQ: "Delete this chat?", delAllQ: "Delete all chats?", lang: "Language", email: "Email", err: "Something went wrong. Please try again.", exT: "Explore", hiT: "History", prT: "Profile", noVoice: "Voice reading is not supported on this browser.", noMic: "Voice input is not supported on this browser.", p1: "I want to learn something new: ", p2: "Write an image description for me: ", p3: "Write some code for me: " },
  bn: { hello: "হ্যালো", sub: "আজ কী করতে চান?", c1: "নতুন কিছু শিখুন", c2: "ছবির বর্ণনা লিখুন", c3: "লিখুন বা কোড করুন", ph: "Lumivo-কে জিজ্ঞেস করুন…", fph: "আরও কিছু জিজ্ঞেস করুন…", wp: "ওয়ালপেপার ও থিম", tc: "থিমের রং", bl: "ব্লার (চ্যাট শুরু হলে)", off: "ব্লার ছাড়া", on: "ব্লার সহ", cx: "বাতিল", sv: "সেভ", home: "হোম", explore: "এক্সপ্লোর", history: "হিস্টোরি", profile: "প্রোফাইল", newchat: "নতুন চ্যাট", out: "সাইন আউট", fu: "আরও জিজ্ঞেস করুন", copy: "কপি", share: "শেয়ার", listen: "শোনা", like: "ভালো লেগেছে", dislike: "ভালো লাগেনি", regen: "নতুন উত্তর", copied: "কপি হয়েছে!", saved: "সেভ হয়েছে!", likeMsg: "ভালো লেগেছে জেনে খুশি!", disMsg: "দুঃখিত! আমি আরও ভালো করার চেষ্টা করব।", none: "এখনো কোনো চ্যাট নেই।", delAll: "সব মুছুন", del: "মুছুন", yes: "হ্যাঁ", no: "বাতিল", outQ: "Lumivo থেকে সাইন আউট করবেন?", delQ: "এই চ্যাটটি মুছবেন?", delAllQ: "সব চ্যাট মুছবেন?", lang: "ভাষা", email: "ইমেইল", err: "সমস্যা হয়েছে। আবার চেষ্টা করুন।", exT: "এক্সপ্লোর", hiT: "হিস্টোরি", prT: "প্রোফাইল", noVoice: "এই ব্রাউজারে ভয়েস পড়ে শোনানো চলে না।", noMic: "এই ব্রাউজারে ভয়েস ইনপুট চলে না।", p1: "আমি নতুন কিছু শিখতে চাই: ", p2: "আমাকে একটা ছবির বর্ণনা লিখে দাও: ", p3: "আমাকে একটা কোড লিখে দাও: " }
};

var EX = {
  en: [
    { n: "Study", items: [["Explain photosynthesis simply", "Explain photosynthesis simply for a student."], ["Make a 7-day study plan", "Make a 7-day study plan for my exams."]] },
    { n: "Code", items: [["Python hello world", "Write a Python hello world program with comments."], ["Explain a JS loop", "Explain a for loop in JavaScript with an example."]] },
    { n: "Writing", items: [["Short professional email", "Write a short professional email asking for a meeting."], ["Improve a paragraph", "Improve this paragraph: "]] },
    { n: "Translate", items: [["Bangla to English", "Translate to English: "], ["English to Bangla", "Translate to Bangla: "]] },
    { n: "Fun", items: [["A short story", "Tell me a short story about a clever cat."], ["A riddle", "Give me a fun riddle."]] }
  ],
  bn: [
    { n: "পড়াশোনা", items: [["সালোকসংশ্লেষ সহজ করে বুঝাও", "সালোকসংশ্লেষ একজন ছাত্রের জন্য সহজ করে বুঝিয়ে বলো।"], ["৭ দিনের পড়ার পরিকল্পনা", "আমার পরীক্ষার জন্য ৭ দিনের পড়ার পরিকল্পনা করে দাও।"]] },
    { n: "কোড", items: [["Python hello world", "মন্তব্যসহ একটা Python hello world প্রোগ্রাম লিখে দাও।"], ["JS লুপ বুঝাও", "একটা উদাহরণসহ JavaScript-এর for লুপ বুঝিয়ে বলো।"]] },
    { n: "লেখা", items: [["ছোট অফিসিয়াল ইমেইল", "একটা ছোট অফিসিয়াল ইমেইল লিখে দাও, মিটিং চেয়ে।"], ["অনুচ্ছেদ উন্নত করো", "এই অনুচ্ছেদটি উন্নত করো: "]] },
    { n: "অনুবাদ", items: [["বাংলা থেকে English", "Translate to English: "], ["English থেকে বাংলা", "বাংলায় অনুবাদ করো: "]] },
    { n: "মজা", items: [["একটা ছোট গল্প", "একটা চতুর বিড়াল নিয়ে ছোট গল্প বলো।"], ["একটা ধাঁধা", "একটা মজার ধাঁধা দাও।"]] }
  ]
};

var IC = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  like: '<path d="M7 10v12"/><path d="M15 5.9L14 10h5.8a2 2 0 0 1 1.9 2.5l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>',
  dislike: '<path d="M17 14V2"/><path d="M9 18.1L10 14H4.2a2 2 0 0 1-1.9-2.5l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z"/>',
  redo: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  explore: '<circle cx="12" cy="12" r="10"/><path d="M16 8l-2 6-6 2 2-6z"/>',
  history: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  palette: '<circle cx="12" cy="12" r="10"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>'
};
function svgOf(n) { return '<svg viewBox="0 0 24 24">' + IC[n] + '</svg>'; }

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
function T(k) { return (L[lang] && L[lang][k]) || L.en[k] || ""; }

var app = $("app"), inp = $("inp"), msgs = $("msgs"), sheet = $("sheet"), shBody = $("shBody");
var lang = localStorage.getItem("lumivo-lang") || "en";
var saved = { w: "A", t: "night", blur: false };
try { var s0 = JSON.parse(localStorage.getItem("lumivo-look") || "null"); if (s0) saved = s0; } catch (e) {}
var C = { w: saved.w, t: saved.t, blur: saved.blur };
var S = { w: saved.w, t: saved.t, blur: saved.blur };
var chatOn = false, busy = false, cur = [], curId = null, pending = null, recog = null, recOn = false;
var convs = [];
try { convs = JSON.parse(localStorage.getItem("lumivo-chats") || "[]"); } catch (e) {}
window.lumivoUser = window.lumivoUser || null;

function saveChats() { localStorage.setItem("lumivo-chats", JSON.stringify(convs.slice(0, 40))); }
function findConv() { for (var i = 0; i < convs.length; i++) if (convs[i].id === curId) return convs[i]; return null; }
function scrollEnd() { msgs.scrollTop = msgs.scrollHeight; }

var tmT = null;
function toast(m) {
  var t = $("toast");
  $("tt").textContent = m;
  t.className = "toast lg show";
  clearTimeout(tmT);
  tmT = setTimeout(function () { t.className = "toast lg"; }, 2200);
}

function confirmBox(msg, yes) {
  var b = document.createElement("div");
  b.className = "confirm lg";
  b.innerHTML = '<p style="margin:0 0 16px;font-size:15px;line-height:1.5"></p><div style="display:flex;gap:8px"><button class="pill" data-c="0"></button><button class="pill sv" data-c="1"></button></div>';
  b.querySelector("p").textContent = msg;
  var bs = b.querySelectorAll("button");
  bs[0].textContent = T("no");
  bs[1].textContent = T("yes");
  bs[0].onclick = function () { b.remove(); };
  bs[1].onclick = function () { b.remove(); yes(); };
  app.appendChild(b);
}

function applyLang() {
  document.documentElement.lang = lang;
  var els = document.querySelectorAll("[data-i]");
  for (var i = 0; i < els.length; i++) els[i].textContent = T(els[i].getAttribute("data-i"));
  inp.placeholder = T("ph");
  $("lEn").className = lang === "en" ? "on" : "";
  $("lBn").className = lang === "bn" ? "on" : "";
  updateHello();
}
function setLang(l) { lang = l; localStorage.setItem("lumivo-lang", l); applyLang(); }

function updateHello() {
  var u = window.lumivoUser;
  var nm = u && u.name ? u.name.split(" ")[0] : "";
  $("h1").innerHTML = nm ? esc(T("hello")) + ', <span class="nm">' + esc(nm) + "</span>!" : esc(T("hello")) + "!";
}
function updateAvatar() {
  var u = window.lumivoUser;
  var av = $("avatar");
  if (u && u.photo) av.innerHTML = '<img src="' + esc(u.photo) + '" referrerpolicy="no-referrer" alt="">';
  else av.innerHTML = "<span>" + esc(u && u.name ? u.name.charAt(0).toUpperCase() : "L") + "</span>";
}
window.addEventListener("lumivo-user", function (e) { window.lumivoUser = e.detail; updateHello(); updateAvatar(); });

function applyLook() {
  app.setAttribute("data-w", S.w);
  app.setAttribute("data-t", S.t);
  app.className = "app" + (chatOn ? " chat" : "") + (recOn ? "" : "");
  var key = chatOn ? (S.blur ? (S.w === "A" ? "C" : "D") : S.w) : S.w;
  var ks = ["A", "B", "C", "D"];
  for (var i = 0; i < 4; i++) $("b" + ks[i]).className = "bg" + (ks[i] === key ? " on" : "");
  $("oA").className = "opt" + (S.w === "A" ? " on" : "");
  $("oB").className = "opt" + (S.w === "B" ? " on" : "");
  $("colors").className = S.w === "B" ? "" : "hide";
  var cbs = document.querySelectorAll(".cb");
  for (var j = 0; j < cbs.length; j++) cbs[j].className = "cb" + (cbs[j].getAttribute("data-t") === S.t ? " on" : "");
  $("bOff").className = "pill" + (S.blur ? "" : " on");
  $("bOn").className = "pill" + (S.blur ? " on" : "");
}

function openPanel() { closeDrawer(); closeSheet(); S = { w: C.w, t: C.t, blur: C.blur }; $("panel").className = "panel lg"; applyLook(); }
function closePanel() { $("panel").className = "panel lg shut"; }
function cancelPanel() { S = { w: C.w, t: C.t, blur: C.blur }; closePanel(); applyLook(); }
function savePanel() {
  C = { w: S.w, t: S.t, blur: S.blur };
  localStorage.setItem("lumivo-look", JSON.stringify(C));
  closePanel(); applyLook(); toast(T("saved"));
}
function panelOpen() { return $("panel").className.indexOf("shut") === -1; }

function openDrawer() { closeSheet(); closePanel(); $("drawer").className = "drawer lg"; $("scrim").className = "scrim"; }
function closeDrawer() { $("drawer").className = "drawer lg hide"; $("scrim").className = "scrim hide"; }
function setNav(k) {
  var bs = document.querySelectorAll("#nav button");
  for (var i = 0; i < bs.length; i++) bs[i].className = bs[i].getAttribute("data-go") === k ? "on" : "";
}
function closeSheet() { sheet.className = "sheet lg hide"; }
function openSheet(kind) {
  closeDrawer(); closePanel();
  sheet.className = "sheet lg";
  setNav(kind);
  if (kind === "explore") { $("shT").textContent = T("exT"); renderExplore(); }
  if (kind === "history") { $("shT").textContent = T("hiT"); renderHistory(); }
  if (kind === "profile") { $("shT").textContent = T("prT"); renderProfile(); }
}

function openChatWith(text) {
  closeSheet(); setNav("home");
  inp.value = text;
  inp.focus();
}

function renderExplore() {
  var list = EX[lang], h = "";
  for (var i = 0; i < list.length; i++) {
    h += '<p class="plabel">' + esc(list[i].n) + "</p>";
    for (var j = 0; j < list[i].items.length; j++) {
      h += '<button class="item" data-i1="' + i + '" data-j1="' + j + '"><span>' + esc(list[i].items[j][0]) + '</span><span class="tag">+</span></button>';
    }
  }
  shBody.innerHTML = h;
  var bs = shBody.querySelectorAll("[data-i1]");
  for (var k = 0; k < bs.length; k++) {
    bs[k].onclick = function () {
      var it = EX[lang][+this.getAttribute("data-i1")].items[+this.getAttribute("data-j1")];
      openChatWith(it[1]);
    };
  }
}

function renderHistory() {
  if (!convs.length) { shBody.innerHTML = '<p class="plabel">' + esc(T("none")) + "</p>"; return; }
  var h = '<button class="mini" id="delAll" style="margin-bottom:10px">' + esc(T("delAll")) + "</button>";
  for (var i = 0; i < convs.length; i++) {
    var c = convs[i];
    h += '<div class="item" data-open="' + esc(c.id) + '"><span style="flex:1;min-width:0"><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(c.title) + '</span><small>' + esc(c.date) + '</small></span><button class="mini" data-del="' + esc(c.id) + '">' + esc(T("del")) + "</button></div>";
  }
  shBody.innerHTML = h;
  $("delAll").onclick = function () {
    confirmBox(T("delAllQ"), function () { convs = []; saveChats(); if (chatOn) resetChat(); renderHistory(); });
  };
  var rows = shBody.querySelectorAll("[data-open]");
  for (var k = 0; k < rows.length; k++) {
    rows[k].onclick = function (e) {
      var d = e.target.closest ? e.target.closest("[data-del]") : null;
      var id = this.getAttribute("data-open");
      if (d) {
        e.stopPropagation();
        confirmBox(T("delQ"), function () {
          convs = convs.filter(function (c) { return c.id !== id; });
          saveChats();
          if (curId === id) resetChat();
          renderHistory();
        });
        return;
      }
      var conv = null;
      for (var q = 0; q < convs.length; q++) if (convs[q].id === id) conv = convs[q];
      if (conv) loadConv(conv);
    };
  }
}

function renderProfile() {
  var u = window.lumivoUser || {};
  var av = u.photo
    ? '<img src="' + esc(u.photo) + '" referrerpolicy="no-referrer" style="width:64px;height:64px;border-radius:50%;object-fit:cover" alt="">'
    : '<div class="av" style="width:64px;height:64px"><span>' + esc((u.name || "L").charAt(0).toUpperCase()) + "</span></div>";
  shBody.innerHTML =
    '<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">' + av +
    '<div><div style="font-size:17px">' + esc(u.name || "") + '</div><small style="opacity:.75">' + esc(u.email || "") + "</small></div></div>" +
    '<button class="item" id="pWall">' + esc(T("wp")) + '<span class="tag">›</span></button>' +
    '<button class="item" id="pLang">' + esc(T("lang")) + " · " + (lang === "bn" ? "বাংলা" : "English") + '<span class="tag">›</span></button>' +
    '<button class="item danger" id="pOut">' + esc(T("out")) + "</button>";
  $("pWall").onclick = function () { openPanel(); };
  $("pLang").onclick = function () { setLang(lang === "bn" ? "en" : "bn"); renderProfile(); };
  $("pOut").onclick = function () { confirmBox(T("outQ"), function () { if (window.lumivoSignOut) window.lumivoSignOut(); }); };
}

function copyText(t) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(function () {});
  toast(T("copied"));
}
function shareText(t) {
  if (navigator.share) navigator.share({ text: t }).catch(function () {});
  else copyText(t);
}

function setPlay(b, on) {
  b.setAttribute("data-on", on ? "1" : "0");
  b.innerHTML = svgOf(on ? "pause" : "play");
  b.className = "ab lg" + (on ? " on" : "");
}

function actBtn(icon, label, onclick, on) {
  var b = document.createElement("button");
  b.className = "ab lg" + (on ? " on" : "");
  b.setAttribute("aria-label", label);
  b.innerHTML = svgOf(icon);
  b.onclick = onclick;
  return b;
}

function addUser(text, img) {
  var t = document.createElement("div");
  t.className = "turn u";
  var b = document.createElement("div");
  b.className = "b u lg";
  if (img) { var im = document.createElement("img"); im.src = img; b.appendChild(im); }
  b.appendChild(document.createTextNode(text));
  t.appendChild(b);
  msgs.appendChild(t);
  scrollEnd();
  return t;
}

function addAnswer(item) {
  var t = document.createElement("div");
  t.className = "turn a";
  var b = document.createElement("div");
  b.className = "b a lg";
  b.innerHTML = fmt(item.text);
  t.appendChild(b);

  var row = document.createElement("div");
  row.className = "acts";
  row.appendChild(actBtn("copy", T("copy"), function () { copyText(item.text); }));
  row.appendChild(actBtn("share", T("share"), function () { shareText(item.text); }));

  var pl = actBtn("play", T("listen"), null, false);
  pl.onclick = function () {
    if (!window.speechSynthesis) { toast(T("noVoice")); return; }
    var sy = window.speechSynthesis;
    if (pl.getAttribute("data-on") === "1") { sy.cancel(); setPlay(pl, false); return; }
    sy.cancel();
    var u = new SpeechSynthesisUtterance(item.text);
    u.lang = lang === "bn" ? "bn-BD" : "en-US";
    u.onend = function () { setPlay(pl, false); };
    u.onerror = u.onend;
    setPlay(pl, true);
    sy.speak(u);
  };
  row.appendChild(pl);

  var up = actBtn("like", T("like"), null, item.fb === 1);
  var dn = actBtn("dislike", T("dislike"), null, item.fb === -1);
  up.onclick = function () {
    item.fb = item.fb === 1 ? 0 : 1;
    up.className = "ab lg" + (item.fb === 1 ? " on" : "");
    dn.className = "ab lg";
    if (item.fb === 1) toast(T("likeMsg"));
    saveChats();
  };
  dn.onclick = function () {
    item.fb = item.fb === -1 ? 0 : -1;
    dn.className = "ab lg" + (item.fb === -1 ? " on" : "");
    up.className = "ab lg";
    if (item.fb === -1) toast(T("disMsg"));
    saveChats();
  };
  row.appendChild(up);
  row.appendChild(dn);

  var rg = actBtn("redo", T("regen"), function () {
    if (busy || t !== msgs.lastElementChild) return;
    if (cur.length && cur[cur.length - 1].role === "model") cur.pop();
    var conv = findConv();
    if (conv && conv.items.length && conv.items[conv.items.length - 1].role === "model") conv.items.pop();
    t.remove();
    request();
  }, false);
  row.appendChild(rg);

  var fu = document.createElement("button");
  fu.className = "ab lg";
  fu.innerHTML = svgOf("plus") + "<span>" + esc(T("fu")) + "</span>";
  fu.onclick = function () { inp.value = ""; inp.focus(); };
  row.appendChild(fu);

  t.appendChild(row);
  msgs.appendChild(t);
  scrollEnd();
  return t;
}

function ensureConv(firstText) {
  if (!curId) {
    curId = Date.now().toString(36);
    convs.unshift({
      id: curId,
      title: (firstText || "Image").slice(0, 40),
      date: new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB"),
      items: []
    });
  }
  return findConv();
}

function payload() {
  var li = -1;
  for (var i = 0; i < cur.length; i++) if (cur[i].image) li = i;
  return cur.map(function (m, i) {
    var o = { role: m.role, text: m.text };
    if (i === li) o.image = m.image;
    return o;
  });
}

async function request() {
  busy = true;
  var wait = document.createElement("div");
  wait.className = "turn a";
  wait.innerHTML = '<div class="b a lg">…</div>';
  msgs.appendChild(wait);
  scrollEnd();
  var conv = findConv();
  var ctrl = new AbortController();
  var tm = setTimeout(function () { ctrl.abort(); }, 40000);
  try {
    var tok = window.lumivoToken ? await window.lumivoToken() : "";
    var r = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + tok },
      body: JSON.stringify({ messages: payload() }),
      signal: ctrl.signal
    });
    var txt = await r.text();
    var d;
    try { d = JSON.parse(txt); } catch (e2) { throw new Error(T("err")); }
    if (!r.ok) throw new Error(d.error || T("err"));
    var item = { role: "model", text: d.reply, fb: 0 };
    cur.push({ role: "model", text: d.reply });
    if (conv) conv.items.push(item);
    saveChats();
    wait.remove();
    addAnswer(item);
  } catch (e) {
    wait.remove();
    var er = document.createElement("div");
    er.className = "turn a";
    var eb = document.createElement("div");
    eb.className = "b a lg";
    eb.textContent = e.name === "AbortError" ? T("err") : e.message;
    er.appendChild(eb);
    msgs.appendChild(er);
  }
  clearTimeout(tm);
  busy = false;
  scrollEnd();
}

function send() {
  var v = inp.value.trim();
  if ((!v && !pending) || busy) return;
  var img = pending;
  hidePreview();
  inp.value = "";
  var conv = ensureConv(v);
  addUser(v, img ? img.url : null);
  cur.push({ role: "user", text: v, image: img ? { mime: img.mime, data: img.data } : null });
  if (conv) conv.items.push({ role: "user", text: v });
  saveChats();
  request();
}

function resetChat() {
  cur = [];
  curId = null;
  msgs.innerHTML = "";
  chatOn = false;
  applyLook();
}
function goHome() {
  closeSheet(); closeDrawer(); closePanel();
  inp.blur();
  app.classList.remove("kb");
  resetChat();
  setNav("home");
}

function loadConv(c) {
  curId = c.id;
  cur = [];
  msgs.innerHTML = "";
  for (var i = 0; i < c.items.length; i++) {
    var it = c.items[i];
    cur.push({ role: it.role, text: it.text });
    if (it.role === "user") addUser(it.text, null);
    else addAnswer(it);
  }
  chatOn = true;
  closeSheet();
  setNav("home");
  applyLook();
  scrollEnd();
}

function hidePreview() {
  pending = null;
  $("prev").className = "prev hide";
  $("pimg").removeAttribute("src");
  $("file").value = "";
}

function openChatFocus() {
  if (panelOpen()) cancelPanel();
  closeSheet();
  chatOn = true;
  app.classList.add("kb");
  applyLook();
}

inp.addEventListener("focus", openChatFocus);
inp.addEventListener("blur", function () {
  setTimeout(function () {
    app.classList.remove("kb");
    if (!msgs.children.length) { chatOn = false; applyLook(); }
  }, 250);
});
inp.addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
$("send").addEventListener("mousedown", function (e) { e.preventDefault(); });
$("send").addEventListener("click", send);

$("plus").onclick = function () { $("file").click(); };
$("file").addEventListener("change", function () {
  var f = $("file").files && $("file").files[0];
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function () {
    var im = new Image();
    im.onload = function () {
      var s = Math.min(1, 1024 / Math.max(im.width, im.height));
      var c = document.createElement("canvas");
      c.width = Math.round(im.width * s);
      c.height = Math.round(im.height * s);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      var url = c.toDataURL("image/jpeg", 0.8);
      pending = { mime: "image/jpeg", data: url.split(",")[1], url: url };
      $("pimg").src = url;
      $("prev").className = "prev";
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(f);
});
$("px").onclick = hidePreview;

var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
$("mic").addEventListener("mousedown", function (e) { e.preventDefault(); });
$("mic").onclick = function () {
  if (!SR) { toast(T("noMic")); return; }
  if (recOn && recog) { recog.stop(); return; }
  recog = new SR();
  recog.lang = lang === "bn" ? "bn-BD" : "en-US";
  recog.interimResults = true;
  recog.continuous = false;
  var base = inp.value;
  recog.onresult = function (e) {
    var t = "";
    for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
    inp.value = (base ? base + " " : "") + t;
  };
  recog.onend = function () { recOn = false; $("mic").className = "ib2"; };
  recog.onerror = function () { recOn = false; $("mic").className = "ib2"; };
  recOn = true;
  $("mic").className = "ib2 rec";
  recog.start();
};

$("palette").onclick = function () { if (panelOpen()) cancelPanel(); else openPanel(); };
$("oA").onclick = function () { S.w = "A"; applyLook(); };
$("oB").onclick = function () { S.w = "B"; applyLook(); };
$("bOn").onclick = function () { S.blur = true; applyLook(); };
$("bOff").onclick = function () { S.blur = false; applyLook(); };
var cbs = document.querySelectorAll(".cb");
for (var j = 0; j < cbs.length; j++) cbs[j].onclick = function () { S.t = this.getAttribute("data-t"); applyLook(); };
$("cx").onclick = cancelPanel;
$("sv").onclick = savePanel;

$("lEn").onclick = function () { setLang("en"); };
$("lBn").onclick = function () { setLang("bn"); };

$("menu").onclick = function () { if ($("drawer").className.indexOf("hide") > -1) openDrawer(); else closeDrawer(); };
$("scrim").onclick = closeDrawer;
$("homeTop").onclick = goHome;
$("dNew").onclick = function () { closeDrawer(); goHome(); };
$("dPanel").onclick = function () { closeDrawer(); openPanel(); };
$("dOut").onclick = function () { closeDrawer(); confirmBox(T("outQ"), function () { if (window.lumivoSignOut) window.lumivoSignOut(); }); };
$("shX").onclick = function () { closeSheet(); setNav(chatOn ? "home" : "home"); };

var nb = document.querySelectorAll("#nav button");
for (var n = 0; n < nb.length; n++) {
  nb[n].onclick = function () {
    var k = this.getAttribute("data-go");
    if (k === "home") { closeSheet(); closePanel(); setNav("home"); }
    else openSheet(k);
  };
}

var cards = document.querySelectorAll(".card");
for (var k = 0; k < cards.length; k++) {
  cards[k].onclick = function () { openChatWith(T(this.getAttribute("data-pk"))); };
}

applyLang();
updateHello();
updateAvatar();
applyLook();
})();
