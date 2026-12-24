import { useState } from "react";
import {
  HiOutlineAcademicCap, HiOutlineBookOpen, HiOutlineChartBar, HiOutlineCheck,
  HiOutlineClipboardList, HiOutlineClock, HiOutlineSparkles,
} from "react-icons/hi";
import { useAuth } from "../../auth/hooks/useAuth";
import { Button, FAQList, IconTile, PageHeading, Surface } from "../../../shared/components/DesignSystem";
import { LEVELS, QUESTION_TYPES } from "../../../shared/utils/constants";
import SEO from "../../../shared/components/SEO";
import { faqs } from "../data/faqs";
import "./HomePage.css";

const courses = {
  foundation: {
    title: "Build the basics.",
    subjects: ["Accounting", "Business Laws", "Quantitative Aptitude", "Business Economics"],
    example: { prompt: "What is the accounting equation?", options: ["Assets = Liabilities − Equity", "Assets = Liabilities + Equity", "Equity = Assets + Liabilities"], answer: 1, explanation: "The assets a business controls are financed by its liabilities and its owners’ equity." },
  },
  intermediate: {
    title: "Go a level deeper.",
    subjects: ["Advanced Accounting", "Corporate and Other Laws", "Taxation", "Cost and Management Accounting", "Auditing and Ethics", "Financial Management and Strategic Management"],
    example: { prompt: "Which statement reports assets, liabilities, and equity at a particular date?", options: ["Cash flow statement", "Statement of profit and loss", "Balance sheet"], answer: 2, explanation: "A balance sheet reports financial position as at a specific date." },
  },
  final: {
    title: "Prepare for the final stage.",
    subjects: ["Financial Reporting", "Advanced Financial Management", "Advanced Auditing, Assurance and Professional Ethics", "Direct Tax Laws and International Taxation", "Indirect Tax Laws", "Integrated Business Solutions"],
    example: { prompt: "At a positive discount rate, which cash flow has the higher present value?", options: ["₹10,000 received in one year", "₹10,000 received in two years", "Both have the same present value"], answer: 0, explanation: "At a positive discount rate, a cash flow received sooner has a higher present value." },
  },
};

const previewTabs = [
  { id: "overview", label: "Overview", icon: HiOutlineClipboardList },
  { id: "practice", label: "Practice", icon: HiOutlineBookOpen },
  { id: "mocks", label: "Mock tests", icon: HiOutlineClock },
  { id: "review", label: "Progress", icon: HiOutlineChartBar },
];

function LevelPicker({ value, onChange, className = "" }) {
  return (
    <div className={"cq-tabs " + className} role="group" aria-label="CA exam level">
      {Object.values(LEVELS).map(({ id, name }) => (
        <button key={id} type="button" className="cq-tab" aria-pressed={value === id} onClick={() => onChange(id)}>
          {name.replace("CA ", "")}
        </button>
      ))}
    </div>
  );
}

