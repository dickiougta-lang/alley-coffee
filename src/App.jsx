import { useState, useEffect, useRef } from "react";

/* ════════════════════════════════════════════════════════════
   ⚠️ 上線前必做：把下面這行的佔位符換成你的 Formspree endpoint
   步驟看檔案最下方的「上線三步驟」註解
   ════════════════════════════════════════════════════════════ */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaqzvjdy";  // ← 換成你的網址

/* ── Visual Placeholders (CSS-only, replace with client photos) ── */
function PhotoPlaceholder({ label, height = 240, gradient, children, style = {} }) {
  const gradients = {
    hero: "linear-gradient(135deg, #1a2e1f 0%, #2d4a35 30%, #1f3528 60%, #162418 100%)",
    warm: "linear-gradient(135deg, #3b2f24 0%, #5a4636 40%, #3b2f24 100%)",
    light: "linear-gradient(160deg, #d4c4a8 0%, #c2ad8d 50%, #b89e78 100%)",
    moody: "linear-gradient(145deg, #2a3a2e 0%, #1b2b1f 50%, #1f2f23 100%)",
    golden: "linear-gradient(135deg, #8b7355 0%, #a6896a 40%, #7a6348 100%)",
  };
  return (
    <div style={{
      height, borderRadius: 4, overflow: "hidden", position: "relative",
      background: gradients[gradient] || gradients.warm, ...style,
    }}>
      <div style={{
        position: "absolute", inset: 0, opacity: 0.12, mixBlendMode: "overlay",
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: "128px 128px",
      }} />
      {children}
      {label && (
        <div style={{
          position: "absolute", bottom: 12, right: 16,
          fontFamily: "system-ui,sans-serif", fontSize: 10, letterSpacing: 2,
          color: "rgba(255,255,255,0.3)", textTransform: "uppercase",
        }}>
          {label}
        </div>
      )}
    </div>
  );
}

/* ── Decorative coffee beans SVG ── */
function CoffeeBean({ size = 20, rotate = 0, color = "rgba(196,166,112,0.15)", style = {} }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 20 26" style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      <ellipse cx="10" cy="13" rx="8" ry="12" fill={color} />
      <path d="M10 2 Q6 13 10 24" stroke={color === "rgba(196,166,112,0.15)" ? "rgba(196,166,112,0.25)" : "rgba(0,0,0,0.1)"} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/* ── Steam animation for hero ── */
function SteamWisps() {
  return (
    <div style={{ position: "absolute", bottom: "38%", left: "50%", transform: "translateX(-50%)" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: "absolute",
          left: `${(i - 1) * 18}px`,
          width: 2, height: 28 + i * 8, borderRadius: 1,
          background: "rgba(255,255,255,0.08)",
          animation: `steam${i} ${2.5 + i * 0.5}s ease-in-out infinite`,
        }} />
      ))}
      <style>{`
        @keyframes steam0 { 0%,100%{opacity:0;transform:translateY(0) scaleX(1)} 30%{opacity:1} 60%{opacity:0.4;transform:translateY(-30px) scaleX(1.8)} 90%{opacity:0;transform:translateY(-50px) scaleX(0.6)} }
        @keyframes steam1 { 0%,100%{opacity:0;transform:translateY(0) scaleX(1)} 25%{opacity:0.8} 55%{opacity:0.3;transform:translateY(-35px) scaleX(2)} 85%{opacity:0;transform:translateY(-55px) scaleX(0.5)} }
        @keyframes steam2 { 0%,100%{opacity:0;transform:translateY(0) scaleX(1)} 35%{opacity:0.6} 65%{opacity:0.2;transform:translateY(-25px) scaleX(1.5)} 95%{opacity:0;transform:translateY(-45px) scaleX(0.7)} }
      `}</style>
    </div>
  );
}

