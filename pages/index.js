import { useState, useEffect, useRef } from "react";
import styles from "../styles/Home.module.css";

// ── APTITUDE DIMENSIONS ──
const DIMS = {
  verbal:     { label: "Words & Communication", emoji: "📝", color: "#6366f1", desc: "Reading, writing, explaining ideas" },
  numerical:  { label: "Numbers & Logic",        emoji: "🔢", color: "#f59e0b", desc: "Maths, patterns, problem solving" },
  spatial:    { label: "Visual & Spatial",        emoji: "🎨", color: "#ec4899", desc: "Shapes, design, building things" },
  creative:   { label: "Creative Thinking",       emoji: "💡", color: "#06d6a0", desc: "New ideas, imagination, making" },
  people:     { label: "People & Caring",          emoji: "🤝", color: "#f43f5e", desc: "Helping, listening, teamwork" },
  practical:  { label: "Practical & Hands-on",    emoji: "🔧", color: "#f97316", desc: "Making, fixing, doing things" },
  organised:  { label: "Planning & Organisation", emoji: "📋", color: "#38bdf8", desc: "Structure, detail, planning" },
};

// ── QUESTIONS ──
const QUESTIONS = [
  // VERBAL
  { id:1, dim:"verbal", type:"scenario", q:"Your teacher asks someone to explain a tricky topic to the class. What would you most enjoy doing?",
    options:["Standing up and explaining it clearly to everyone","Drawing a diagram to show how it works","Making up a funny story that explains it","Organising the key points into a neat list"] },
  { id:2, dim:"verbal", type:"choice", q:"Which of these sounds most like something you'd enjoy?",
    options:["Writing a short story or poem","Solving a number puzzle","Designing a logo or poster","Building something with your hands"] },
  { id:3, dim:"verbal", type:"scenario", q:"A friend is upset and needs help. What do you naturally do?",
    options:["Talk to them and ask lots of questions to understand how they feel","Give them some space and let them calm down","Try to fix the problem straight away","Make them laugh to cheer them up"] },

  // NUMERICAL
  { id:4, dim:"numerical", type:"pattern", q:"What comes next in this pattern?",
    pattern: "2 → 4 → 8 → 16 → ?",
    options:["18","24","32","20"], correct: "32" },
  { id:5, dim:"numerical", type:"scenario", q:"You need to share 24 sweets fairly between 6 friends. Without using a calculator, how do you work it out?",
    options:["I work it out quickly in my head — easy!","I count them out carefully one by one","I roughly estimate and check it looks about right","I'd ask someone else to work it out"] },
  { id:6, dim:"numerical", type:"choice", q:"Which type of problem sounds most interesting to you?",
    options:["Working out how much change you'd get from £10","Writing the best ending to a story","Designing the layout of a new bedroom","Planning a surprise party for a friend"] },

  // SPATIAL
  { id:7, dim:"spatial", type:"visual", q:"If you fold this shape along the dotted line, what would it look like?",
    visual: "fold",
    options:["A tall rectangle","A square","A triangle","Two small squares side by side"], correct:"A square" },
  { id:8, dim:"spatial", type:"scenario", q:"You are building a den or a model. What do you enjoy most about it?",
    options:["Picturing in my head exactly how it will look before I start","Working out the measurements so everything fits perfectly","Decorating it and making it look amazing","Getting stuck in and figuring it out as I go"] },
  { id:9, dim:"spatial", type:"choice", q:"If you had a free afternoon, which sounds most fun?",
    options:["Drawing or sketching something from imagination","Reading a great book","Cooking something new","Playing a sport with friends"] },

  // CREATIVE
  { id:10, dim:"creative", type:"scenario", q:"Your class has to invent a new game. What's your role?",
    options:["Coming up with the big idea and the concept","Making sure the rules are clear and fair","Drawing what the game looks like","Testing it out and playing it first"] },
  { id:11, dim:"creative", type:"choice", q:"When you are bored, what do you most naturally do?",
    options:["Make something — draw, build, craft","Read, write or look things up","Play a game or do a puzzle","Chat to someone or watch TV"] },
  { id:12, dim:"creative", type:"scenario", q:"You are given a cardboard box. What do you most want to do with it?",
    options:["Turn it into something completely new — a rocket, a house, a robot","Work out all the measurements and build something precise","Paint or decorate it to look incredible","Use it as a target for throwing things"] },

  // PEOPLE
  { id:13, dim:"people", type:"scenario", q:"A new student joins your class and looks nervous. What do you do?",
    options:["Go straight over, introduce yourself and make them feel welcome","Wait to see if they seem friendly first","Tell a teacher so they can help","Get on with what you were doing — they'll be fine"] },
  { id:14, dim:"people", type:"choice", q:"Which sounds most like something you would find rewarding?",
    options:["Helping a younger child learn to read","Winning a maths competition","Designing the school magazine cover","Organising the school sports day"] },
  { id:15, dim:"people", type:"scenario", q:"Your group has a disagreement about what to do. What do you naturally do?",
    options:["Listen to everyone and try to find something everyone agrees on","Come up with a new idea that might work for everyone","Make a decision and suggest everyone just goes with it","Go along with whatever the group decides"] },

  // PRACTICAL
  { id:16, dim:"practical", type:"scenario", q:"Something at home stops working — a toy, a gadget, a bike. What do you do?",
    options:["Take it apart to see what's wrong and try to fix it","Look up how to fix it online or in a manual","Ask someone else to sort it out","Accept it's broken and move on"] },
  { id:17, dim:"practical", type:"choice", q:"Which activity sounds most enjoyable to you?",
    options:["Building a model from scratch","Writing a report about something interesting","Coming up with a new invention idea","Helping organise a school event"] },
  { id:18, dim:"practical", type:"scenario", q:"You are learning something new. How do you prefer to learn it?",
    options:["Just jumping in and trying it yourself","Reading about it carefully first","Watching someone else do it then copying","Having someone explain it step by step"] },

  // ORGANISED
  { id:19, dim:"organised", type:"scenario", q:"You have a big project due in two weeks. What do you do first?",
    options:["Write a list of everything that needs doing and when","Start working on the most interesting part straight away","Talk to friends to see how they are approaching it","Wait and see how much time you have closer to the deadline"] },
  { id:20, dim:"organised", type:"choice", q:"Which of these sounds most like you?",
    options:["I like having a clear plan before I start anything","I prefer to go with the flow and see what happens","I like starting with the fun bits first","I like working things out with other people"] },
  { id:21, dim:"organised", type:"scenario", q:"You are packing for a school trip. What do you do?",
    options:["Write a checklist and tick off each item carefully","Throw in what I think I'll need and zip it up","Ask someone else to check I haven't forgotten anything","Pack at the last minute but I always manage fine"] },

  // MIXED / TIE-BREAKERS
  { id:22, dim:"creative", type:"choice", q:"Your school needs a poster for a charity event. You would most enjoy:",
    options:["Designing it — making it look eye-catching and original","Writing the text so it really makes people want to donate","Working out how to print the most posters for the least cost","Making sure it gets put up in all the right places on time"] },
  { id:23, dim:"numerical", type:"pattern", q:"Which number is the odd one out?",
    pattern: "3   9   15   20   27",
    options:["3","15","20","27"], correct:"20" },
  { id:24, dim:"people", type:"scenario", q:"A classmate is finding the work really hard and getting frustrated. You:",
    options:["Sit with them and patiently explain it in a different way","Suggest they ask the teacher","Leave them to it — they'll figure it out","Tell them not to worry so much"] },
  { id:25, dim:"verbal", type:"choice", q:"If you could be really good at one of these, which would you choose?",
    options:["Public speaking — talking confidently to large groups","Mental arithmetic — doing big sums instantly in your head","Drawing — creating amazing pictures from imagination","DIY — fixing and building anything"] },
];