function SampleQuestion({ question }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const isCorrect = selected === question.answer;

  return (
    <div className="cq-sample">
      <fieldset>
        <legend>{question.prompt}</legend>
        <div className="cq-sample-options">
          {question.options.map((option, index) => (
            <label key={option} className="cq-sample-option"
              data-result={checked && (index === question.answer ? "correct" : index === selected ? "incorrect" : undefined)}>
              <input type="radio" name="sample-answer" checked={selected === index}
                disabled={checked} onChange={() => setSelected(index)} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="cq-sample-feedback" aria-live="polite">
        {checked && <p><strong>{isCorrect ? "Correct. " : "Review the answer. "}</strong>{question.explanation}</p>}
      </div>
      {checked
        ? <Button variant="secondary" onClick={() => { setSelected(null); setChecked(false); }}>Try again</Button>
        : <Button disabled={selected === null} onClick={() => setChecked(true)}>Check answer</Button>}
    </div>
  );
}

function WorkspacePreview({ level, course, startPath }) {
  const [view, setView] = useState("overview");
  const library = "/subjects/" + level;

  return (
    <div className="cq-hero-preview">
      <div className="cq-preview-window">
        <div className="cq-preview-top"><span><HiOutlineAcademicCap aria-hidden="true" /> Study workspace</span><span>Interactive preview</span></div>
        <div className="cq-preview-layout">
          <div className="cq-preview-nav" role="group" aria-label="Study workspace screens">
            {previewTabs.map((tab) => (
              <button key={tab.id} type="button" onClick={() => setView(tab.id)} aria-pressed={view === tab.id} aria-label={tab.label}>
                <tab.icon aria-hidden="true" /><span>{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="cq-preview-body">
            <p className="cq-eyebrow">{LEVELS[level].name}</p>
            <h2>{previewTabs.find((tab) => tab.id === view).label}</h2>
            {view === "overview" && (
              <div className="cq-preview-overview">
                <div className="cq-preview-feature">
                  <HiOutlineBookOpen aria-hidden="true" />
                  <h3>{course.subjects[0]}</h3>
                  <p>Chapter-wise question bank</p>
                  <Button to={library} variant="lime">Open library</Button>
                </div>
                <div className="cq-preview-checklist">
                  <h3>Study workflow</h3>
                  {["Choose a paper", "Practice a chapter", "Review explanations"].map((step) => (
                    <p key={step}><HiOutlineCheck aria-hidden="true" />{step}</p>
                  ))}
                </div>
              </div>
            )}
            {view === "practice" && (
              <div className="cq-preview-detail"><h3>Answer a practice question</h3><p>Check your reasoning with a sample and its explanation.</p><Button href="#practice">Try the sample</Button></div>
            )}
            {view === "mocks" && (
              <div className="cq-preview-detail"><h3>Prepare under timed conditions</h3><p>Open a chapter with an objective question bank to start a timed quiz.</p><Button to={library}>Explore subjects</Button></div>
            )}
            {view === "review" && (
              <div className="cq-preview-detail"><h3>Review your performance</h3><p>Your dashboard shows attempted questions and accuracy from your activity.</p><Button to={startPath}>Open CAQuest</Button></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "CAQuest", url: "https://www.caquest.in/" },
    { "@type": "Organization", name: "CAQuest", url: "https://www.caquest.in/", logo: "https://www.caquest.in/logo.png" },
  ],
};

export default function HomePage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(() => LEVELS[user?.selectedLevel] ? user.selectedLevel : "foundation");
  const course = courses[selected];
  const startPath = user ? "/dashboard" : "/register";

  return (
    <div className="cq-home">
      <SEO title="CA Exam Preparation, Practice and Mock Tests" description="Practice chapter by chapter for CA Foundation, Intermediate, and Final with timed quizzes and answer explanations." schema={homeSchema} />
      <div className="cq-wrap cq-home-opening">
        <section className="cq-home-hero" aria-labelledby="cq-home-title">
          <div className="cq-hero-copy">
            <p className="cq-hero-label"><HiOutlineAcademicCap aria-hidden="true" /> CA exam preparation</p>
            <h1 id="cq-home-title">Think beyond<br /> the <span>exam.</span> <em>Become a CA.</em></h1>
            <p className="cq-hero-description">Chapter-wise practice, clear explanations, and timed mock tests for every stage of your CA preparation.</p>
            <div className="cq-home-actions">
              <Button to={startPath} variant="lime">{user ? "Open dashboard" : "Start learning"}</Button>
              <Button href="#practice" variant="quiet">Try practice</Button>
            </div>
            <LevelPicker value={selected} onChange={setSelected} className="cq-hero-levels" />
          </div>
          <WorkspacePreview level={selected} course={course} startPath={startPath} />
        </section>
        <dl className="cq-home-metrics" aria-label="Platform coverage">
          <div><dt>CA levels</dt><dd>{Object.keys(LEVELS).length}</dd></div>
          <div><dt>Question formats</dt><dd>{QUESTION_TYPES.length}</dd></div>
          <div><dt>Timed practice</dt><dd><HiOutlineClock aria-hidden="true" /> Mock tests</dd></div>
        </dl>
      </div>

      <section id="ca-levels" className="cq-wrap cq-home-section">
        <PageHeading as="h2" title="Choose your CA level." description="See the papers for each stage, then open the chapter-wise study library." />
        <div className="cq-level-grid">
          {Object.values(LEVELS).map(({ id, name }) => (
            <Surface key={id} as="article" className="cq-course-card" data-course={id}>
              <span className="cq-course-accent" aria-hidden="true"><HiOutlineBookOpen /></span>
              <p className="cq-eyebrow">{name}</p>
              <h3>{courses[id].title}</h3>
              <Button href="#subject-guide" variant="secondary" onClick={() => setSelected(id)}>Explore {name.replace("CA ", "")}</Button>
            </Surface>
          ))}
        </div>
        <Surface as="section" className="cq-subject-guide" id="subject-guide" aria-label="Subject guide">
          <div>
            <h3>{LEVELS[selected].name} subjects</h3>
            <p className="cq-muted">Paper guide</p>
          </div>
          <Button to={"/subjects/" + selected} variant="secondary">Open study library</Button>
          <ul>{course.subjects.map((subject) => <li key={subject}><HiOutlineBookOpen aria-hidden="true" />{subject}</li>)}</ul>
        </Surface>
      </section>

      <section id="study-tools" className="cq-home-section cq-study-band">
        <div className="cq-wrap">
          <PageHeading as="h2" title="Study chapter by chapter." description="Work through the material, test yourself, and use your results to guide your next session." />
          <div className="cq-home-bento">
            <article className="cq-bento-photo"><img src="/caquest-study.jpg" alt="CA student working through notes at a study desk" loading="lazy" width="1000" height="667" /></article>
            <Surface as="article" className="cq-bento-practice"><IconTile><HiOutlineBookOpen /></IconTile><h3>Chapter practice</h3><p>Work through objective and written questions, then compare your reasoning with the explanation or model answer.</p><Button href="#practice" variant="secondary">Try a question</Button></Surface>
            <Surface as="article" className="cq-bento-progress"><IconTile><HiOutlineChartBar /></IconTile><h3>Performance</h3><p>See your question accuracy by subject and revisit the chapters that need more attention.</p><Button to="/progress" variant="secondary">View progress</Button></Surface>
            <Surface as="article" className="cq-bento-mock"><IconTile><HiOutlineClock /></IconTile><h3>Timed mock tests</h3><p>Set a pace, finish your attempt, and review the answers.</p></Surface>
            <Surface as="article" className="cq-bento-ai"><IconTile><HiOutlineSparkles /></IconTile><h3>Question explanations</h3><p>Open the AI tutor from a supported practice question when you need a step explained.</p></Surface>
          </div>
        </div>
      </section>

      <section id="practice" className="cq-wrap cq-home-section cq-home-practice">
        <div><PageHeading as="h2" title="Try a practice question." description="Choose a level, pick an answer, and read the reasoning. Your study library has the full practice experience." /><LevelPicker value={selected} onChange={setSelected} /></div>
        <Surface className="cq-sample-panel">
          <p className="cq-eyebrow">{LEVELS[selected].name} · Sample practice</p>
          <SampleQuestion key={selected} question={course.example} />
        </Surface>
      </section>

      <section className="cq-wrap">
        <div className="cq-home-cta">
          <h2>Pick a plan for your next study session.</h2>
          <Button to="/subscriptions" variant="lime">View subscription plans</Button>
        </div>
      </section>
      <section className="cq-wrap cq-home-section cq-home-faq" id="home-faq">
        <PageHeading as="h2" title="Frequently asked questions." description="Find out how the study library and subscriptions work." />
        <div>
          <FAQList items={faqs.filter(({ id }) => ["levels", "access", "answers"].includes(id))} />
          <div className="cq-home-actions"><Button to="/faq" variant="secondary">All FAQs</Button><Button to="/contact" variant="secondary">Contact support</Button></div>
        </div>
      </section>
    </div>
  );
}
