import { useEffect, useState } from "react";
import { Routes, Route, Link, NavLink } from "react-router-dom";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Bell, Camera, Check,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Cloud, Cpu, Database,
  Gauge, Layers3, LocateFixed, MapPin, Menu, Moon, Radar, Route as RouteIcon, ScanSearch,
  ShieldCheck, Smartphone, Sun, TrendingUp, Wrench, X, Zap, CalendarDays,
  Building2, Users, HardDrive, Wifi, RefreshCw, CircleDot, BarChart3
} from "lucide-react";

type IconType = typeof Activity;

const capabilities: { number: string; title: string; body: string; icon: IconType; visual: string }[] = [
  { number: "01", title: "Multi-Source Verification", body: "Connect reports from multiple sources, compare GPS, timestamps and image similarity, and identify duplicate or unreliable incidents.", icon: Layers3, visual: "sources" },
  { number: "02", title: "3D Dimension Estimation", body: "Estimate pothole length, width, depth and damaged surface area to support more informed road damage assessment.", icon: ScanSearch, visual: "measure" },
  { number: "03", title: "Dynamic Road Risk Scoring", body: "Analyse damage severity and road context to help authorities prioritise incidents that need attention.", icon: Gauge, visual: "risk" },
  { number: "04", title: "Pothole Recurrence Prediction", body: "Use historical road-condition records to identify recurring locations and support preventive maintenance planning.", icon: CalendarDays, visual: "map" },
  { number: "05", title: "AI Repair Verification", body: "Compare before-repair and after-repair evidence to support repair completion verification.", icon: ShieldCheck, visual: "compare" },
  { number: "06", title: "Offline Edge-AI Detection", body: "Run supported detection locally, store records securely and synchronise when connectivity returns.", icon: Cpu, visual: "offline" }
];

const steps = [
  ["01", "Capture", "Collect road images, videos and location information.", Camera],
  ["02", "Detect", "AI analyses images and identifies possible potholes.", ScanSearch],
  ["03", "Measure", "Estimate pothole dimensions and damaged area.", RulerIcon],
  ["04", "Verify", "Cross-check reports and identify duplicates.", ShieldCheck],
  ["05", "Assess", "Calculate road risk and severity.", Gauge],
  ["06", "Assign", "Connect incidents with responsible teams.", Users],
  ["07", "Repair", "Field teams inspect and repair road damage.", Wrench],
  ["08", "Verify Repair", "Review after-repair evidence and status.", CheckCircle2],
  ["09", "Notify", "Send configured mobile/SMS status updates.", Bell]
] as const;

function RulerIcon(props: React.ComponentProps<typeof Activity>) {
  return <Activity {...props} />;
}

const navItems = [
  ["Home", "#home"], ["About", "#about"], ["Features", "#features"],
  ["How It Works", "#workflow"], ["Contact", "#contact"]
];

