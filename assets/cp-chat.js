/* Corner Pixel AI assistant – chat bubble
   Add to a page with:
   <script src="/assets/cp-chat.js" data-endpoint="https://...workers.dev" data-shop="petal-and-stem"
     data-name="Petal & Stem" data-greeting="Hi! ..." data-accent="#e2386b" data-suggestions="A|B|C" defer></script>
   Enquiries are sent to a Netlify form named "chat-enquiry" on the same page. */
(() => {
  const me = document.currentScript;
  const cfg = {
    endpoint: me.dataset.endpoint || "",
    shop: me.dataset.shop || "",
    name: me.dataset.name || "Shop",
    greeting: me.dataset.greeting || "Hi! How can I help?",
    accent: me.dataset.accent || "#ff5a3c",
    note: me.dataset.note || "",
    suggestions: (me.dataset.suggestions || "").split("|").filter(Boolean),
  };

  if (!/^https?:\/\//.test(cfg.endpoint)) return; // not connected yet: show nothing

  const css = `
.cpc-btn{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:10px;min-height:56px;padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--cpc);color:#fff;font:700 16px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);cursor:pointer}
.cpc-btn svg{width:24px;height:24px}
.cpc-btn .dot{width:9px;height:9px;border-radius:50%;background:#7CFF9B;box-shadow:0 0 0 3px rgba(124,255,155,.25)}
.cpc-btn:focus-visible,.cpc-panel button:focus-visible,.cpc-panel textarea:focus-visible{outline:3px solid #111;outline-offset:3px}
.cpc-panel{position:fixed;right:18px;bottom:18px;z-index:61;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100svh - 36px));display:none;flex-direction:column;background:#fff;color:#1b1b1b;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.3);overflow:hidden;font:15px/1.45 Inter,system-ui,sans-serif}
.cpc-panel.open{display:flex}
.cpc-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 18px;background:var(--cpc);color:#fff}
.cpc-head b{display:block;font-size:16px}
.cpc-head small{opacity:.9;font-size:12.5px}
.cpc-head button{margin-left:auto;width:40px;height:40px;border:0;border-radius:10px;background:rgba(255,255,255,.18);color:#fff;font-size:22px;cursor:pointer}
.cpc-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#faf8f6}
.cpc-m{max-width:85%;padding:10px 13px;border-radius:16px;white-space:pre-wrap;word-wrap:break-word}
.cpc-m.bot{background:#fff;border:1px solid #ece6e1;border-bottom-left-radius:4px;align-self:flex-start}
.cpc-m.you{background:var(--cpc);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}
.cpc-m.ok{align-self:center;background:#e9f8ee;color:#145c2c;border:1px solid #bfe8cc;font-size:13.5px;text-align:center}
.cpc-typing{display:inline-flex;gap:4px}.cpc-typing i{width:7px;height:7px;border-radius:50%;background:#bbb;animation:cpcb 1s infinite}
.cpc-typing i:nth-child(2){animation-delay:.15s}.cpc-typing i:nth-child(3){animation-delay:.3s}
@keyframes cpcb{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.cpc-sug{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px;background:#faf8f6}
.cpc-sug button{border:1px solid #e2dbd5;background:#fff;color:#1b1b1b;border-radius:999px;padding:8px 12px;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;min-height:36px}
.cpc-form{display:flex;gap:8px;padding:12px;border-top:1px solid #ece6e1;background:#fff}
.cpc-form textarea{flex:1;resize:none;height:46px;max-height:110px;padding:12px;border:1px solid #e2dbd5;border-radius:12px;font:16px/1.3 Inter,system-ui,sans-serif;color:#1b1b1b}
.cpc-form button{width:46px;height:46px;border:0;border-radius:12px;background:var(--cpc);color:#fff;cursor:pointer;flex:none}
.cpc-form button svg{width:20px;height:20px}
.cpc-note{font-size:11.5px;color:#7a736d;text-align:center;padding:0 12px 10px;background:#fff}
@media(max-width:480px){.cpc-panel{right:0;bottom:0;width:100vw;height:100svh;border-radius:0}.cpc-btn .lbl{display:none}.cpc-btn{padding:0 16px}}
@media (prefers-reduced-motion:reduce){.cpc-typing i{animation:none}}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const chatIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';
  const sendIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  const root = document.createElement("div");
  root.style.setProperty("--cpc", cfg.accent);
  root.innerHTML = `
<button class="cpc-btn" type="button" aria-haspopup="dialog" aria-expanded="false">${chatIcon}<span class="lbl">Ask us anything</span><span class="dot" aria-hidden="true"></span></button>
<div class="cpc-panel" role="dialog" aria-label="Chat with ${cfg.name}">
  <div class="cpc-head"><div><b>${cfg.name}</b><small>AI assistant · replies instantly</small></div><button type="button" aria-label="Close chat">×</button></div>
  <div class="cpc-log" aria-live="polite"></div>
  <div class="cpc-sug"></div>
  <form class="cpc-form"><label style="position:absolute;left:-9999px" for="cpc-in">Your message</label><textarea id="cpc-in" rows="1" maxlength="600" placeholder="Type your question…"></textarea><button type="submit" aria-label="Send">${sendIcon}</button></form>
  ${cfg.note ? `<div class="cpc-note">${cfg.note}</div>` : ""}
</div>`;
  document.body.appendChild(root);

  const btn = root.querySelector(".cpc-btn");
  const panel = root.querySelector(".cpc-panel");
  const log = root.querySelector(".cpc-log");
  const sug = root.querySelector(".cpc-sug");
  const form = root.querySelector(".cpc-form");
  const input = root.querySelector("textarea");
  const history = [];
  let busy = false;

  function add(text, who) {
    const d = document.createElement("div");
    d.className = "cpc-m " + who;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function open() {
    panel.classList.add("open");
    btn.style.display = "none";
    btn.setAttribute("aria-expanded", "true");
    if (!log.children.length) {
      add(cfg.greeting, "bot");
      cfg.suggestions.forEach((s) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = s;
        b.onclick = () => send(s);
        sug.appendChild(b);
      });
    }
    setTimeout(() => input.focus(), 50);
  }
  function close() {
    panel.classList.remove("open");
    btn.style.display = "";
    btn.setAttribute("aria-expanded", "false");
    btn.focus();
  }
  btn.onclick = open;
  root.querySelector(".cpc-head button").onclick = close;
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  async function sendEnquiry(enq) {
    const body = new URLSearchParams({
      "form-name": "chat-enquiry",
      name: enq.name || "",
      contact: enq.contact || "",
      request: enq.request || "",
      transcript: history.map((m) => (m.role === "user" ? "Customer: " : "Assistant: ") + m.content).join("\n"),
    });
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      add(r.ok ? "✓ Your request has been sent to the shop" : "Couldn't send automatically – please email the shop.", "ok");
    } catch {
      add("Couldn't send automatically – please email the shop.", "ok");
    }
  }

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    sug.innerHTML = "";
    busy = true;
    add(text, "you");
    history.push({ role: "user", content: text });
    input.value = "";
    const t = add("", "bot");
    t.innerHTML = '<span class="cpc-typing" aria-label="Typing"><i></i><i></i><i></i></span>';
    let reply = "", enquiry = null;
    try {
      if (!/^https?:\/\//.test(cfg.endpoint)) throw new Error("no endpoint");
      const r = await fetch(cfg.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shop: cfg.shop, messages: history }),
      });
      const data = await r.json();
      reply = data.reply || "Sorry, I'm having trouble right now. Please try again in a minute.";
      enquiry = data.enquiry || null;
    } catch {
      reply = "Sorry, the assistant isn't available right now. Please try again later.";
    }
    t.textContent = reply;
    history.push({ role: "assistant", content: reply });
    log.scrollTop = log.scrollHeight;
    busy = false;
    if (enquiry) sendEnquiry(enquiry);
    input.focus();
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });

  if (new URLSearchParams(location.search).get("chat") === "open") open();
})();
