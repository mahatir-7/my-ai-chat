import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  GoogleAuthProvider,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

var cfg = {
  apiKey: "AIzaSyCJpjzq9Bt17CoA5b3IwlISo0-wJ0ZjeFM",
  authDomain: "lumivo-d37ed.firebaseapp.com",
  projectId: "lumivo-d37ed",
  storageBucket: "lumivo-d37ed.firebasestorage.app",
  messagingSenderId: "624117763817",
  appId: "1:624117763817:web:4b7bfa18812c0e996caa78"
};

var app = initializeApp(cfg);
var auth = getAuth(app);
var provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

var bn = (navigator.language || "en").toLowerCase().indexOf("bn") === 0;
var S = bn
  ? { sub: "চ্যাট শুরু করতে লগইন করুন", btn: "Google দিয়ে ঢুকুন", fail: "লগইন হয়নি: ", out: "লগআউট করবেন?" }
  : { sub: "Sign in to start chatting", btn: "Continue with Google", fail: "Login failed: ", out: "Sign out?" };

var st = document.createElement("style");
st.textContent =
  "#login{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:24px;background:#020824 url(file_0000000077888211b212837395dcdb7a.png) center/cover no-repeat}" +
  "#login::before{content:'';position:absolute;inset:0;background:rgba(0,0,0,.5)}" +
  "#login .lbox{position:relative;width:100%;max-width:340px;padding:28px 22px;border-radius:26px;text-align:center;color:#fff}" +
  "#login .llogo{width:60px;height:60px;margin:0 auto 12px;border-radius:50%;background:#176BFF;box-shadow:0 0 24px #176BFF;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:500}" +
  "#login h2{margin:0;font-size:28px;font-weight:500}" +
  "#login p{margin:8px 0 22px;color:rgba(255,255,255,.8);font-size:15px}" +
  "#lbtn{width:100%;height:48px;border:0;border-radius:24px;background:#fff;color:#222;font:inherit;font-size:16px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer}" +
  "#login.ld #lbtn{display:none}" +
  "#lerr{margin-top:14px;font-size:13px;color:#ff9aa8;min-height:16px;word-break:break-word}" +
  ".av{overflow:hidden;cursor:pointer}" +
  ".av img{width:100%;height:100%;object-fit:cover;border-radius:50%}";
document.head.appendChild(st);

var G =
  '<svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

var ov = document.createElement("div");
ov.id = "login";
ov.className = "ld";
ov.innerHTML =
  '<div class="lbox glass"><div class="llogo">L</div><h2>Lumivo</h2><p>' + S.sub + '</p>' +
  '<button id="lbtn">' + G + '<span>' + S.btn + '</span></button><div id="lerr"></div></div>';
document.body.appendChild(ov);

var errEl = document.getElementById("lerr");
document.getElementById("lbtn").addEventListener("click", function () {
  errEl.textContent = "";
  signInWithPopup(auth, provider).catch(function (e) {
    if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
      signInWithRedirect(auth, provider);
      return;
    }
    if (e && e.code === "auth/popup-closed-by-user") return;
    errEl.textContent = S.fail + (e && e.code ? e.code : "error");
  });
});

var uname = "";
function greet() {
  var h = document.querySelector(".hello h1");
  if (!h || !uname) return;
  var t = h.textContent;
  if (t === "Hello!") h.textContent = "Hello, " + uname + "!";
  else if (t === "হ্যালো!") h.textContent = "হ্যালো, " + uname + "!";
}
var hh = document.querySelector(".hello h1");
if (hh) {
  new MutationObserver(greet).observe(hh, { childList: true, characterData: true, subtree: true });
}

onAuthStateChanged(auth, function (u) {
  ov.className = "";
  if (u) {
    uname = (u.displayName || "").split(" ")[0];
    ov.style.display = "none";
    var av = document.querySelector(".av");
    if (av) {
      av.textContent = "";
      if (u.photoURL) {
        var im = document.createElement("img");
        im.src = u.photoURL;
        im.referrerPolicy = "no-referrer";
        im.alt = "";
        av.appendChild(im);
      } else {
        av.textContent = (uname || "L").charAt(0).toUpperCase();
      }
    }
    greet();
  } else {
    uname = "";
    ov.style.display = "flex";
  }
});

var avEl = document.querySelector(".av");
if (avEl) {
  avEl.addEventListener("click", function () {
    if (confirm(S.out)) {
      var mb = document.getElementById("mb");
      if (mb) mb.click();
      signOut(auth);
    }
  });
}

var realFetch = window.fetch.bind(window);
window.fetch = async function (input, init) {
  try {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (url.indexOf("/api/chat") !== -1 && auth.currentUser) {
      var tok = await auth.currentUser.getIdToken();
      init = init || {};
      var h = new Headers(init.headers || {});
      h.set("Authorization", "Bearer " + tok);
      init.headers = h;
    }
  } catch (e) {}
  return realFetch(input, init);
};