function Logo() {
  return <a href="#home" className="brand" aria-label="RoadWatch AI home">
    <span className="brand-mark"><RouteIcon size={17} strokeWidth={2.5} /></span>
    <span>ROADWATCH <b>AI</b></span>
  </a>;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function RoadVisual() {
  return <div className="hero-visual">
    <div className="visual-glow" />
    <div className="road-scene">
      <div className="scene-top"><span><span className="live-dot" /> LIVE ROAD ANALYSIS</span><span className="scene-chip">AI VISION ACTIVE</span></div>
      <div className="road-grid">
        <div className="road-line line-one" /><div className="road-line line-two" />
        <div className="road-horizon" />
        <div className="pothole">
          <span className="pothole-ring ring-a" /><span className="pothole-ring ring-b" />
          <span className="pothole-core" />
          <span className="detect-label">POTHOLE DETECTED <b>96.4%</b></span>
        </div>
        <div className="gps-pin"><MapPin size={14} /> GPS LOCKED</div>
        <div className="road-car"><div className="car-window" /><div className="car-light" /></div>
        <div className="scan-beam" />
      </div>
      <div className="scene-bottom">
        <div><small>ROAD CONDITION</small><strong>Hazard identified</strong></div>
        <div><small>SEVERITY</small><strong className="severity">High priority</strong></div>
        <div><small>LOCATION</small><strong>GPS verified</strong></div>
      </div>
    </div>
    <div className="float-card float-detection"><span className="float-icon"><ScanSearch size={17}/></span><div><small>Detection status</small><b>Potential pothole</b></div><span className="mini-check"><Check size={12}/></span></div>
    <div className="float-card float-measure"><span className="measure-icon"><Gauge size={18}/></span><div><small>Estimated size</small><b>45 × 32 cm</b></div></div>
    <div className="visual-caption"><span className="live-dot" /> Illustrative AI monitoring preview</div>
  </div>;
}

function MiniMap() {
  return <div className="mini-map">
    <div className="map-road map-road-a"/><div className="map-road map-road-b"/><div className="map-road map-road-c"/>
    <div className="map-block block-a"/><div className="map-block block-b"/><div className="map-block block-c"/>
    <span className="map-marker marker-a"><MapPin size={15}/></span><span className="map-marker marker-b"><MapPin size={15}/></span>
    <span className="map-marker marker-c"><MapPin size={15}/></span>
    <div className="map-tag">Road incident · High</div>
  </div>;
}

function DashboardMockup() {
  return <div className="dashboard-shell">
    <aside className="dash-sidebar">
      <div className="dash-logo"><span className="brand-mark"><RouteIcon size={13}/></span><b>ROADWATCH</b></div>
      <span className="dash-menu-active"><Activity size={14}/> Overview</span>
      <span><MapPin size={14}/> Road map</span><span><ScanSearch size={14}/> Detection</span>
      <span><ShieldCheck size={14}/> Verification</span><span><Wrench size={14}/> Repairs</span>
      <span><BarChart3 size={14}/> Analytics</span>
      <div className="dash-side-bottom">ROAD INTELLIGENCE<br/><b>Monitoring active</b></div>
    </aside>
    <div className="dash-main">
      <div className="dash-top"><div><small>OVERVIEW / DASHBOARD</small><b>Road intelligence overview</b></div><span className="dash-user">RW <i>Admin</i></span></div>
      <div className="metric-row">
        {[["Detected","1,248","+12.8%"],["Verified","986","78.9%"],["High risk","42","Needs review"],["Repairs","318","In progress"]].map((m,i)=><div className="metric" key={m[0]}><small>{m[0]}</small><b>{m[1]}</b><em className={i===2?"warn":""}>{m[2]}</em></div>)}
      </div>
      <div className="dash-content-grid">
        <div className="dash-panel map-panel"><div className="panel-heading"><b>Road incident map</b><small>Illustrative view</small></div><MiniMap/></div>
        <div className="dash-panel chart-panel"><div className="panel-heading"><b>Road risk trend</b><small>Last 7 days</small></div><div className="chart"><div className="chart-y"><i>100</i><i>75</i><i>50</i><i>25</i></div><svg viewBox="0 0 300 130" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1ca6b7" stopOpacity=".24"/><stop offset="1" stopColor="#1ca6b7" stopOpacity="0"/></linearGradient></defs><path d="M0 95 C30 85 32 70 60 76 S100 50 125 64 S160 25 185 43 S225 54 245 28 S275 32 300 12 L300 130 L0 130Z" fill="url(#area)"/><path d="M0 95 C30 85 32 70 60 76 S100 50 125 64 S160 25 185 43 S225 54 245 28 S275 32 300 12" fill="none" stroke="#0b91a6" strokeWidth="3" strokeLinecap="round"/></svg></div><div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
        <div className="dash-panel table-panel"><div className="panel-heading"><b>Recent incidents</b><small>View all <ArrowUpRight size={11}/></small></div>{[["RW-0124","North Avenue","High"],["RW-0123","Central Road","Medium"],["RW-0122","Lake View Street","Low"]].map((r,i)=><div className="incident-row" key={r[0]}><span className="incident-dot" data-level={r[2].toLowerCase()}/><b>{r[0]}</b><span>{r[1]}</span><em data-level={r[2].toLowerCase()}>{r[2]}</em></div>)}</div>
        <div className="dash-panel risk-panel"><div className="panel-heading"><b>Severity distribution</b></div><div className="donut-wrap"><div className="donut"><b>248</b><small>Reports</small></div><div className="donut-legend"><span><i className="dot-high"/> High <b>32%</b></span><span><i className="dot-med"/> Medium <b>44%</b></span><span><i className="dot-low"/> Low <b>24%</b></span></div></div></div>
      </div>
      <div className="dash-foot"><span><span className="live-dot"/> SYSTEM STATUS: OPERATIONAL</span><span>DEMO DATA · NOT LIVE</span></div>
    </div>
  </div>;
}

function PhoneMockup() {
  return <div className="phone-wrap">
    <div className="phone"><div className="phone-notch"/><div className="phone-status"><span>9:41</span><span>●●● ▰</span></div>
      <div className="phone-app"><div className="phone-app-top"><span className="phone-brand-icon"><RouteIcon size={12}/></span><b>ROADWATCH AI</b><Bell size={14}/></div>
        <small className="phone-overline">NEW ROAD INCIDENT</small><div className="phone-alert-icon"><AlertIcon/></div>
        <h4>Road hazard detected</h4><p>A high-priority pothole has been reported near your route.</p>
        <div className="phone-detail"><small>LOCATION</small><b>Example Road, Sector 04</b></div>
        <div className="phone-detail"><small>ESTIMATED SIZE</small><b>45 × 32 cm</b></div>
        <div className="phone-status-pill"><span/> Assigned for inspection</div>
        <div className="phone-button">View incident details</div>
      </div>
    </div>
    <div className="phone-float"><span><CheckCircle2 size={16}/></span><div><b>Update delivered</b><small>Illustrative notification</small></div></div>
  </div>;
}
function AlertIcon(){return <span className="alert-triangle">!</span>}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const faq = [
    ["What is ROADWATCH AI?", "ROADWATCH AI is an AI-powered road monitoring project designed to detect possible potholes, analyse road damage and support maintenance workflows."],
    ["Can it estimate pothole dimensions?", "The system is designed to estimate pothole length, width, depth and damaged area using appropriate image-processing and measurement techniques."],
    ["How does multi-source verification work?", "Reports can be compared using location proximity, timestamps and image similarity to identify possible duplicates and support verification."],
    ["Does ROADWATCH AI work without internet?", "The planned offline Edge-AI workflow supports local detection and secure record storage, followed by synchronisation when connectivity returns."],
    ["How are mobile alerts sent?", "Mobile or SMS alerts can be sent through a configured messaging provider when an incident status changes."]
  ];

  return <div className="site">
    <header className="navbar">
      <div className="nav-inner">
        <Logo/>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href])=><a key={label} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" aria-label="Toggle colour theme" onClick={()=>setDark(!dark)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
          <a className="nav-cta" href="#features">Explore Platform <ArrowUpRight size={14}/></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-inner container">
          <div className="hero-copy">
            <SectionLabel>AI-POWERED SMART ROAD MONITORING</SectionLabel>
            <h1>Smarter Roads.<br/>Safer <span>Journeys.</span></h1>
            <p>Every pothole tells a story. ROADWATCH AI helps detect, measure and monitor road damage through intelligent computer vision and connected road intelligence.</p>
            <div className="hero-actions"><a className="btn-primary" href="#features">Explore Features <ArrowRight size={16}/></a><a className="btn-text" href="#workflow">How It Works <ArrowUpRight size={15}/></a></div>
            <div className="hero-note"><span><ShieldCheck size={15}/></span><div><b>Intelligent road monitoring</b><small>From detection to verified repair</small></div></div>
          </div>
          <RoadVisual/>
        </div>
        <div className="hero-proof container">
          <div><span className="proof-icon"><ScanSearch size={16}/></span><b>AI-powered detection</b><small>Computer vision</small></div>
          <div><span className="proof-icon"><RulerIcon size={16}/></span><b>Damage measurement</b><small>Estimated dimensions</small></div>
          <div><span className="proof-icon"><TrendingUp size={16}/></span><b>Risk intelligence</b><small>Prioritised insights</small></div>
          <div><span className="proof-icon"><ShieldCheck size={16}/></span><b>Verified maintenance</b><small>Evidence-led workflow</small></div>
        </div>
      </section>

      <section className="section intro-section" id="about">
        <div className="container">
          <SectionLabel>THE ROAD AHEAD</SectionLabel>
          <div className="section-heading"><div><h2>Roads Deserve Better<br/>Intelligence.</h2><p>Turning road-condition observations into actionable information for safer, smarter maintenance.</p></div><a className="subtle-link" href="#workflow">Discover our approach <ArrowUpRight size={15}/></a></div>
          <div className="intro-grid">
            {[
              [Camera,"01","Detect Early","Identify possible road hazards from images and video."],
              [Layers3,"02","Build Confidence","Compare reports and support reliable incident verification."],
              [Gauge,"03","Understand Risk","Estimate damage and help prioritise maintenance."],
              [Wrench,"04","Close the Loop","Connect repair work with evidence and status updates."]
            ].map(([Icon,n,title,body])=>{const I=Icon as IconType;return <article className="intro-card" key={n as string}><div className="card-top"><span className="card-icon"><I size={19}/></span><span>{n as string}</span></div><h3>{title as string}</h3><p>{body as string}</p><div className="card-arrow"><ArrowUpRight size={15}/></div></article>})}
          </div>
        </div>
      </section>

      <section className="section platform-section">
        <div className="container">
          <SectionLabel>ONE CONNECTED WORKFLOW</SectionLabel>
          <div className="section-heading"><div><h2>One Intelligent Platform.<br/>Complete Road Visibility.</h2><p>Every stage connects to the next, helping turn an initial road observation into a trackable maintenance incident.</p></div></div>
          <div className="platform-flow">
            {[
              ["01","Capture",Camera],["02","Detect",ScanSearch],["03","Measure",Activity],["04","Verify",ShieldCheck],["05","Prioritise",Gauge],["06","Resolve",CheckCircle2]
            ].map(([n,label,Icon],i)=>{const I=Icon as IconType;return <div className="platform-step" key={n as string}><div className="platform-icon"><I size={19}/></div><small>STEP {n as string}</small><b>{label as string}</b>{i!==5&&<span className="flow-arrow"><ArrowRight size={15}/></span>}</div>})}
          </div>
        </div>
      </section>

      <section className="section features-section" id="features">
        <div className="container">
          <SectionLabel>BUILT FOR INTELLIGENT ROADS</SectionLabel>
          <div className="section-heading"><div><h2>Six Powerful Capabilities.<br/>One Intelligent Road System.</h2><p>Purpose-built capabilities that connect detection, verification, prediction and maintenance.</p></div></div>
          <div className="features-grid">
            {capabilities.map((feature)=>{
              const Icon=feature.icon;
              return <article className="feature-card" key={feature.number}>
                <div className="feature-card-head"><span>{feature.number}</span><span className="feature-icon"><Icon size={17}/></span></div>
                <div className={`feature-visual ${feature.visual}`}>
                  {feature.visual==="sources"&&<div className="source-visual"><span><Camera/></span><i/><span><MapPin/></span><i/><span><Layers3/></span><i/><b><Check/></b></div>}
                  {feature.visual==="measure"&&<div className="measure-visual"><div className="measure-hole"/><span className="measure-width">45 cm</span><span className="measure-height">32 cm</span><span className="measure-caption">ESTIMATED DIMENSIONS</span></div>}
                  {feature.visual==="risk"&&<div className="risk-visual"><div className="risk-gauge"><span>78</span><small>RISK SCORE</small></div><b>HIGH PRIORITY</b></div>}
                  {feature.visual==="map"&&<MiniMap/>}
                  {feature.visual==="compare"&&<div className="compare-visual"><div><small>BEFORE</small><span className="rough-road"/></div><ArrowRight/><div><small>AFTER</small><span className="smooth-road"/></div></div>}
                  {feature.visual==="offline"&&<div className="offline-visual"><span><HardDrive/></span><ArrowRight/><span><Cpu/></span><ArrowRight/><span><Cloud/></span><small>LOCAL AI → SYNC → CLOUD</small></div>}
                </div>
                <h3>{feature.title}</h3><p>{feature.body}</p><a href="#workflow" aria-label={`Learn about ${feature.title}`}><ArrowUpRight size={16}/></a>
              </article>
            })}
          </div>
        </div>
      </section>

      <section className="section repair-section" id="workflow">
        <div className="container">
          <SectionLabel>CONNECTED MAINTENANCE LIFECYCLE</SectionLabel>
          <div className="repair-heading"><h2>From Detection to<br/><span>Verified Repair.</span></h2><p>A connected process designed to support each stage of road incident management—from the first observation through repair evidence and status updates.</p></div>
          <div className="repair-grid">
            {steps.map(([n,title,body,Icon])=><div className="repair-step" key={n}><div className="repair-step-top"><span>{n}</span><Icon size={17}/></div><b>{title}</b><small>{body}</small></div>)}
          </div>
          <div className="repair-footer"><span><span className="live-dot"/> CONNECTED INCIDENT LIFECYCLE</span><span>DETECTION → VERIFICATION → REPAIR → CLOSURE</span></div>
        </div>
      </section>

      <section className="section dashboard-section">
        <div className="container">
          <SectionLabel>ROAD INTELLIGENCE OVERVIEW</SectionLabel>
          <div className="section-heading"><div><h2>Complete Road Intelligence at<br/>a Glance.</h2><p>A centralised view of road incidents, risk insights and maintenance activity.</p></div><span className="demo-note">Illustrative dashboard preview</span></div>
          <DashboardMockup/>
        </div>
      </section>

      <section className="section notification-section">
        <div className="container notification-inner">
          <div className="notification-copy">
            <SectionLabel>CONNECTED NOTIFICATIONS</SectionLabel>
            <h2>Every Detection.<br/>The Right Notification.</h2>
            <p>Keep road users and responsible teams informed with status-based mobile or SMS updates throughout the incident lifecycle.</p>
            <div className="notification-points"><div><span><Check size={14}/></span><b>Incident acknowledgement</b></div><div><span><Check size={14}/></span><b>Repair progress updates</b></div><div><span><Check size={14}/></span><b>Verified closure notification</b></div></div>
            <small className="disclaimer">Message delivery requires a configured messaging provider.</small>
          </div>
          <PhoneMockup/>
        </div>
      </section>

      <section className="section stakeholders-section">
        <div className="container">
          <SectionLabel>BUILT AROUND THE ROAD ECOSYSTEM</SectionLabel>
          <div className="section-heading"><div><h2>Built for Everyone Responsible<br/>for Better Roads.</h2><p>Connect the people who report, review, inspect and maintain road infrastructure.</p></div></div>
          <div className="stakeholder-grid">
            {[
              [Users,"Road users","Report hazards, share location evidence and receive incident updates."],
              [Building2,"Municipal authorities","Review verified incidents, prioritise work and monitor maintenance."],
              [Camera,"Field inspection teams","Receive assignments, capture evidence and update repair progress."],
              [BarChart3,"Road administrators","Review road history, recurring incidents and repair records."]
            ].map(([Icon,title,body])=>{const I=Icon as IconType;return <article className="stakeholder-card" key={title as string}><span className="stakeholder-icon"><I size={18}/></span><h3>{title as string}</h3><p>{body as string}</p><ArrowUpRight size={15}/></article>})}
          </div>
        </div>
      </section>

      <section className="section technology-section">
        <div className="container technology-inner">
          <div className="technology-copy"><SectionLabel>THE TECHNOLOGY</SectionLabel><h2>Intelligent Technology<br/>Behind Safer Roads.</h2><p>Built with a modern web stack and AI-oriented services to support detection, road intelligence and connected maintenance workflows.</p><div className="tech-tags"><span>React + Vite</span><span>TypeScript</span><span>Tailwind CSS</span><span>FastAPI</span><span>MongoDB</span></div></div>
          <div className="technology-panel">
            <div className="tech-panel-head"><span>ROADWATCH AI / TECHNOLOGY STACK</span><span className="live-dot"/></div>
            {[
              [Layers3,"Frontend","React · Vite · TypeScript · Tailwind CSS"],
              [Database,"Backend & Data","Python · FastAPI · MongoDB"],
              [ScanSearch,"AI & Computer Vision","YOLO-based detection · Image processing"],
              [Cpu,"Edge & Connectivity","Local inference · GPS · Offline sync"],
              [ShieldCheck,"Intelligence","Verification · Risk scoring · Repair review"]
            ].map(([Icon,title,body])=>{const I=Icon as IconType;return <div className="tech-row" key={title as string}><span><I size={17}/></span><div><b>{title as string}</b><small>{body as string}</small></div><ChevronRight size={15}/></div>})}
          </div>
        </div>
      </section>

      <section className="section future-section">
        <div className="container">
          <SectionLabel>LOOKING AHEAD</SectionLabel>
          <div className="section-heading"><div><h2>Building a Smarter Road<br/>Infrastructure Future.</h2><p>A roadmap towards more connected, measurable and evidence-led road maintenance.</p></div></div>
          <div className="future-grid">
            {[
              [Radar,"Improved detection","Continue refining AI-based road damage identification."],
              [Activity,"Measurable road insights","Develop more reliable dimension estimation methods."],
              [TrendingUp,"Predictive intelligence","Use historical records to support proactive maintenance."],
              [ShieldCheck,"Verified maintenance","Strengthen evidence-based repair review workflows."]
            ].map(([Icon,title,body])=>{const I=Icon as IconType;return <article className="future-card" key={title as string}><span><I size={18}/></span><h3>{title as string}</h3><p>{body as string}</p></article>})}
          </div>
        </div>
      </section>

      <section className="final-cta" id="contact">
        <div className="cta-orb orb-one"/><div className="cta-orb orb-two"/>
        <div className="container cta-content"><SectionLabel>THE ROAD AHEAD STARTS HERE</SectionLabel><h2>Let’s Build Safer Roads<br/>Together.</h2><p>Discover how ROADWATCH AI connects intelligent detection, road analytics and repair verification into one unified road monitoring vision.</p><div><a className="btn-light" href="#features">Explore Features <ArrowRight size={15}/></a><a className="btn-outline-light" href="#workflow">How It Works <ArrowUpRight size={15}/></a></div></div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand"><Logo/><p>Smarter road monitoring through intelligent detection, measurable insights and connected maintenance workflows.</p><span className="footer-tagline">SMARTER ROADS. SAFER JOURNEYS.</span></div>
        <div className="footer-column"><b>EXPLORE</b><a href="#home">Home</a><a href="#about">About</a><a href="#features">Features</a><a href="#workflow">How it works</a></div>
        <div className="footer-column"><b>CAPABILITIES</b><a href="#features">AI Detection</a><a href="#features">Dimension Estimation</a><a href="#features">Risk Intelligence</a><a href="#features">Repair Verification</a></div>
        <div className="footer-column"><b>ROADWATCH AI</b><a href="#about">Our approach</a><a href="#contact">Contact</a><a href="#contact">Explore platform</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ROADWATCH AI. All rights reserved.</span><span>DETECT · MEASURE · PREDICT · REPAIR</span></div>
    </footer>

    <button className="back-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowDown size={15}/></button>
  </div>;
}