/* ── Scroll fade-in ── */
function FadeIn({ children, delay = 0, direction = "up", style = {} }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const dirs = { up: "translateY(36px)", left: "translateX(36px)", right: "translateX(-36px)", none: "none" };
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : dirs[direction], transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

/* ── Menu Data ── */
const MENU = [
  { name: "衣索比亞 耶加雪菲", eng: "Ethiopia Yirgacheffe", desc: "花香、柑橘、明亮酸質", price: 160, gradient: "warm" },
  { name: "瓜地馬拉 安提瓜", eng: "Guatemala Antigua", desc: "巧克力、堅果、醇厚回甘", price: 150, gradient: "golden" },
  { name: "肯亞 涅里 AA", eng: "Kenya Nyeri AA", desc: "黑醋栗、番茄、果汁感", price: 170, gradient: "moody" },
  { name: "本日甜點組合", eng: "Daily Pastry Set", desc: "搭配手沖，每日限量供應", price: 220, gradient: "light" },
];

const HOURS = [
  { day: "週一至週五", time: "08:00 — 18:00" },
  { day: "週六、週日", time: "09:00 — 19:00" },
  { day: "公休", time: "每月第一個週二" },
];

/* ════════════════════════════════════════════════════════════
   ── 預約表單元件（新增）──
   ════════════════════════════════════════════════════════════ */
function BookingForm({ accent, sans }) {
  const [form, setForm] = useState({ name: "", phone: "", guests: "2", date: "", time: "", notes: "", agree: false });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: undefined })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "請填寫姓名";
    if (!form.phone.trim()) e.phone = "請填寫電話";
    else if (!/^[0-9\-+\s()]{8,}$/.test(form.phone)) e.phone = "電話格式怪怪的，再確認一下";
    if (!form.date) e.date = "請選擇日期";
    if (!form.time) e.time = "請選擇時間";
    if (!form.agree) e.agree = "請先同意隱私權說明";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          姓名: form.name,
          電話: form.phone,
          人數: form.guests + " 位",
          日期: form.date,
          時間: form.time,
          備註: form.notes || "（無）",
          _subject: `巷弄咖啡訂位 — ${form.name} ${form.date} ${form.time}`,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", guests: "2", date: "", time: "", notes: "", agree: false });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = (hasError) => ({
    width: "100%", padding: "13px 16px", fontSize: 15, fontFamily: sans,
    background: "rgba(255,250,243,0.04)",
    border: `1px solid ${hasError ? "rgba(220,120,110,0.6)" : "rgba(196,166,112,0.25)"}`,
    borderRadius: 4, color: "#FFFAF3", outline: "none",
    transition: "border-color .25s", boxSizing: "border-box",
  });
  const labelStyle = { fontFamily: sans, fontSize: 12, letterSpacing: 1, color: "rgba(232,223,208,0.6)", marginBottom: 8, display: "block" };
  const errStyle = { fontFamily: sans, fontSize: 11, color: "rgba(230,140,130,0.9)", marginTop: 6 };

  if (status === "success") {
    return (
      <div style={{
        maxWidth: 520, margin: "0 auto", textAlign: "center",
        padding: "48px 32px", borderRadius: 8,
        background: "rgba(255,250,243,0.03)", border: "1px solid rgba(196,166,112,0.2)",
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%", margin: "0 auto 24px",
          border: `1.5px solid ${accent}`, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 style={{ fontSize: 22, color: "#FFFAF3", letterSpacing: 2, marginBottom: 12 }}>收到您的訂位了</h3>
        <p style={{ fontFamily: sans, fontSize: 14, color: "rgba(255,250,243,0.55)", lineHeight: 1.9 }}>
          我們會盡快與您確認。<br />若一小時內未收到回覆，歡迎直接來電 02-2345-6789。
        </p>
        <button onClick={() => setStatus("idle")} style={{
          marginTop: 28, padding: "10px 28px", background: "transparent",
          border: "1px solid rgba(196,166,112,0.4)", borderRadius: 4,
          color: accent, fontFamily: sans, fontSize: 13, letterSpacing: 2, cursor: "pointer",
        }}>再訂一筆</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "left" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }} className="form-row">
        <div>
          <label style={labelStyle}>姓名 *</label>
          <input style={inputStyle(errors.name)} value={form.name} onChange={e => set("name", e.target.value)} placeholder="您的稱呼" />
          {errors.name && <p style={errStyle}>{errors.name}</p>}
        </div>
        <div>
          <label style={labelStyle}>電話 *</label>
          <input style={inputStyle(errors.phone)} value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="0912-345-678" />
          {errors.phone && <p style={errStyle}>{errors.phone}</p>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, marginBottom: 18 }} className="form-row3">
        <div>
          <label style={labelStyle}>人數 *</label>
          <select style={{ ...inputStyle(false), appearance: "none", cursor: "pointer" }} value={form.guests} onChange={e => set("guests", e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n} style={{ background: "#1B2B1F" }}>{n} 位</option>)}
            <option value="9+" style={{ background: "#1B2B1F" }}>9 位以上</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>日期 *</label>
          <input type="date" style={inputStyle(errors.date)} value={form.date} onChange={e => set("date", e.target.value)} />
          {errors.date && <p style={errStyle}>{errors.date}</p>}
        </div>
        <div>
          <label style={labelStyle}>時間 *</label>
          <input type="time" style={inputStyle(errors.time)} value={form.time} onChange={e => set("time", e.target.value)} />
          {errors.time && <p style={errStyle}>{errors.time}</p>}
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>備註（過敏、特殊需求，選填）</label>
        <textarea style={{ ...inputStyle(false), minHeight: 80, resize: "vertical", fontFamily: sans }}
          value={form.notes} onChange={e => set("notes", e.target.value)}
          placeholder="例如：對堅果過敏、需要兒童座椅、想坐窗邊⋯⋯" />
      </div>

      {/* 隱私權同意 */}
      <div style={{ marginBottom: 24 }}>
        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", fontFamily: sans }}>
          <input type="checkbox" checked={form.agree} onChange={e => set("agree", e.target.checked)}
            style={{ marginTop: 3, accentColor: accent, width: 16, height: 16, cursor: "pointer", flexShrink: 0 }} />
          <span style={{ fontSize: 12.5, color: "rgba(232,223,208,0.55)", lineHeight: 1.7 }}>
            我同意巷弄咖啡將我提供的姓名與聯絡方式，僅用於本次訂位確認，不會用於其他用途或提供給第三方。
            詳見 <a href="#privacy" style={{ color: accent, textDecoration: "underline" }}>隱私權說明</a>。
          </span>
        </label>
        {errors.agree && <p style={{ ...errStyle, marginLeft: 26 }}>{errors.agree}</p>}
      </div>

      {status === "error" && (
        <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(230,140,130,0.95)", marginBottom: 16, textAlign: "center" }}>
          送出時出了點問題，請稍後再試，或直接來電 02-2345-6789。
        </p>
      )}

      <button onClick={submit} disabled={status === "sending"}
        style={{
          width: "100%", padding: "16px", background: status === "sending" ? "rgba(6,199,85,0.5)" : "#06C755",
          border: "none", borderRadius: 4, color: "#fff", fontFamily: sans,
          fontSize: 15, fontWeight: 600, letterSpacing: 3,
          cursor: status === "sending" ? "default" : "pointer", transition: "all .3s",
          boxShadow: "0 4px 24px rgba(6,199,85,0.25)",
        }}>
        {status === "sending" ? "送出中⋯⋯" : "送出訂位"}
      </button>
    </div>
  );
}