// ── SCORING ──
// How much each answer option scores for each dimension
// Options are indexed 0-3. These are approximate weights.
const SCORING = {
  1:  [[3,0,1,0],[3,0,0,1],[0,0,3,0],[0,0,0,3]],  // verbal scenario
  2:  [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // verbal choice
  3:  [[2,0,0,1],[0,0,0,0],[0,0,0,0],[0,0,0,0]],  // verbal scenario
  4:  [[0,0,3,0],[0,0,0,0],[3,0,0,0],[0,0,0,0]],  // numerical pattern
  5:  [[3,0,0,0],[2,0,0,0],[1,0,0,0],[0,0,0,0]],  // numerical scenario
  6:  [[3,0,0,0],[0,0,0,0],[0,0,3,0],[0,0,0,3]],  // numerical choice
  7:  [[0,0,0,0],[3,0,0,0],[0,0,0,0],[0,0,0,0]],  // spatial visual
  8:  [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // spatial scenario
  9:  [[0,0,3,0],[3,0,0,0],[0,0,0,3],[0,0,0,0]],  // spatial choice
  10: [[3,0,0,0],[0,0,0,3],[0,0,3,0],[0,3,0,0]],  // creative scenario
  11: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // creative choice
  12: [[3,0,0,0],[0,0,3,0],[0,0,0,3],[0,0,0,0]],  // creative scenario
  13: [[3,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],  // people scenario
  14: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // people choice
  15: [[3,0,0,0],[0,0,3,0],[0,0,0,0],[0,0,0,0]],  // people scenario
  16: [[3,0,0,0],[2,0,0,0],[0,0,0,0],[0,0,0,0]],  // practical scenario
  17: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // practical choice
  18: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // practical scenario
  19: [[3,0,0,0],[0,0,3,0],[0,0,0,3],[0,0,0,0]],  // organised scenario
  20: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // organised choice
  21: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // organised scenario
  22: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // mixed creative
  23: [[0,0,0,0],[0,0,0,0],[3,0,0,0],[0,0,0,0]],  // numerical pattern
  24: [[3,0,0,0],[0,3,0,0],[0,0,0,0],[0,0,0,0]],  // people scenario
  25: [[3,0,0,0],[0,3,0,0],[0,0,3,0],[0,0,0,3]],  // verbal choice
};

// Dimension index map
const DIM_IDX = { verbal:0, numerical:1, spatial:2, creative:3, people:4, practical:5, organised:6 };

// Career suggestions based on top 2-3 dimensions
const CAREER_SUGGESTIONS = {
  "verbal+people":    ["Teacher","Journalist","Lawyer","Counsellor","HR Manager","Social Worker"],
  "verbal+creative":  ["Author","Copywriter","Film Director","Marketing Manager","Presenter","Editor"],
  "verbal+organised": ["Editor","Project Manager","Solicitor","Civil Servant","Librarian"],
  "numerical+spatial":["Engineer","Architect","Data Scientist","Surveyor","Pilot"],
  "numerical+organised":["Accountant","Financial Analyst","Economist","Actuary","Statistician"],
  "numerical+practical":["Engineer","Electrician","Mechanic","Plumber","Software Developer"],
  "spatial+creative": ["Graphic Designer","Architect","Artist","Game Designer","Interior Designer","Animator"],
  "spatial+practical":["Carpenter","Builder","Mechanical Engineer","Product Designer","Sculptor"],
  "creative+people":  ["Drama Teacher","Nurse","Community Arts Worker","Event Planner","Charity Worker"],
  "people+practical": ["Doctor","Nurse","Physiotherapist","Chef","Personal Trainer","Vet"],
  "creative+practical":["Chef","Fashion Designer","Jeweller","Potter","Set Designer","Baker"],
  "organised+people": ["Event Manager","Teacher","Office Manager","Administrator","Operations Manager"],
};

function getCareers(scores) {
  const sorted = Object.entries(scores)
    .sort((a,b) => b[1]-a[1])
    .map(e => e[0]);
  const top = sorted[0];
  const second = sorted[1];
  const key1 = `${top}+${second}`;
  const key2 = `${second}+${top}`;
  return CAREER_SUGGESTIONS[key1] || CAREER_SUGGESTIONS[key2] || ["Explorer","Innovator","Creator","Problem Solver"];
}

// ── RADAR CHART ──
function RadarChart({ scores }) {
  const dims = Object.keys(DIMS);
  const size = 260;
  const cx = size/2, cy = size/2, r = 100;
  const maxScore = 9;
  const points = dims.map((d,i) => {
    const angle = (i / dims.length) * 2 * Math.PI - Math.PI/2;
    const val = Math.min((scores[d]||0) / maxScore, 1);
    return { x: cx + r * val * Math.cos(angle), y: cy + r * val * Math.sin(angle) };
  });
  const gridPoints = (fraction) => dims.map((_,i) => {
    const angle = (i / dims.length) * 2 * Math.PI - Math.PI/2;
    return `${cx + r * fraction * Math.cos(angle)},${cy + r * fraction * Math.sin(angle)}`;
  }).join(" ");
  const polyPoints = points.map(p => `${p.x},${p.y}`).join(" ");
  const labelPoints = dims.map((d,i) => {
    const angle = (i / dims.length) * 2 * Math.PI - Math.PI/2;
    return { x: cx + (r+32) * Math.cos(angle), y: cy + (r+32) * Math.sin(angle), label: DIMS[d].emoji };
  });
  return (
    <svg viewBox={`0 0 ${size} ${size}`} style={{ width:"100%", maxWidth:280, display:"block", margin:"0 auto" }}>
      {[0.25,0.5,0.75,1].map(f => (
        <polygon key={f} points={gridPoints(f)} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
      ))}
      {dims.map((_,i) => {
        const angle = (i / dims.length) * 2 * Math.PI - Math.PI/2;
        return <line key={i} x1={cx} y1={cy} x2={cx + r*Math.cos(angle)} y2={cy + r*Math.sin(angle)} stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>;
      })}
      <polygon points={polyPoints} fill="rgba(99,102,241,0.25)" stroke="#6366f1" strokeWidth="2"/>
      {points.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="4" fill={Object.values(DIMS)[i].color}/>)}
      {labelPoints.map((p,i) => (
        <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fontSize="18">{p.label}</text>
      ))}
    </svg>
  );
}

// ── BAR CHART ──
function BarChart({ scores }) {
  const maxScore = 9;
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:8 }}>
      {Object.entries(DIMS).map(([k,d]) => {
        const pct = Math.round(Math.min((scores[k]||0)/maxScore,1)*100);
        return (
          <div key={k}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:"0.8rem", fontWeight:600 }}>
              <span style={{ color:"#e2e8f0" }}>{d.emoji} {d.label}</span>
              <span style={{ color:d.color }}>{pct}%</span>
            </div>
            <div style={{ height:10, background:"rgba(255,255,255,0.08)", borderRadius:5, overflow:"hidden" }}>
              <div style={{ height:"100%", width:pct+"%", background:d.color, borderRadius:5, transition:"width 1s ease" }}/>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── MAIN COMPONENT ──
export default function AptitudeTest() {
  const [phase, setPhase] = useState("intro"); // intro | test | results
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [scores, setScores] = useState({});
  const [animating, setAnimating] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && window.MODULE1_PROFILE) {
      setName(window.MODULE1_PROFILE.name || "");
    }
  }, []);

  function calcScores(ans) {
    const s = { verbal:0, numerical:0, spatial:0, creative:0, people:0, practical:0, organised:0 };
    QUESTIONS.forEach(q => {
      const chosen = ans[q.id];
      if (chosen === undefined) return;
      const weights = SCORING[q.id]?.[chosen];
      if (!weights) return;
      // The main dimension always gets the primary score
      s[q.dim] = (s[q.dim]||0) + weights[0];
      // Secondary dimensions get partial scores based on answer
    });
    return s;
  }

  function handleSelect(idx) {
    if (animating) return;
    setSelected(idx);
  }

  function handleNext() {
    if (selected === null || animating) return;
    const q = QUESTIONS[current];
    const newAnswers = { ...answers, [q.id]: selected };
    setAnswers(newAnswers);
    setAnimating(true);
    setTimeout(() => {
      if (current < QUESTIONS.length - 1) {
        setCurrent(current + 1);
        setSelected(null);
        setAnimating(false);
      } else {
        const finalScores = calcScores(newAnswers);
        setScores(finalScores);
        // Save for later modules
        if (typeof window !== "undefined") {
          window.MODULE2_APTITUDE = finalScores;
        }
        setPhase("results");
        setAnimating(false);
      }
    }, 350);
  }

  const q = QUESTIONS[current];
  const progress = Math.round((current / QUESTIONS.length) * 100);
  const topDims = Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,3).map(e=>e[0]);
  const careers = getCareers(scores);

  // ── INTRO ──
  if (phase === "intro") return (
    <div className={styles.page}>
      <div className={styles.introCard}>
        <div className={styles.introEmoji}>🧠</div>
        <h1 className={styles.introTitle}>
          {name ? `Ready, ${name}?` : "Ready?"}
        </h1>
        <h2 className={styles.introSub}>Let's Find Your Strengths</h2>
        <p className={styles.introText}>
          This is a quick quiz to find out what you're naturally good at.
          There are no right or wrong answers — just pick the one that feels most like you!
        </p>
        <div className={styles.introMeta}>
          <span>📝 25 questions</span>
          <span>⏱ About 10 mins</span>
          <span>👆 Just tap your answer</span>
        </div>
        <button className={styles.startBtn} onClick={() => setPhase("test")}>
          Let's Go! →
        </button>
      </div>
    </div>
  );

  // ── RESULTS ──
  if (phase === "results") {
    const sorted = Object.entries(DIMS)
      .map(([k,d]) => ({ key:k, ...d, score: scores[k]||0 }))
      .sort((a,b) => b.score-a.score);
    const top3 = sorted.slice(0,3);

    return (
      <div className={styles.page}>
        <div className={styles.resultsWrap}>

          <div className={styles.resultsHeader}>
            <div className={styles.resultsEmoji}>🎉</div>
            <h1 className={styles.resultsTitle}>
              {name ? `Amazing work, ${name}!` : "Amazing work!"}
            </h1>
            <p className={styles.resultsSub}>Here are your natural strengths</p>
          </div>

          {/* Top 3 strengths */}
          <div className={styles.strengthsRow}>
            {top3.map((d,i) => (
              <div key={d.key} className={styles.strengthCard} style={{ borderColor: d.color }}>
                <div className={styles.strengthRank} style={{ background: d.color }}>#{i+1}</div>
                <div className={styles.strengthEmoji}>{d.emoji}</div>
                <div className={styles.strengthLabel}>{d.label}</div>
                <div className={styles.strengthDesc}>{d.desc}</div>
              </div>
            ))}
          </div>

          {/* Charts side by side */}
          <div className={styles.chartsRow}>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Your Strengths Shape</h3>
              <RadarChart scores={scores}/>
            </div>
            <div className={styles.chartCard}>
              <h3 className={styles.chartTitle}>All Your Scores</h3>
              <BarChart scores={scores}/>
            </div>
          </div>

          {/* Career suggestions */}
          <div className={styles.careersCard}>
            <h3 className={styles.careersTitle}>💼 Jobs That Might Suit You</h3>
            <p className={styles.careersText}>Based on your top strengths, you might enjoy careers like:</p>
            <div className={styles.careerTags}>
              {careers.map((c,i) => (
                <span key={i} className={styles.careerTag}>{c}</span>
              ))}
            </div>
            <p className={styles.careersNote}>These are just ideas — you'll explore them properly in the next part!</p>
          </div>

          <div className={styles.resultsBtns}>
            <button className={styles.retakeBtn} onClick={() => { setPhase("intro"); setCurrent(0); setAnswers({}); setSelected(null); setScores({}); }}>
              ↩ Retake Test
            </button>
            <button className={styles.nextBtn} onClick={() => alert("✅ Module 2 complete! Your aptitude profile has been saved. In the full app this will continue to the Career Explorer.")}>
              ✓ Test Complete — Save My Results
            </button>
          </div>

        </div>
      </div>
    );
  }

  // ── TEST ──
  return (
    <div className={styles.page}>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>✦ Career Pathfinder</span>
          <span className={styles.badge}>Module 2 · Aptitude Test</span>
        </div>
        <div className={styles.qCount}>Q{current+1} of {QUESTIONS.length}</div>
      </div>

      {/* Progress */}
      <div className={styles.progressWrap}>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: progress+"%" }}/>
        </div>
        <div className={styles.progressDims}>
          {Object.entries(DIMS).map(([k,d]) => (
            <span key={k} className={styles.dimDot} style={{ background: QUESTIONS[current]?.dim===k ? d.color : "rgba(255,255,255,0.1)" }} title={d.label}/>
          ))}
        </div>
      </div>

      {/* Question card */}
      <div className={`${styles.qWrap} ${animating ? styles.fadeOut : styles.fadeIn}`}>

        {/* Dim indicator */}
        <div className={styles.dimBadge} style={{ background: DIMS[q.dim]?.color+"22", borderColor: DIMS[q.dim]?.color, color: DIMS[q.dim]?.color }}>
          {DIMS[q.dim]?.emoji} {DIMS[q.dim]?.label}
        </div>

        {/* Pattern display */}
        {q.pattern && (
          <div className={styles.patternBox}>
            {q.pattern}
          </div>
        )}

        {/* Visual fold question */}
        {q.visual === "fold" && (
          <div className={styles.foldVisual}>
            <svg viewBox="0 0 120 80" width="180">
              <rect x="10" y="10" width="100" height="60" fill="none" stroke="#6366f1" strokeWidth="2"/>
              <line x1="60" y1="10" x2="60" y2="70" stroke="#6366f1" strokeWidth="2" strokeDasharray="5,3"/>
              <text x="35" y="45" textAnchor="middle" fill="#6366f1" fontSize="10">fold →</text>
            </svg>
          </div>
        )}

        <h2 className={styles.qText}>{q.q}</h2>

        <div className={styles.optionsGrid}>
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              className={`${styles.optBtn} ${selected===idx ? styles.optSelected : ""}`}
              style={ selected===idx ? { borderColor: DIMS[q.dim]?.color, background: DIMS[q.dim]?.color+"22" } : {} }
              onClick={() => handleSelect(idx)}
            >
              <span className={styles.optLetter}>{["A","B","C","D"][idx]}</span>
              <span className={styles.optText}>{opt}</span>
              {selected===idx && <span className={styles.optCheck}>✓</span>}
            </button>
          ))}
        </div>

        <button
          className={styles.nextBtn2}
          disabled={selected === null}
          onClick={handleNext}
        >
          {current === QUESTIONS.length-1 ? "See My Results →" : "Next Question →"}
        </button>

      </div>
    </div>
  );
}