const pageLinks = [["Home","/"],["About","/about"],["Features","/features"],["How It Works","/how-it-works"],["Technology","/technology"],["Contact","/contact"]] as const;
function InnerLayout({children}:{children:React.ReactNode}) {
  return <div className="site"><header className="navbar"><div className="nav-inner"><Link to="/" className="brand-link"><Logo/></Link><nav className="nav-links inner-links">{pageLinks.map(([label,path])=><NavLink key={path} to={path} end={path==="/"}>{label}</NavLink>)}</nav><div className="nav-actions"><Link className="nav-cta" to="/contact">Get in touch <ArrowUpRight size={14}/></Link></div></div></header><main>{children}</main><footer className="footer"><div className="container footer-main"><div className="footer-brand"><Logo/><p>Smarter road monitoring through intelligent detection, measurable insights and connected maintenance workflows.</p></div><div className="footer-column"><b>EXPLORE</b>{pageLinks.slice(0,3).map(([n,p])=><Link key={p} to={p}>{n}</Link>)}</div><div className="footer-column"><b>PLATFORM</b>{pageLinks.slice(3).map(([n,p])=><Link key={p} to={p}>{n}</Link>)}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ROADWATCH AI. All rights reserved.</span><span>DETECT · MEASURE · PREDICT · REPAIR</span></div></footer></div>
}
function InnerHero({eyebrow,title,desc}:{eyebrow:string,title:React.ReactNode,desc:string}){return <section className="inner-hero"><div className="container"><SectionLabel>{eyebrow}</SectionLabel><h1>{title}</h1><p>{desc}</p></div></section>}
function AboutPage(){return <InnerLayout><InnerHero eyebrow="ABOUT ROADWATCH AI" title={<>A clearer view of roads.<br/>A smarter way forward.</>} desc="ROADWATCH AI connects road-hazard detection with verification, maintenance workflows and road-status visibility."/><section className="inner-section"><div className="container inner-two"><div><SectionLabel>OUR PURPOSE</SectionLabel><h2>Turning road observations into actionable intelligence.</h2><p>Road conditions affect everyday journeys and the teams responsible for maintaining infrastructure. ROADWATCH AI brings detection, location context, verification and repair tracking into one connected platform concept.</p></div><div className="purpose-box"><span>VISION</span><h3>Smarter Roads. Safer Journeys.</h3><span>MISSION</span><h3>Connect road evidence to responsible action.</h3></div></div></section><section className="inner-section muted"><div className="container"><SectionLabel>OUR APPROACH</SectionLabel><h2>One connected road-monitoring lifecycle.</h2><div className="inner-grid four">{["Capture road evidence","Understand damage","Coordinate response","Verify the outcome"].map((x,i)=><article className="inner-card" key={x}><small>0{i+1}</small><h3>{x}</h3><p>{["Capture images, video and location context.","Estimate dimensions and assess severity.","Support verification, prioritisation and assignment.","Track repair evidence and communicate status."][i]}</p></article>)}</div></div></section></InnerLayout>}
function FeaturesPage(){return <InnerLayout><InnerHero eyebrow="PLATFORM CAPABILITIES" title={<>Six capabilities.<br/>One intelligent road system.</>} desc="Explore the six core ROADWATCH AI capabilities designed to support road-hazard verification, measurement, prioritisation and repair accountability."/><section className="inner-section muted"><div className="container"><div className="inner-grid three">{capabilities.map((f:any)=><article className="inner-card feature-inner" key={f.number}><small>{f.number}</small><span className="inner-icon"><f.icon size={22}/></span><h3>{f.title}</h3><p>{f.body}</p></article>)}</div></div></section></InnerLayout>}
const processSteps=[["Road image or video capture","Capture road evidence using a mobile camera, dashcam or field inspection."],["GPS and timestamp capture","Attach location coordinates and timestamp to the captured evidence."],["Connectivity check","Determine whether internet access is available."],["Cloud or offline processing","Use cloud processing online or offline Edge-AI detection when disconnected."],["AI pothole detection","Preprocess the image and evaluate whether a pothole is present."],["3D dimension estimation","Estimate length, width, depth and damaged area."],["Multi-source verification","Compare GPS proximity, timestamps and image similarity."],["Risk scoring and severity","Create a verified incident, score road risk and classify priority."],["Dashboard and assignment","Authorities review incidents and assign field teams."],["Repair evidence","Capture before-repair evidence, complete work and upload after-repair evidence."],["AI repair verification","Verify the repair or reopen the incident for rework."],["Mobile alerts and analytics","Update road status, send SMS/mobile alerts and continue monitoring."]];
function HowPage(){return <InnerLayout><InnerHero eyebrow="HOW IT WORKS" title={<>From road capture<br/>to verified repair.</>} desc="A connected end-to-end workflow takes road evidence through detection, verification, prioritisation, repair and status updates."/><section className="inner-section"><div className="container process-list"><div className="process-terminal">START</div>{processSteps.map((s,i)=><div className="process-step" key={s[0]}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{s[0]}</h3><p>{s[1]}</p></div></div>)}<div className="process-terminal end">END · Continuous road monitoring</div></div></section><section className="inner-section muted"><div className="container"><SectionLabel>DECISION PATHS</SectionLabel><h2>Designed for real-world conditions.</h2><div className="inner-grid two">{[["No internet","Run offline Edge-AI detection, store records securely and synchronise when connectivity returns."],["No pothole detected","Record the no-pothole result and continue road monitoring."],["Duplicate or suspicious report","Merge, flag or send the report for review."],["Repair verification fails","Reopen the incident and route it back to the field team for rework."]].map(x=><article className="inner-card" key={x[0]}><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></div></section></InnerLayout>}
function TechnologyPage(){return <InnerLayout><InnerHero eyebrow="TECHNOLOGY" title={<>Intelligent technology<br/>behind safer roads.</>} desc="A modular technology approach connects computer vision, location context, edge processing and operational workflows."/><section className="inner-section dark-inner"><div className="container"><SectionLabel>PLATFORM ARCHITECTURE</SectionLabel><h2>From capture to connected intelligence.</h2><div className="inner-grid two">{[["Frontend","React.js · Vite · TypeScript · Tailwind CSS"],["Backend","Python · FastAPI"],["Database","MongoDB"],["AI & Computer Vision","YOLO-based detection · Image preprocessing · Dimension estimation"],["Hardware & Edge","Mobile camera · Dashcam · GPS · Offline Edge-AI · Local storage"],["Communication","SMS / mobile notification integration"]].map(x=><article className="inner-card tech-inner" key={x[0]}><small>TECHNOLOGY LAYER</small><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div><p className="tech-caveat">Implementation status depends on the connected hardware, services and backend integrations.</p></div></section></InnerLayout>}
function ContactPage(){const [sent,setSent]=useState(false);return <InnerLayout><InnerHero eyebrow="CONTACT" title={<>Let’s build safer roads<br/>together.</>} desc="Have a question about ROADWATCH AI? Send an enquiry using the form below."/><section className="inner-section"><div className="container contact-layout"><div><SectionLabel>GET IN TOUCH</SectionLabel><h2>Start a conversation.</h2><p>Share your enquiry about the ROADWATCH AI project. This form currently validates locally and can be connected to a backend service.</p></div><form className="inner-form" onSubmit={e=>{e.preventDefault();setSent(true);(e.currentTarget as HTMLFormElement).reset()}}><label>Name *<input required name="name" placeholder="Your name"/></label><label>Email<input type="email" name="email" placeholder="you@example.com"/></label><label>Subject<input name="subject" placeholder="What would you like to discuss?"/></label><label>Message *<textarea required name="message" rows={5} placeholder="Write your message..."/></label><button className="nav-cta" type="submit">Send message <ArrowUpRight size={14}/></button>{sent&&<p className="sent-note">Your message passed validation. Connect a backend to deliver it.</p>}</form></div></section></InnerLayout>}
export default function App(){return <Routes><Route path="/" element={<HomePage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/features" element={<FeaturesPage/>}/><Route path="/how-it-works" element={<HowPage/>}/><Route path="/technology" element={<TechnologyPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="*" element={<InnerLayout><InnerHero eyebrow="404" title="Page not found." desc="The page you are looking for does not exist."/></InnerLayout>}/></Routes>}