/* ── MAIN ── */
export default function AlleyCoffee() {
  const [scrollY, setScrollY] = useState(0);
  const [menuHover, setMenuHover] = useState(-1);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    setTimeout(() => setReady(true), 100);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navSolid = scrollY > 60;
  const sans = "system-ui, -apple-system, sans-serif";
  const accent = "#C4A670";
  const cream = "#E8DFD0";

  return (
    <div style={{ fontFamily: `"Noto Serif TC", Georgia, serif`, color: "#2A2420", background: "#FAFAF7", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        ::selection{background:#C4A670;color:#fff}
        input::placeholder,textarea::placeholder{color:rgba(232,223,208,0.3)}
        input[type=date]::-webkit-calendar-picker-indicator,input[type=time]::-webkit-calendar-picker-indicator{filter:invert(0.7) sepia(1) saturate(0.5) hue-rotate(5deg);cursor:pointer}
        @media(max-width:768px){
          .desk-nav{display:none!important}
          .mob-btn{display:flex!important}
          .two-col{grid-template-columns:1fr!important}
          .menu-grid{grid-template-columns:1fr!important}
          .form-row{grid-template-columns:1fr!important}
          .form-row3{grid-template-columns:1fr!important}
        }
      `}</style>

      {/* ═══ NAV ═══ */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:100,height:64,
        padding:"0 clamp(16px,4vw,48px)",display:"flex",justifyContent:"space-between",alignItems:"center",
        background:navSolid?"rgba(27,35,28,0.95)":"transparent",
        backdropFilter:navSolid?"blur(12px)":"none",transition:"all 0.4s",
      }}>
        <span style={{fontSize:17,fontWeight:700,color:cream,letterSpacing:4}}>巷弄咖啡</span>
        <div className="desk-nav" style={{display:"flex",gap:32,fontFamily:sans,fontSize:12,letterSpacing:2,textTransform:"uppercase"}}>
          {[["關於","about"],["咖啡","menu"],["資訊","info"],["訂位","reserve"]].map(([t,id])=>(
            <a key={id} href={`#${id}`} style={{color:cream,textDecoration:"none",opacity:.75,transition:"opacity .2s"}}
              onMouseEnter={e=>e.target.style.opacity=1} onMouseLeave={e=>e.target.style.opacity=.75}>{t}</a>
          ))}
        </div>
        <button className="mob-btn" onClick={()=>setMobileMenu(true)}
          style={{display:"none",flexDirection:"column",gap:5,background:"none",border:"none",cursor:"pointer",padding:4}}>
          {[0,1,2].map(i=><span key={i} style={{width:22,height:1.5,background:cream,borderRadius:1}}/>)}
        </button>
      </nav>

      {mobileMenu&&(
        <div style={{position:"fixed",inset:0,background:"rgba(27,35,28,0.97)",zIndex:200,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:36}}>
          <button onClick={()=>setMobileMenu(false)} style={{position:"absolute",top:20,right:24,color:cream,fontSize:28,background:"none",border:"none",cursor:"pointer"}}>✕</button>
          {[["關於","about"],["咖啡","menu"],["資訊","info"],["訂位","reserve"]].map(([t,id])=>(
            <a key={id} href={`#${id}`} onClick={()=>setMobileMenu(false)}
              style={{color:cream,textDecoration:"none",fontFamily:sans,fontSize:20,letterSpacing:5}}>{t}</a>
          ))}
        </div>
      )}

      {/* ═══ HERO ═══ */}
      <section style={{
        position:"relative",minHeight:"100vh",display:"flex",flexDirection:"column",
        justifyContent:"center",alignItems:"center",textAlign:"center",overflow:"hidden",
        background:"linear-gradient(160deg, #0f1a12 0%, #1a2e1f 30%, #243822 50%, #1a2e1f 70%, #0f1a12 100%)",
      }}>
        <div style={{position:"absolute",top:"20%",left:"15%",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(196,166,112,0.06) 0%,transparent 70%)"}}/>
        <div style={{position:"absolute",bottom:"25%",right:"10%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,115,85,0.04) 0%,transparent 70%)"}}/>
        <div style={{
          position:"absolute",inset:0,opacity:0.06,
          backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize:"128px 128px",
        }}/>
        <CoffeeBean size={24} rotate={-20} style={{position:"absolute",top:"18%",left:"12%",opacity:0.5}} />
        <CoffeeBean size={16} rotate={45} style={{position:"absolute",top:"30%",right:"18%",opacity:0.35}} />
        <CoffeeBean size={20} rotate={-60} style={{position:"absolute",bottom:"22%",left:"22%",opacity:0.3}} />
        <CoffeeBean size={14} rotate={15} style={{position:"absolute",bottom:"35%",right:"25%",opacity:0.4}} />
        <SteamWisps />

        <div style={{position:"relative",marginBottom:48,opacity:ready?1:0,transform:ready?"none":"translateY(20px)",transition:"all 1s ease 0.2s"}}>
          <svg width="52" height="44" viewBox="0 0 52 44" fill="none">
            <rect x="4" y="8" width="36" height="28" rx="6" ry="14" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.5"/>
            <path d="M40 16 Q50 18 50 26 Q50 34 40 36" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.3"/>
            <ellipse cx="22" cy="8" rx="16" ry="3" stroke={accent} strokeWidth="1" fill="none" opacity="0.25"/>
          </svg>
        </div>

        <div style={{position:"relative",zIndex:1,padding:"0 24px"}}>
          <p style={{fontFamily:sans,fontSize:11,letterSpacing:8,textTransform:"uppercase",color:accent,marginBottom:28,
            opacity:ready?1:0,transform:ready?"none":"translateY(20px)",transition:"all .8s ease .4s"}}>
            Specialty Coffee Since 2019
          </p>
          <h1 style={{fontSize:"clamp(48px,10vw,88px)",fontWeight:700,color:"#FFFAF3",lineHeight:1.15,letterSpacing:12,marginBottom:16,
            opacity:ready?1:0,transform:ready?"none":"translateY(30px)",transition:"all .9s ease .6s"}}>
            巷弄咖啡
          </h1>
          <p style={{fontFamily:sans,fontSize:"clamp(13px,2vw,17px)",color:"rgba(255,250,243,0.4)",letterSpacing:10,fontWeight:300,marginBottom:44,
            opacity:ready?1:0,transition:"all .8s ease .8s"}}>
            ALLEY COFFEE
          </p>
          <p style={{fontFamily:sans,fontSize:15,color:"rgba(255,250,243,0.6)",lineHeight:2,maxWidth:400,margin:"0 auto 52px",
            opacity:ready?1:0,transition:"all .8s ease 1s"}}>
            藏身台北巷弄間的精品咖啡館<br/>每一杯，都是對產地風土的誠實翻譯
          </p>
          <a href="#reserve" style={{
            display:"inline-block",padding:"15px 44px",border:`1px solid rgba(196,166,112,0.6)`,color:accent,
            fontFamily:sans,fontSize:12,letterSpacing:4,textTransform:"uppercase",textDecoration:"none",
            transition:"all .3s",opacity:ready?1:0,
          }}
            onMouseEnter={e=>{e.target.style.background=accent;e.target.style.color="#1B2B1F"}}
            onMouseLeave={e=>{e.target.style.background="transparent";e.target.style.color=accent}}
          >立即訂位</a>
        </div>

        <div style={{position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,
          opacity:ready?.45:0,transition:"opacity 1s ease 1.5s"}}>
          <span style={{fontFamily:sans,fontSize:10,color:cream,letterSpacing:3}}>SCROLL</span>
          <div style={{width:1,height:32,background:`linear-gradient(to bottom, ${cream}, transparent)`}}/>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" style={{padding:"clamp(64px,10vw,120px) clamp(20px,5vw,48px)",maxWidth:1100,margin:"0 auto"}}>
        <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(32px,5vw,64px)",alignItems:"center"}}>
          <div>
            <FadeIn>
              <p style={{fontFamily:sans,fontSize:11,letterSpacing:5,textTransform:"uppercase",color:accent,marginBottom:16}}>Our Story</p>
              <h2 style={{fontSize:"clamp(28px,4vw,40px)",fontWeight:700,lineHeight:1.35,marginBottom:12,letterSpacing:2}}>
                在巷弄裡，<br/>找到一杯安靜
              </h2>
              <div style={{width:48,height:1,background:accent,marginBottom:28}}/>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p style={{fontFamily:sans,fontSize:15,lineHeight:2.1,color:"#5C5347"}}>
                2019 年，我們在大安區一條安靜的巷子裡，開了這間只有十二個座位的小店。
                沒有花俏的裝潢，只有一台陪伴了五年的 La Marzocco、每週更新的單品豆單，和一個相信好咖啡不需要解釋的信念。
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p style={{fontFamily:sans,fontSize:15,lineHeight:2.1,color:"#5C5347",marginTop:20}}>
                我們直接與產地小農合作，從衣索比亞的水洗站到瓜地馬拉的莊園。每支豆子都經過反覆杯測，只為呈現最真實的風味。
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} direction="left">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <PhotoPlaceholder gradient="warm" height={200} label="店內空間">
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <div style={{textAlign:"center"}}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2">
                      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20"/><circle cx="12" cy="15" r="2.5"/>
                    </svg>
                    <p style={{fontFamily:sans,fontSize:9,color:"rgba(255,255,255,0.25)",marginTop:6,letterSpacing:1}}>客戶實拍照</p>
                  </div>
                </div>
              </PhotoPlaceholder>
              <PhotoPlaceholder gradient="golden" height={200} label="咖啡師" style={{marginTop:28}}>
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <div style={{textAlign:"center"}}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2">
                      <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                    </svg>
                    <p style={{fontFamily:sans,fontSize:9,color:"rgba(255,255,255,0.25)",marginTop:6,letterSpacing:1}}>客戶實拍照</p>
                  </div>
                </div>
              </PhotoPlaceholder>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ DIVIDER BANNER ═══ */}
      <FadeIn>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 clamp(20px,5vw,48px)"}}>
          <PhotoPlaceholder gradient="moody" height={280} label="咖啡豆特寫">
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <div style={{textAlign:"center",maxWidth:500}}>
                <p style={{fontSize:"clamp(20px,3vw,28px)",color:"rgba(255,250,243,0.85)",letterSpacing:4,lineHeight:1.6}}>
                  「每一顆豆子都有自己的故事，<br/>我們只是忠實地說給你聽。」
                </p>
                <div style={{width:32,height:1,background:"rgba(196,166,112,0.4)",margin:"20px auto 0"}}/>
              </div>
            </div>
          </PhotoPlaceholder>
        </div>
      </FadeIn>

      {/* ═══ MENU ═══ */}
      <section id="menu" style={{padding:"clamp(64px,10vw,120px) clamp(20px,5vw,48px)",maxWidth:1100,margin:"0 auto"}}>
        <FadeIn>
          <p style={{fontFamily:sans,fontSize:11,letterSpacing:5,textTransform:"uppercase",color:accent,marginBottom:16}}>Coffee Menu</p>
          <h2 style={{fontSize:"clamp(28px,4vw,40px)",fontWeight:700,letterSpacing:2,marginBottom:12}}>本週單品</h2>
          <div style={{width:48,height:1,background:accent,marginBottom:48}}/>
        </FadeIn>
        <div className="menu-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
          {MENU.map((item,i)=>(
            <FadeIn key={i} delay={i*0.1}>
              <div
                style={{
                  position:"relative",overflow:"hidden",borderRadius:4,cursor:"default",height:220,
                  transition:"transform .4s ease, box-shadow .4s ease",
                  transform:menuHover===i?"translateY(-4px)":"none",
                  boxShadow:menuHover===i?"0 16px 48px rgba(0,0,0,0.15)":"0 2px 12px rgba(0,0,0,0.06)",
                }}
                onMouseEnter={()=>setMenuHover(i)} onMouseLeave={()=>setMenuHover(-1)}
              >
                <PhotoPlaceholder gradient={item.gradient} height={220} style={{borderRadius:4}}>
                  <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-65%)",opacity:menuHover===i?0.15:0.08,transition:"opacity .4s"}}>
                    <CoffeeBean size={48} rotate={i*30-20} color="rgba(255,255,255,0.5)"/>
                  </div>
                </PhotoPlaceholder>
                <div style={{
                  position:"absolute",inset:0,
                  background:menuHover===i
                    ?"linear-gradient(to top, rgba(20,28,22,0.95) 0%, rgba(20,28,22,0.5) 50%, rgba(20,28,22,0.2) 100%)"
                    :"linear-gradient(to top, rgba(20,28,22,0.88) 0%, rgba(20,28,22,0.25) 55%, transparent 100%)",
                  transition:"background .4s",
                }}/>
                <div style={{position:"absolute",bottom:0,left:0,right:0,padding:24}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                    <div>
                      <p style={{fontSize:17,fontWeight:600,color:"#FFFAF3",marginBottom:4}}>{item.name}</p>
                      <p style={{fontFamily:sans,fontSize:10,letterSpacing:2,color:"rgba(255,250,243,0.4)",marginBottom:8}}>{item.eng}</p>
                      <p style={{fontFamily:sans,fontSize:13,color:"rgba(255,250,243,0.6)"}}>{item.desc}</p>
                    </div>
                    <p style={{fontFamily:sans,fontSize:15,fontWeight:600,color:accent,whiteSpace:"nowrap",marginLeft:16}}>NT$ {item.price}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ INFO ═══ */}
      <section id="info" style={{background:"linear-gradient(160deg, #1B2B1F 0%, #2A3A2E 100%)",padding:"clamp(64px,10vw,120px) clamp(20px,5vw,48px)",position:"relative",overflow:"hidden"}}>
        <CoffeeBean size={60} rotate={25} color="rgba(196,166,112,0.04)" style={{position:"absolute",top:"10%",right:"5%"}} />
        <CoffeeBean size={40} rotate={-35} color="rgba(196,166,112,0.03)" style={{position:"absolute",bottom:"15%",left:"8%"}} />

        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <FadeIn>
            <p style={{fontFamily:sans,fontSize:11,letterSpacing:5,textTransform:"uppercase",color:accent,marginBottom:16}}>Visit Us</p>
            <h2 style={{fontSize:"clamp(28px,4vw,40px)",fontWeight:700,letterSpacing:2,color:cream,marginBottom:12}}>來找我們</h2>
            <div style={{width:48,height:1,background:accent,marginBottom:48}}/>
          </FadeIn>
          <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:64}}>
            <FadeIn delay={0.1}>
              <div style={{fontFamily:sans}}>
                <p style={{fontSize:11,letterSpacing:3,textTransform:"uppercase",color:"rgba(232,223,208,0.45)",marginBottom:20}}>營業時間</p>
                {HOURS.map((h,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"14px 0",borderBottom:"1px solid rgba(232,223,208,0.08)",fontSize:14,color:"rgba(232,223,208,0.7)"}}>
                    <span>{h.day}</span><span style={{color:"rgba(232,223,208,0.9)"}}>{h.time}</span>
                  </div>
                ))}
                <div style={{marginTop:36}}>
                  <p style={{fontSize:11,letterSpacing:3,textTransform:"uppercase",color:"rgba(232,223,208,0.45)",marginBottom:16}}>聯絡方式</p>
                  <p style={{fontSize:14,color:"rgba(232,223,208,0.7)",lineHeight:2.4}}>
                    電話：02-2345-6789<br/>
                    Instagram：@alley.coffee.tw<br/>
                    LINE：@alleycoffee
                  </p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2} direction="left">
              <div style={{fontFamily:sans}}>
                <p style={{fontSize:11,letterSpacing:3,textTransform:"uppercase",color:"rgba(232,223,208,0.45)",marginBottom:20}}>地址</p>
                <p style={{fontSize:15,color:"rgba(232,223,208,0.85)",lineHeight:2}}>台北市大安區永康街 42 巷 7 號</p>
                <p style={{fontSize:13,color:"rgba(232,223,208,0.45)",marginBottom:20}}>捷運東門站 5 號出口，步行 3 分鐘</p>
                <PhotoPlaceholder gradient="moody" height={200} label="嵌入 Google Maps">
                  <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <div style={{padding:"12px 28px",border:"1px solid rgba(232,223,208,0.3)",borderRadius:4,
                      color:cream,fontSize:13,letterSpacing:2,fontFamily:sans,cursor:"pointer",transition:"all .3s",
                      display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:18}}>📍</span> 在 Google Maps 上查看
                    </div>
                  </div>
                </PhotoPlaceholder>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ RESERVE / 預約表單（升級重點）═══ */}
      <section id="reserve" style={{position:"relative",overflow:"hidden"}}>
        <div style={{
          position:"absolute",inset:0,
          background:"linear-gradient(135deg, #1a2e1f 0%, #2d4a35 30%, #1f3528 70%, #162418 100%)",
        }}/>
        <div style={{position:"absolute",inset:0,opacity:0.04,
          backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize:"128px 128px",
        }}/>
        <div style={{position:"absolute",top:"-20%",right:"-10%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(196,166,112,0.06) 0%,transparent 60%)"}}/>

        <div style={{position:"relative",zIndex:1,padding:"clamp(80px,12vw,120px) clamp(20px,5vw,48px)",textAlign:"center"}}>
          <FadeIn>
            <CoffeeBean size={28} rotate={15} color="rgba(196,166,112,0.3)" style={{margin:"0 auto 24px",display:"block"}}/>
            <h2 style={{fontSize:"clamp(26px,5vw,38px)",color:"#FFFAF3",letterSpacing:3,marginBottom:16}}>
              預約一個安靜的下午
            </h2>
            <p style={{fontFamily:sans,fontSize:14,color:"rgba(255,250,243,0.45)",marginBottom:48,lineHeight:1.9}}>
              座位有限，建議提前預約<br/>填寫以下資訊，我們會盡快與您確認
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <BookingForm accent={accent} sans={sans} />
          </FadeIn>
        </div>
      </section>

      {/* ═══ PRIVACY / 隱私權說明（新增）═══ */}
      <section id="privacy" style={{background:"#14201A",padding:"clamp(56px,8vw,80px) clamp(20px,5vw,48px)"}}>
        <div style={{maxWidth:760,margin:"0 auto",fontFamily:sans}}>
          <FadeIn>
            <p style={{fontSize:11,letterSpacing:5,textTransform:"uppercase",color:accent,marginBottom:16}}>Privacy</p>
            <h2 style={{fontFamily:`"Noto Serif TC",serif`,fontSize:"clamp(22px,3vw,30px)",fontWeight:700,letterSpacing:2,color:cream,marginBottom:12}}>隱私權說明</h2>
            <div style={{width:48,height:1,background:accent,marginBottom:36}}/>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{color:"rgba(232,223,208,0.6)",fontSize:14,lineHeight:2.1}}>
              <p style={{marginBottom:20}}>
                巷弄咖啡（以下簡稱「本店」）非常重視您的個人資料保護。當您透過本網站的訂位表單提供個人資料時，
                我們將依照中華民國《個人資料保護法》之規定，妥善處理與保護您的資料。
              </p>
              <p style={{color:cream,fontSize:15,marginBottom:8,marginTop:28}}>一、蒐集的資料項目</p>
              <p style={{marginBottom:20}}>
                我們僅蒐集完成訂位所必要的資料，包含：您的姓名、聯絡電話、預約人數、預約日期時間，以及您選填的備註內容。
              </p>
              <p style={{color:cream,fontSize:15,marginBottom:8}}>二、資料的使用目的</p>
              <p style={{marginBottom:20}}>
                您提供的資料僅用於本次訂位的確認與聯繫，不會用於行銷、廣告或任何其他用途。
              </p>
              <p style={{color:cream,fontSize:15,marginBottom:8}}>三、資料的保護與分享</p>
              <p style={{marginBottom:20}}>
                您的資料透過加密連線傳輸，並僅由本店人員存取。我們不會將您的個人資料提供、出售或揭露給任何第三方，
                除非依法律規定或經您同意。
              </p>
              <p style={{color:cream,fontSize:15,marginBottom:8}}>四、您的權利</p>
              <p style={{marginBottom:20}}>
                您可隨時向本店查詢、閱覽、補充、更正或要求刪除您的個人資料。如有相關需求，請來電 02-2345-6789 或
                透過 LINE @alleycoffee 與我們聯繫。
              </p>
              <p style={{fontSize:12,color:"rgba(232,223,208,0.35)",marginTop:32}}>
                本說明最後更新日期：2025 年 6 月。本店保留隨時修訂本說明之權利，修訂後將公告於本頁面。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{background:"#0f1a12",padding:"40px 24px",textAlign:"center",fontFamily:sans,color:"rgba(232,223,208,0.2)",fontSize:12,letterSpacing:1}}>
        <p style={{marginBottom:8,letterSpacing:4,fontSize:14,color:"rgba(232,223,208,0.35)"}}>巷弄咖啡</p>
        <p>台北市大安區永康街 42 巷 7 號 ｜ 02-2345-6789</p>
        <p style={{marginTop:6}}>
          <a href="#privacy" style={{color:"rgba(232,223,208,0.3)",textDecoration:"underline"}}>隱私權說明</a>
        </p>
        <p style={{marginTop:6}}>© 2025 Alley Coffee. All rights reserved.</p>
      </footer>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   📋 上線三步驟（做完就能收到真實預約）

   1. 到 https://formspree.io 用你的 email 註冊（免費）
      → 建立一個新表單（New Form）
      → Formspree 會寄一封確認信到你信箱，點一下確認

   2. 複製你拿到的表單網址，長得像：
      https://formspree.io/f/abcdwxyz
      → 把本檔案最上面那行 FORMSPREE_ENDPOINT 的佔位符換成它

   3. 測試：自己填一筆假訂位送出，去信箱看有沒有收到。
      收到了就代表成功，可以正式上線。

   備註：
   - 免費方案每月 50 筆提交，小店通常夠用，不夠再升級
   - 之後若想讓資料自動進 Google Sheets，Formspree 後台有外掛可接
   - 想換通知信箱：在 Formspree 後台該表單的設定裡改
   ════════════════════════════════════════════════════════════ */
