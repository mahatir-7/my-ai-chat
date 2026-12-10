(function () {
  var msgs = document.getElementById("msgs");
  var inp = document.getElementById("inp");
  var sd = document.getElementById("sd");
  var comp = document.querySelector(".comp");
  if (!msgs || !inp || !sd || !comp) return;

  var T = {
    en: {
      copied: "Copied!",
      copyfail: "Could not copy.",
      liked: "Glad you liked it!",
      disliked: "Sorry about that! I'll try to do better.",
      nospeak: "Reading aloud is not supported here.",
      noimg: "Can't redo an answer that came from an image.",
      disc: "Lumivo is AI and can make mistakes."
    },
    bn: {
      copied: "কপি হয়েছে!",
      copyfail: "কপি করা যায়নি।",
      liked: "ভালো লেগেছে জেনে খুশি!",
      disliked: "দুঃখিত! আমি আরও ভালো করার চেষ্টা করব।",
      nospeak: "এখানে পড়ে শোনানো চলবে না।",
      noimg: "ছবির প্রশ্নের উত্তর আবার নেওয়া যাবে না।",
      disc: "Lumivo একটি AI, ভুল করতে পারে।"
    }
  };
  function isBn() { return document.documentElement.lang === "bn"; }
  function tr(k) { return T[isBn() ? "bn" : "en"][k]; }

  var st = document.createElement("style");
  st.textContent =
    ".acts{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}" +
    ".acts button{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.1);color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}" +
    ".acts button.on{background:var(--ac);box-shadow:0 0 12px var(--ac)}" +
    ".acts svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
    "#toast{position:fixed;left:50%;bottom:130px;transform:translateX(-50%);background:rgba(0,0,0,.8);color:#fff;padding:10px 16px;border-radius:20px;font-size:14px;max-width:86%;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s;z-index:50}" +
    "#toast.show{opacity:1}" +
    "#disc{text-align:center;font-size:11px;color:rgba(255,255,255,.5);margin:6px 0 2px}" +
    ".phone:not(.chat) #disc{display:none}";
  document.head.appendChild(st);

  var toastEl = document.createElement("div");
  toastEl.id = "toast";
  document.body.appendChild(toastEl);
  var tt = null;
  function toast(t) {
    toastEl.textContent = t;
    toastEl.className = "show";
    clearTimeout(tt);
    tt = setTimeout(function () { toastEl.className = ""; }, 2400);
  }

  var disc = document.createElement("div");
  disc.id = "disc";
  comp.parentNode.insertBefore(disc, comp.nextSibling);

  var ICONS = {
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    up: '<path d="M7 10v12"/><path d="M15 5.9L14 10h5.8a2 2 0 0 1 1.9 2.5l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>',
    down: '<path d="M17 14V2"/><path d="M9 18.1L10 14H4.2a2 2 0 0 1-1.9-2.5l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z"/>',
    redo: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'
  };
  function mk(icon, label, fn) {
    var b = document.createElement("button");
    b.setAttribute("aria-label", label);
    b.innerHTML = '<svg viewBox="0 0 24 24">' + ICONS[icon] + "</svg>";
    b.addEventListener("mousedown", function (e) { e.preventDefault(); });
    if (fn) b.addEventListener("click", fn);
    return b;
  }

  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return false; });
    }
    return Promise.resolve(false);
  }

  function addBar(b) {
    var text = b.textContent;
    var bar = document.createElement("div");
    bar.className = "acts";

    bar.appendChild(mk("copy", "Copy", function () {
      copyText(text).then(function (ok) { toast(ok ? tr("copied") : tr("copyfail")); });
    }));

    bar.appendChild(mk("share", "Share", function () {
      if (navigator.share) {
        navigator.share({ text: text }).catch(function () {});
      } else {
        copyText(text).then(function (ok) { toast(ok ? tr("copied") : tr("copyfail")); });
      }
    }));

    bar.appendChild(mk("play", "Listen", function () {
      var synth = window.speechSynthesis;
      if (!synth) { toast(tr("nospeak")); return; }
      if (synth.speaking) { synth.cancel(); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = isBn() ? "bn-BD" : "en-US";
      synth.speak(u);
    }));

    var up = mk("up", "Like", null);
    var down = mk("down", "Dislike", null);
    up.addEventListener("click", function () {
      down.classList.remove("on");
      up.classList.add("on");
      toast(tr("liked"));
    });
    down.addEventListener("click", function () {
      up.classList.remove("on");
      down.classList.add("on");
      toast(tr("disliked"));
    });
    bar.appendChild(up);
    bar.appendChild(down);

    var rg = mk("redo", "Try again", function () {
      if (b !== msgs.lastElementChild) return;
      var pb = b.previousElementSibling;
      if (!pb || !pb.classList.contains("u")) return;
      if (pb.querySelector("img")) { toast(tr("noimg")); return; }
      var q = pb.textContent;
      msgs.removeChild(b);
      msgs.removeChild(pb);
      inp.value = q;
      sd.click();
    });
    rg.className = "rg";
    bar.appendChild(rg);

    b.appendChild(bar);
  }

  function skip(t) {
    var s = ["Something went wrong", "সমস্যা হয়েছে", "Voice is not", "এই ব্রাউজারে ভয়েস", "Please allow microphone", "মাইক ব্যবহারের"];
    for (var i = 0; i < s.length; i++) {
      if (t.indexOf(s[i]) === 0) return true;
    }
    return false;
  }

  function scan() {
    var list = msgs.querySelectorAll(".b.a");
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.querySelector(".acts")) continue;
      var t = (b.textContent || "").trim();
      if (!t || t === "…" || skip(t)) continue;
      addBar(b);
    }
    var rgs = msgs.querySelectorAll(".rg");
    for (var j = 0; j < rgs.length; j++) {
      var bubble = rgs[j].parentNode.parentNode;
      rgs[j].style.display = bubble === msgs.lastElementChild ? "" : "none";
    }
    disc.textContent = tr("disc");
  }
  new MutationObserver(scan).observe(msgs, { childList: true, subtree: true });
  scan();
})();
