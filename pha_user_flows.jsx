import { useState } from "react";

const flows = {
  heartrate: {
    label: "Heart Rate Monitor",
    color: "#FF6B6B",
    accent: "#FF8E53",
    icon: "♥",
    sections: [
      {
        id: "hr-onboard",
        title: "Onboarding",
        subtitle: "First-time setup",
        steps: [
          {
            id: "hr-1",
            screen: "Welcome",
            title: "Connect Wearable",
            desc: "Pair Fitbit, Apple Watch, or Pixel Watch via Bluetooth. Grant health data access.",
            agent: null,
            tags: ["Bluetooth", "OAuth"],
            actions: ["Scan for devices", "Pair device", "Grant permissions"],
            next: "hr-2",
          },
          {
            id: "hr-2",
            screen: "Permissions",
            title: "Health Data Access",
            desc: "Request heart rate, HRV, resting HR, and activity history permissions.",
            agent: null,
            tags: ["HIPAA", "Consent"],
            actions: ["Allow continuous HR", "Allow historical sync", "Allow notifications"],
            next: "hr-3",
          },
          {
            id: "hr-3",
            screen: "Baseline Setup",
            title: "Establish Baseline",
            desc: "DS Agent ingests 30 days of historical data to compute personal HR baselines by time of day, activity type, and sleep phase.",
            agent: "DS Agent",
            tags: ["Population Norms", "Personalization"],
            actions: ["Sync historical data", "Compute resting HR avg", "Set alert thresholds"],
            next: "hr-4",
          },
          {
            id: "hr-4",
            screen: "First Insight",
            title: "Your HR Profile",
            desc: "DE Agent contextualizes your resting HR against age/sex norms. Shows where you fall in the population percentile.",
            agent: "DE Agent",
            tags: ["DataCommons", "NCBI"],
            actions: ["View HR percentile", "See what's normal for you", "Set goals"],
            next: null,
          },
        ],
      },
      {
        id: "hr-daily",
        title: "Daily Monitoring",
        subtitle: "Ongoing use",
        steps: [
          {
            id: "hr-5",
            screen: "Dashboard",
            title: "Open App",
            desc: "Home screen shows live HR ring, today's resting HR, HRV trend, and a daily health score. All pulled in real-time from wearable.",
            agent: null,
            tags: ["Live Data", "Wearable API"],
            actions: ["Tap HR card", "View trends", "Check daily score"],
            next: "hr-6",
          },
          {
            id: "hr-6",
            screen: "HR Detail",
            title: "Explore HR Trends",
            desc: "DS Agent generates weekly and monthly charts. Correlation view shows HR vs. sleep quality, step count, and stress.",
            agent: "DS Agent",
            tags: ["Time Series", "Correlation"],
            actions: ["View 7-day trend", "See sleep correlation", "Compare to last month"],
            next: "hr-7",
          },
          {
            id: "hr-7",
            screen: "Ask PHA",
            title: "Ask the Agent",
            desc: "User taps 'Ask' and types: 'Why was my heart rate elevated last Tuesday?' Orchestrator routes to DS + DE agents.",
            agent: "Orchestrator → DS + DE",
            tags: ["NLU", "Multi-agent"],
            actions: ["DS analyzes Tuesday data", "DE provides context", "PHA synthesizes answer"],
            next: "hr-8",
          },
          {
            id: "hr-8",
            screen: "Insights",
            title: "Personalized Insight",
            desc: "DE Agent explains: elevated HR coincided with poor sleep the night before and high step count afternoon. Provides evidence-based context.",
            agent: "DE Agent",
            tags: ["Evidence-based", "Personalized"],
            actions: ["Save insight", "Ask follow-up", "Set reminder"],
            next: null,
          },
        ],
      },
      {
        id: "hr-alert",
        title: "Alert Flow",
        subtitle: "Anomaly detection",
        steps: [
          {
            id: "hr-9",
            screen: "System",
            title: "Anomaly Detected",
            desc: "DS Agent detects resting HR 28% above personal baseline for 3+ hours at rest. Triggers alert pipeline.",
            agent: "DS Agent",
            tags: ["Threshold", "Baseline"],
            actions: ["Compute deviation", "Check context", "Fire notification"],
            next: "hr-10",
          },
          {
            id: "hr-10",
            screen: "Notification",
            title: "Push Alert",
            desc: "User receives: 'Your heart rate has been elevated for 3 hours. Tap to check in.' Urgent but not alarming tone.",
            agent: null,
            tags: ["Push Notification", "UX Copy"],
            actions: ["Tap notification", "Dismiss", "Snooze 30 min"],
            next: "hr-11",
          },
          {
            id: "hr-11",
            screen: "Check-In",
            title: "Context Collection",
            desc: "HC Agent asks 3 quick questions: 'Have you had caffeine today? Are you feeling ill? Did you sleep less than usual?' Low-friction check-in.",
            agent: "HC Agent",
            tags: ["Context", "Minimal friction"],
            actions: ["Answer quick prompts", "Skip to detail view", "Call me"],
            next: "hr-12",
          },
          {
            id: "hr-12",
            screen: "Analysis",
            title: "DE Agent Assessment",
            desc: "DE Agent synthesizes HR data + check-in responses. Provides differential context: dehydration, infection, stress, or medication interaction. Recommends next steps.",
            agent: "DE Agent",
            tags: ["Differential", "Safety"],
            actions: ["See possible causes", "Get recommendations", "Contact care provider"],
            next: null,
          },
        ],
      },
      {
        id: "hr-workout",
        title: "Workout Flow",
        subtitle: "Pre & post activity",
        steps: [
          {
            id: "hr-13",
            screen: "Pre-Workout",
            title: "Readiness Check",
            desc: "DS Agent checks HRV trend, sleep score, and resting HR. Generates a readiness score (1–10) and recommends workout intensity.",
            agent: "DS Agent",
            tags: ["HRV", "Readiness"],
            actions: ["See readiness score", "View today's recommendation", "Start workout"],
            next: "hr-14",
          },
          {
            id: "hr-14",
            screen: "Live Workout",
            title: "Real-Time Monitoring",
            desc: "Live HR zone display (Fat burn / Cardio / Peak). Alerts if HR exceeds personalized max threshold. DS Agent logs all data.",
            agent: "DS Agent",
            tags: ["Live", "HR Zones"],
            actions: ["View HR zone", "Receive alerts", "Pause workout"],
            next: "hr-15",
          },
          {
            id: "hr-15",
            screen: "Post-Workout",
            title: "Recovery Analysis",
            desc: "DS Agent computes: time in each zone, max HR, recovery time. DE Agent contextualizes vs. last 30-day workout history.",
            agent: "DS + DE Agent",
            tags: ["Recovery", "Progress"],
            actions: ["View session stats", "Compare to last session", "Log how I feel"],
            next: "hr-16",
          },
          {
            id: "hr-16",
            screen: "Coaching",
            title: "HC Agent Follow-Up",
            desc: "HC Agent offers: 'Great session — you hit cardio zone for 22 min, a new record. Ready to set a goal for next week?' Motivational, SMART goal prompt.",
            agent: "HC Agent",
            tags: ["SMART Goals", "Motivation"],
            actions: ["Set next goal", "View progress streak", "Dismiss"],
            next: null,
          },
        ],
      },
    ],
  },
  medications: {
    label: "Medications",
    color: "#4ECDC4",
    accent: "#44B8B0",
    icon: "⬡",
    sections: [
      {
        id: "med-onboard",
        title: "Adding Medications",
        subtitle: "First-time setup",
        steps: [
          {
            id: "med-1",
            screen: "Med List",
            title: "Add Medication",
            desc: "User taps '+' to add a medication. Search by name (NLP-powered). Pulls dosage options from drug database. Supports brand and generic names.",
            agent: null,
            tags: ["Drug DB", "Search"],
            actions: ["Search medication", "Select dosage", "Enter frequency"],
            next: "med-2",
          },
          {
            id: "med-2",
            screen: "Schedule",
            title: "Set Schedule",
            desc: "Choose: morning / noon / evening / custom time. Select days (daily, weekdays, specific days). DE Agent flags any timing conflicts with HR data patterns.",
            agent: "DE Agent",
            tags: ["Schedule", "Conflict check"],
            actions: ["Set times", "Choose days", "Review timing"],
            next: "med-3",
          },
          {
            id: "med-3",
            screen: "Context",
            title: "DE Agent Review",
            desc: "DE Agent cross-references medication against user's health profile (age, sex, HR baseline, existing conditions). Flags interactions with existing medications.",
            agent: "DE Agent",
            tags: ["Drug interaction", "Safety", "NCBI"],
            actions: ["View interaction report", "See side effect profile", "Confirm or adjust"],
            next: "med-4",
          },
          {
            id: "med-4",
            screen: "Reminders",
            title: "Configure Reminders",
            desc: "Set push notification reminders. Option for 'smart reminders' — DS Agent learns typical wake/sleep times from wearable and adjusts reminder timing.",
            agent: "DS Agent",
            tags: ["Smart timing", "Wearable"],
            actions: ["Set notification time", "Enable smart timing", "Preview schedule"],
            next: null,
          },
        ],
      },
      {
        id: "med-daily",
        title: "Daily Logging",
        subtitle: "Ongoing use",
        steps: [
          {
            id: "med-5",
            screen: "Notification",
            title: "Reminder Fires",
            desc: "Push notification: 'Time for Metoprolol 25mg. Tap to log.' Smart timing adjusted based on detected wake time from wearable data.",
            agent: "DS Agent",
            tags: ["Smart timing", "Push"],
            actions: ["Tap to log taken", "Snooze 15 min", "Mark skipped"],
            next: "med-6",
          },
          {
            id: "med-6",
            screen: "Log Screen",
            title: "One-Tap Logging",
            desc: "Confirm taken / skipped / took different dose. Optional: log symptoms or notes. Entire flow completable in under 5 seconds.",
            agent: null,
            tags: ["Minimal friction", "Quick log"],
            actions: ["Confirm taken", "Add symptom note", "Log different dose"],
            next: "med-7",
          },
          {
            id: "med-7",
            screen: "Streak",
            title: "Adherence Feedback",
            desc: "HC Agent shows adherence streak and weekly score. Affirms consistent behavior. If 2+ missed doses, HC Agent prompts a check-in conversation.",
            agent: "HC Agent",
            tags: ["Adherence", "Motivation", "SMART"],
            actions: ["View streak", "See adherence rate", "Set adherence goal"],
            next: "med-8",
          },
          {
            id: "med-8",
            screen: "Daily Card",
            title: "Medication Card on Dashboard",
            desc: "Home screen shows today's medication status (taken / due / overdue) alongside HR card. DS Agent flags if HR pattern changed after missed doses.",
            agent: "DS Agent",
            tags: ["Dashboard", "Correlation"],
            actions: ["Mark all taken", "View medication list", "See HR correlation"],
            next: null,
          },
        ],
      },
      {
        id: "med-interaction",
        title: "HR–Medication Insights",
        subtitle: "Cross-signal intelligence",
        steps: [
          {
            id: "med-9",
            screen: "Insight Card",
            title: "PHA Detects Pattern",
            desc: "DS Agent finds: resting HR is 12% lower on days Metoprolol is taken before 8am vs. after 10am. Surfaces as a proactive insight card.",
            agent: "DS Agent",
            tags: ["Cross-signal", "Timing"],
            actions: ["View insight", "Ask why", "Adjust schedule"],
            next: "med-10",
          },
          {
            id: "med-10",
            screen: "DE Explanation",
            title: "Clinical Context",
            desc: "DE Agent explains: beta-blockers have peak effect 1–2 hours post-ingestion. Morning timing maximizes HR control during peak activity window.",
            agent: "DE Agent",
            tags: ["Pharmacokinetics", "NCBI"],
            actions: ["Understand mechanism", "See studies cited", "Apply timing change"],
            next: "med-11",
          },
          {
            id: "med-11",
            screen: "Coaching",
            title: "HC Agent Guides Change",
            desc: "HC Agent uses motivational interviewing: 'What would make taking it before 8am easier for you?' Collaboratively builds a new routine.",
            agent: "HC Agent",
            tags: ["MI technique", "Behavior change"],
            actions: ["Discuss barriers", "Set new schedule", "Track for 1 week"],
            next: "med-12",
          },
          {
            id: "med-12",
            screen: "Progress",
            title: "Outcome Tracking",
            desc: "After 7 days with new timing: DS Agent shows resting HR improvement chart. DE Agent confirms the pattern is clinically meaningful. HC Agent celebrates.",
            agent: "DS + DE + HC",
            tags: ["All agents", "Outcome"],
            actions: ["View HR improvement", "Share with doctor", "Continue goal"],
            next: null,
          },
        ],
      },
      {
        id: "med-review",
        title: "Review & Refill",
        subtitle: "Ongoing management",
        steps: [
          {
            id: "med-13",
            screen: "Refill Alert",
            title: "Low Supply Warning",
            desc: "App estimates pills remaining based on logging history. Sends refill reminder 7 days before estimated runout. Shows nearest pharmacy options.",
            agent: "DS Agent",
            tags: ["Supply estimate", "Reminder"],
            actions: ["Order refill", "Set pharmacy reminder", "Contact provider"],
            next: "med-14",
          },
          {
            id: "med-14",
            screen: "Adherence Report",
            title: "Monthly Summary",
            desc: "DS Agent generates: adherence rate %, missed dose patterns (which days/times), HR correlation summary. Shareable PDF for doctor appointments.",
            agent: "DS Agent",
            tags: ["Report", "Doctor-ready"],
            actions: ["View full report", "Export PDF", "Share with provider"],
            next: "med-15",
          },
          {
            id: "med-15",
            screen: "Ask PHA",
            title: "Side Effect Q&A",
            desc: "User asks: 'Can Metoprolol cause fatigue?' DE Agent retrieves clinical data, cross-references with user's activity logs, personalizes the answer.",
            agent: "DE Agent",
            tags: ["Side effects", "Personalized"],
            actions: ["Get clinical answer", "See user-specific context", "Log symptom"],
            next: "med-16",
          },
          {
            id: "med-16",
            screen: "Provider Prep",
            title: "Appointment Mode",
            desc: "HC Agent helps user prepare questions for their doctor. Summarizes: adherence rate, HR changes, side effects logged, and medication timing insights.",
            agent: "HC Agent",
            tags: ["Doctor prep", "Empowerment"],
            actions: ["Generate question list", "Export conversation summary", "Set appointment reminder"],
            next: null,
          },
        ],
      },
    ],
  },
};

const agentColors = {
  "DS Agent": { bg: "#1a2a4a", border: "#3B82F6", text: "#93C5FD", label: "DS" },
  "DE Agent": { bg: "#1a2a3a", border: "#8B5CF6", text: "#C4B5FD", label: "DE" },
  "HC Agent": { bg: "#1a2a2a", border: "#10B981", text: "#6EE7B7", label: "HC" },
  "Orchestrator → DS + DE": { bg: "#2a1a2a", border: "#F59E0B", text: "#FCD34D", label: "ALL" },
  "DS + DE Agent": { bg: "#1a1a3a", border: "#6366F1", text: "#A5B4FC", label: "DS+DE" },
  "DS + DE + HC": { bg: "#1a2a1a", border: "#EC4899", text: "#F9A8D4", label: "ALL" },
};

function AgentBadge({ agent }) {
  if (!agent) return null;
  const c = agentColors[agent] || agentColors["DS Agent"];
  return (
    <span style={{
      background: c.bg, border: `1px solid ${c.border}`, color: c.text,
      padding: "2px 8px", borderRadius: 99, fontSize: 10, fontFamily: "monospace",
      fontWeight: 700, letterSpacing: "0.05em", whiteSpace: "nowrap"
    }}>
      {c.label}
    </span>
  );
}

function Tag({ label }) {
  return (
    <span style={{
      background: "#ffffff10", color: "#94A3B8", padding: "2px 7px",
      borderRadius: 4, fontSize: 10, fontFamily: "monospace", letterSpacing: "0.03em"
    }}>
      {label}
    </span>
  );
}

function Arrow({ color }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "4px 0", flexShrink: 0 }}>
      <div style={{ width: 2, height: 20, background: `${color}40` }} />
      <div style={{ width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderTop: `8px solid ${color}60` }} />
    </div>
  );
}

function StepCard({ step, color, isActive, onClick }) {
  const agent = step.agent ? agentColors[step.agent] : null;
  return (
    <div
      onClick={onClick}
      style={{
        background: isActive ? "#1a2235" : "#111827",
        border: `1.5px solid ${isActive ? color : "#1F2937"}`,
        borderRadius: 12,
        padding: "14px 16px",
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: isActive ? `0 0 20px ${color}25` : "none",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8, flexShrink: 0, marginTop: 1,
          background: isActive ? `${color}20` : "#1F2937",
          border: `1.5px solid ${isActive ? color : "#374151"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 10, fontWeight: 800, color: isActive ? color : "#6B7280",
          fontFamily: "monospace", letterSpacing: "0.05em"
        }}>
          {step.screen.substring(0, 3).toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ color: isActive ? "#F1F5F9" : "#9CA3AF", fontWeight: 700, fontSize: 13 }}>{step.title}</span>
            {step.agent && <AgentBadge agent={step.agent} />}
          </div>
          <p style={{ color: "#64748B", fontSize: 11.5, lineHeight: 1.5, margin: 0 }}>{step.desc}</p>
          {isActive && (
            <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 4 }}>
              {step.tags.map(t => <Tag key={t} label={t} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ActionList({ actions, color }) {
  return (
    <div style={{ background: "#0D1117", borderRadius: 10, padding: "12px 14px", border: "1px solid #1F2937" }}>
      <div style={{ fontSize: 10, fontFamily: "monospace", color: "#4B5563", marginBottom: 8, letterSpacing: "0.1em" }}>USER ACTIONS</div>
      {actions.map((a, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: i < actions.length - 1 ? "1px solid #111827" : "none" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0 }} />
          <span style={{ color: "#CBD5E1", fontSize: 12 }}>{a}</span>
        </div>
      ))}
    </div>
  );
}

function FlowSection({ section, color, activeStep, setActiveStep }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 3, height: 28, background: color, borderRadius: 2 }} />
        <div>
          <div style={{ color: "#F1F5F9", fontWeight: 700, fontSize: 14 }}>{section.title}</div>
          <div style={{ color: "#6B7280", fontSize: 11 }}>{section.subtitle}</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {section.steps.map((step, i) => (
          <div key={step.id}>
            <StepCard
              step={step}
              color={color}
              isActive={activeStep === step.id}
              onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
            />
            {activeStep === step.id && (
              <div style={{ padding: "10px 0 4px", animation: "fadeIn 0.2s" }}>
                <ActionList actions={step.actions} color={color} />
              </div>
            )}
            {step.next && <Arrow color={color} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Legend() {
  const items = [
    { label: "DS", desc: "Data Science Agent", ...agentColors["DS Agent"] },
    { label: "DE", desc: "Domain Expert Agent", ...agentColors["DE Agent"] },
    { label: "HC", desc: "Health Coach Agent", ...agentColors["HC Agent"] },
  ];
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
      {items.map(it => (
        <div key={it.label} style={{
          display: "flex", alignItems: "center", gap: 7,
          background: it.bg, border: `1px solid ${it.border}`,
          borderRadius: 8, padding: "6px 12px"
        }}>
          <span style={{ color: it.text, fontWeight: 800, fontSize: 10, fontFamily: "monospace" }}>{it.label}</span>
          <span style={{ color: "#94A3B8", fontSize: 11 }}>{it.desc}</span>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [activeFlow, setActiveFlow] = useState("heartrate");
  const [activeStep, setActiveStep] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  const flow = flows[activeFlow];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080C14",
      color: "#F1F5F9",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0D1117; } ::-webkit-scrollbar-thumb { background: #1F2937; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #111827", padding: "20px 24px", background: "#080C14", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: flow.color, boxShadow: `0 0 8px ${flow.color}` }} />
                <span style={{ fontSize: 11, fontFamily: "DM Mono, monospace", color: "#4B5563", letterSpacing: "0.12em" }}>PHA MOBILE · USER FLOWS</span>
              </div>
              <h1 style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 700, color: "#F8FAFC" }}>
                {flow.icon} {flow.label}
              </h1>
            </div>
            {/* Flow switcher */}
            <div style={{ display: "flex", gap: 6, background: "#0D1117", padding: 4, borderRadius: 10, border: "1px solid #1F2937" }}>
              {Object.entries(flows).map(([key, f]) => (
                <button
                  key={key}
                  onClick={() => { setActiveFlow(key); setActiveStep(null); setActiveSection(null); }}
                  style={{
                    background: activeFlow === key ? f.color : "transparent",
                    color: activeFlow === key ? "#000" : "#6B7280",
                    border: "none", borderRadius: 7, padding: "7px 16px",
                    cursor: "pointer", fontWeight: 700, fontSize: 12,
                    fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s",
                    display: "flex", alignItems: "center", gap: 6
                  }}
                >
                  <span>{f.icon}</span> {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px" }}>
        <Legend />

        {/* Section tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveSection(null)}
            style={{
              background: activeSection === null ? `${flow.color}20` : "#111827",
              border: `1.5px solid ${activeSection === null ? flow.color : "#1F2937"}`,
              color: activeSection === null ? flow.color : "#6B7280",
              borderRadius: 8, padding: "6px 14px", cursor: "pointer",
              fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s"
            }}
          >
            All Flows
          </button>
          {flow.sections.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveSection(activeSection === s.id ? null : s.id)}
              style={{
                background: activeSection === s.id ? `${flow.color}20` : "#111827",
                border: `1.5px solid ${activeSection === s.id ? flow.color : "#1F2937"}`,
                color: activeSection === s.id ? flow.color : "#6B7280",
                borderRadius: 8, padding: "6px 14px", cursor: "pointer",
                fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s"
              }}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Flows grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(420px, 1fr))",
          gap: 24,
          alignItems: "start"
        }}>
          {flow.sections
            .filter(s => !activeSection || activeSection === s.id)
            .map(section => (
              <div key={section.id} style={{
                background: "#0D1117", borderRadius: 16,
                border: "1px solid #1F2937", padding: "20px 18px"
              }}>
                <FlowSection
                  section={section}
                  color={flow.color}
                  activeStep={activeStep}
                  setActiveStep={setActiveStep}
                />
              </div>
            ))}
        </div>

        {/* Summary stats */}
        <div style={{
          marginTop: 32, background: "#0D1117", borderRadius: 16,
          border: "1px solid #1F2937", padding: "20px 24px"
        }}>
          <div style={{ fontSize: 10, fontFamily: "DM Mono, monospace", color: "#4B5563", letterSpacing: "0.12em", marginBottom: 14 }}>
            FLOW SUMMARY · {flow.label.toUpperCase()}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
            {[
              { label: "Total Flows", value: flow.sections.length },
              { label: "Total Steps", value: flow.sections.reduce((a, s) => a + s.steps.length, 0) },
              { label: "DS Agent Touches", value: flow.sections.flatMap(s => s.steps).filter(s => s.agent && s.agent.includes("DS")).length },
              { label: "DE Agent Touches", value: flow.sections.flatMap(s => s.steps).filter(s => s.agent && s.agent.includes("DE")).length },
              { label: "HC Agent Touches", value: flow.sections.flatMap(s => s.steps).filter(s => s.agent && s.agent.includes("HC")).length },
              { label: "User Decisions", value: flow.sections.flatMap(s => s.steps).reduce((a, s) => a + s.actions.length, 0) },
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: "center", padding: "12px", background: "#111827", borderRadius: 10, border: "1px solid #1F2937" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: flow.color, fontFamily: "DM Mono, monospace" }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24, color: "#374151", fontSize: 11, fontFamily: "DM Mono, monospace" }}>
          CLICK ANY STEP TO EXPAND · TAP FLOW TABS TO FILTER
        </div>
      </div>
    </div>
  );
}
