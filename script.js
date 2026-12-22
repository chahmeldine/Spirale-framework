const stages = [
  { letter: "S", name: "Specification", question: "What needs attention?" },
  { letter: "P", name: "Prescription", question: "What would count as acceptable?" },
  { letter: "I", name: "Iteration", question: "What candidate can be tried?" },
  { letter: "R", name: "Review", question: "What does the evidence say?" },
  { letter: "A", name: "Application", question: "What action follows the verdict?" },
  { letter: "L", name: "Lookout", question: "What happened after release?" },
  { letter: "E", name: "Evolution", question: "Is another cycle justified?" }
];

const resources = [
  { slug: "specification", checks: ["Name the trigger and the people affected.", "Separate observations from assumptions.", "Write the need without choosing the solution."], tools: ["GitHub Issues", "Notion", "Jira", "Typeform", "structured interviews"] },
  { slug: "prescription", checks: ["Record State A, including unknown measurements.", "Define State B, the Delta and protected invariants.", "Agree on evidence, thresholds and approval authority."], tools: ["JSON Schema", "OpenAPI", "business rule registers", "ADRs", "Figma guidelines", "UTM conventions", "KPI baselines"] },
  { slug: "iteration", checks: ["Identify the exact candidate and its inputs.", "Use a controlled draft, branch, pilot or test environment.", "Record changes and a safe correction or recovery path."], tools: ["Git", "CI pipelines", "WordPress staging", "Figma", "n8n", "ComfyUI", "FFmpeg"] },
  { slug: "review", checks: ["Compare the candidate with every mandatory criterion.", "Link expected and observed results to evidence.", "Record PASS, FAIL or INCONCLUSIVE with an evaluator."], tools: ["Vitest", "Playwright", "k6", "Lighthouse", "SurveyMonkey", "rubric-based evaluation", "GA4 DebugView"] },
  { slug: "application", checks: ["Route the verdict before any release.", "Apply only the exact approved candidate with authorization.", "Verify the effective result and record recovery if needed."], tools: ["GitLab CI/CD", "GitHub Actions", "n8n", "deployment checklists", "Brevo", "WordPress publishing workflows"] },
  { slug: "lookout", checks: ["Choose signals tied to the intended outcome and risks.", "Set baseline, observation window and alert thresholds.", "Record deviations and feedback with their sources."], tools: ["Grafana", "Prometheus", "Sentry", "Matomo", "GA4", "YouTube Studio", "customer feedback forms"] },
  { slug: "evolution", checks: ["Qualify the signal, impact and uncertainty.", "Decide to act, investigate, defer or keep watching.", "Use the observed state as the next baseline when justified."], tools: ["Incident runbooks", "GitHub Issues", "Grafana Alerting", "n8n", "experiment backlogs"] }
];

const scenarioToolchains = [
  ["GitHub Issues", "OpenAPI · JSON Schema", "Git · Docker Compose · GitLab CI/CD or GitHub Actions", "Vitest · Bruno · Playwright · k6 · Checkmarx", "GitLab CI/CD or GitHub Actions", "Datadog or Grafana · Sentry", "Incident runbook · GitHub Issues"],
  ["Google Search Console", "Backup policy · performance baseline", "WP-CLI · staging", "Lighthouse · Playwright", "WP-CLI", "Uptime Kuma · Matomo · Clarity", "Maintenance backlog"],
  ["Pollfish", "Figma brand guidelines", "Figma · ComfyUI", "MiroFish (exploration) · Pollfish · PickFu · Lyssna · SurveyMonkey", "Approval checklist", "Pollfish follow-up", "Brand experiment backlog"],
  ["Typeform", "UTM convention · KPI baseline", "MJML · n8n · Brevo", "Mailpit · Email on Acid / Mailgun Inspect · Tag Assistant · controlled trial", "Brevo", "GA4 · Looker Studio · Clarity", "Split tests · Notion"],
  ["Audience interviews", "Style and rights register", "ComfyUI · FFmpeg", "FFprobe · Whisper · human rubric", "Buffer", "TikTok Analytics · YouTube Studio", "Editorial experiment backlog"],
  ["Customer feedback forms", "State and invariant register", "Controlled service pilot · UiPath for eligible repetitive digital tasks", "Time study · regression checklist", "Rollout checklist", "Queue metrics · Looker Studio", "Capacity plan · response runbook"],
  ["Research question · Notion", "Source and provenance policy", "Zotero", "Fact Check Explorer · independent corroboration", "Ghost · editorial approval", "Feedly · public updates", "Corrective-action record"]
];

const processMaps = [
  ["Human or system Trigger", "Observation · context · stakeholders · need", "Contextualized Specification"],
  ["Specification", "State A + State B · Delta · rules · invariants · criteria", "Versioned Prescription"],
  ["Prescription or correction request", "Controlled attempt · produce or revise", "Versioned candidate + evidence → Review"],
  ["Candidate + Prescription + evidence", "Evaluate every mandatory criterion", "PASS / FAIL / INCONCLUSIVE → Application"],
  ["Review verdict", "Route correction, request evidence or authorize PASS", "Apply exact candidate · verify → Lookout or recover"],
  ["Effective state + environment + monitoring policy", "Telemetry · outcomes · experience · feedback", "Significant signal → Evolution; otherwise monitor"],
  ["Lookout signal", "Qualify evidence, impact and uncertainty", "Monitor · defer · recover or create new Trigger"]
];

// Every example below is fictional. Each step: action, record/output, practical value.
const scenarios = [
  {
    label: "Checkout reliability", category: "Software", title: "A checkout that sometimes fails",
    trigger: "Support reports that some customers reach payment but cannot finish an order.",
    a: "Checkout is live; intermittent payment failures are reported. The failure rate is not yet measured.",
    b: "The failing path is identified and corrected; the agreed test cases pass.",
    invariant: "No duplicate charges; existing successful payment paths remain valid.",
    observation: "A new payment error appears in production telemetry after release.",
    nextBaseline: "The corrected checkout is live, with a newly observed payment error.",
    steps: [
      ["Collect the support reports, affected payment path and known facts. Keep the suspected cause as a hypothesis.", "A problem statement with examples and unknowns.", "The team investigates a real failure rather than coding from a guess."],
      ["Measure the failure path, define the correction and list the payment behaviors to protect.", "Baseline, desired behavior, test cases and no-duplicate-charge invariant.", "The acceptance decision has a reference point and a safety condition."],
      ["Reproduce the failure in a test environment and prepare a versioned fix.", "Candidate commit, reproduction steps and test results.", "The exact change can be reviewed and retried."],
      ["Run payment tests and inspect evidence for the failed path and protected paths.", "Expected result, observed result and a verdict for the candidate.", "A passing happy path cannot hide a new duplicate-charge risk."],
      ["Route the verdict. On PASS, deploy the reviewed commit and verify a real checkout path.", "Release decision, deployed version and verification record.", "The approved candidate, not an unreviewed variant, becomes effective."],
      ["Watch payment errors, completed orders and duplicate-charge alerts after release.", "A defined observation window and production signals.", "A successful deployment is checked against real outcomes."],
      ["Qualify the new payment error; assess impact and create a fresh trigger if action is justified.", "Adaptation decision and the newly observed baseline.", "The next fix starts from the current state, with the prior approved state retained as reference."]
    ]
  },
  {
    label: "Slow product page", category: "Webmastering", title: "A product page feels slow",
    trigger: "Visitors complain that the product page loads slowly on mobile connections.",
    a: "The page is live; mobile speed and conversion baselines have not yet been collected.",
    b: "The agreed mobile loading measure improves while key content and purchase flow still work.",
    invariant: "Product details, accessibility and purchase actions remain available.",
    observation: "A later content update increases the measured loading time.",
    nextBaseline: "The improved page is live, but the latest content update has slowed it.",
    steps: [
      ["Record the affected devices, connection conditions and visitor complaints.", "Context, stakeholders and an explicit performance question.", "A vague feeling becomes a testable need."],
      ["Capture a mobile baseline and agree on a loading metric, test conditions and protected page behavior.", "Measurement method, target and purchase-flow invariants.", "The team can tell improvement from a changed test environment."],
      ["Prepare a candidate with lighter media and revised loading order on staging.", "Candidate page, asset changes and repeatable test setup.", "The visual and technical changes remain traceable."],
      ["Measure the candidate under the agreed conditions and test content, keyboard access and purchase flow.", "Performance results and regression evidence.", "Speed gains do not excuse a broken buying path."],
      ["Publish the reviewed candidate and confirm the live page uses the expected assets.", "Publication and live verification record.", "A staging result is not mistaken for a live result."],
      ["Track mobile loading and conversion over the selected observation window.", "Post-release measurements and deviations.", "The team can see whether the gain lasts."],
      ["Investigate the new slowdown and decide whether the content update warrants a new cycle.", "Qualified signal and updated baseline.", "A later regression becomes a specific new request."]
    ]
  },
  {
    label: "Brand identity", category: "Branding", title: "A brand no longer feels consistent",
    trigger: "Teams use different logos, colors and tones across public materials.",
    a: "Several approved and unapproved brand variants coexist; an inventory is needed.",
    b: "A usable identity system covers the agreed formats and is approved by the brand owner.",
    invariant: "Legibility and existing legal marks are protected.",
    observation: "A new channel exposes a format the guide does not cover.",
    nextBaseline: "The approved identity is in use, but the new channel lacks guidance.",
    steps: [
      ["Inventory real materials and interview the people who create and approve them.", "A contextualized inconsistency brief.", "The work starts with actual use, not taste alone."],
      ["Define required formats, voice, accessibility checks and who can approve the identity.", "Current variants, target applications and protected legal marks.", "Review can use explicit criteria while still allowing design judgment."],
      ["Develop a small set of candidate rules and sample applications.", "Versioned guidelines and mockups for agreed formats.", "Design options can be compared on the same applications."],
      ["Check the samples against the brief, legibility requirements and approval rubric.", "Annotated evaluations and brand-owner verdict.", "A polished sample does not silently become a policy."],
      ["Release the exact approved guidelines and replace the selected materials.", "Published guide and adoption check.", "The rules used by the team match those reviewed."],
      ["Observe usage in new assets and collect exceptions from creators.", "Adoption signals and unresolved format requests.", "The guide is tested by everyday work."],
      ["Qualify the missing channel format and decide whether to extend the guide.", "New scope decision and current guide as baseline.", "A specific gap starts a bounded change rather than ad hoc drift."]
    ]
  },
  {
    label: "Email campaign", category: "Email marketing", title: "More qualified registrations",
    trigger: "A training team wants more qualified registrations from an existing email campaign.",
    a: "Illustrative registration conversion is 2%; attribution and comparison setup need confirmation.",
    b: "Illustrative target is at least 3.5% under the agreed controlled trial.",
    invariant: "Consent, opt-out, brand rules and approved budget remain intact.",
    observation: "Illustrative conversion later falls to 2.6% during the observation window.",
    nextBaseline: "The observed illustrative conversion is 2.6%, with the prior approved outcome retained as reference.",
    steps: [
      ["Describe the registration need, audience and current campaign context.", "A brief separating observations from assumed causes.", "The team does not pick a subject line before defining the need."],
      ["Agree on attribution, comparison groups, sample size, a seven-day window and protected controls.", "2% illustrative baseline, 3.5% target and explicit evidence rules.", "The conversion claim has a method behind it."],
      ["Prepare a candidate email, landing page, tracking setup and sending configuration.", "Controlled campaign candidate and configuration record.", "The tested version can be reproduced."],
      ["Verify links, consent, opt-out and conversion events; evaluate the agreed trial.", "Evidence for each mandatory criterion and a verdict.", "Correct UTMs alone cannot be mistaken for causal proof."],
      ["Roll out the approved candidate and verify the live sending configuration.", "Recorded rollout decision and effective setup.", "A passing test is tied to the exact campaign sent."],
      ["Monitor registrations, complaints, delivery metrics and costs.", "Post-rollout signals over the agreed window.", "Improvement stays visible alongside possible harm."],
      ["Qualify the 2.6% signal and decide whether to investigate or begin a new cycle.", "Adaptation decision and observed baseline.", "The next target uses the current observed state."]
    ]
  },
  {
    label: "AI video", category: "Media production", title: "A repeatable video series",
    trigger: "A production team wants to make short videos with a consistent character and visual style.",
    a: "A few isolated clips exist; consistency and production effort have not been measured.",
    b: "A pilot episode meets the approved character, narrative and delivery rubric.",
    invariant: "Rights, disclosure rules and human editorial approval remain in force.",
    observation: "Audience feedback shows the character is hard to recognize on small screens.",
    nextBaseline: "The pilot is published; small-screen recognition is now a documented concern.",
    steps: [
      ["Identify the intended audience, story format and problems in existing clips.", "Creative brief with known constraints and open questions.", "Tools are chosen after the storytelling need is clear."],
      ["Define a character reference, narrative rubric, delivery specs, rights checks and review authority.", "Versioned pilot prescription and acceptance rubric.", "Consistency can be judged against a shared reference."],
      ["Produce controlled drafts, recording prompts, edits, voice and render settings.", "Candidate episode plus source and edit history.", "A failed draft can be corrected without losing the trail."],
      ["Review character continuity, story clarity, rights and delivery quality with the agreed rubric.", "Annotated frames, approvals and verdict.", "Visual appeal alone cannot bypass rights or editorial review."],
      ["Publish only the approved render and confirm its format and captions on the destination.", "Publication record and live playback check.", "The reviewed file is the file viewers receive."],
      ["Observe completion, comments and production time for the pilot.", "Audience and effort signals, with limitations.", "The format is judged on reception and cost of making it."],
      ["Assess the small-screen recognition signal before revising the character reference.", "Decision to investigate or start a new creative brief.", "Feedback becomes an explicit change rather than silent style drift."]
    ]
  },
  {
    label: "Store stock", category: "Retail operations", title: "Fewer empty shelves",
    trigger: "Store staff report that popular items run out before the next replenishment.",
    a: "Stockouts are reported, but frequency and lost sales have not been measured.",
    b: "A pilot replenishment rule reduces stockouts under a defined observation period.",
    invariant: "Storage capacity, supplier terms and authorized spend are respected.",
    observation: "Demand spikes during a local event beyond the pilot's forecast range.",
    nextBaseline: "The pilot rule is active; event-driven demand is newly observed.",
    steps: [
      ["Identify affected products, stores and times from staff reports.", "A stockout brief with unknowns called out.", "The team can separate a recurring pattern from one anecdote."],
      ["Measure stockouts and define a pilot target, reorder logic and capacity limits.", "Baseline, target, business rules and spending authority.", "A fix cannot quietly become overstock or unauthorized spending."],
      ["Test a candidate replenishment rule in a limited product set.", "Pilot settings, dates and stock records.", "The rule can be adjusted without changing every store."],
      ["Compare stockouts and inventory levels with the baseline, and verify limits.", "Pilot evidence and approver verdict.", "The team checks the benefit and the cost of achieving it."],
      ["Authorize the exact rule for rollout and verify orders match its settings.", "Effective rule and order check.", "An approved spreadsheet is connected to real purchasing behavior."],
      ["Watch stockouts, holding costs and supplier delays.", "Operational signals in the defined window.", "A better shelf rate does not hide a cost increase."],
      ["Qualify the event-driven demand spike and decide whether a separate policy is needed.", "New trigger or monitoring decision with updated demand baseline.", "Exceptional demand is treated as evidence, not an automatic rule change."]
    ]
  },
  {
    label: "Research intake", category: "Research", title: "A clearer research question",
    trigger: "A research group receives conflicting requests for a study of customer needs.",
    a: "Requests exist, but the population, key terms and decision to support are unclear.",
    b: "An approved study design answers a bounded question with documented limitations.",
    invariant: "Participant consent, privacy and the approved research budget are protected.",
    observation: "The first findings reveal an underserved group outside the original sample.",
    nextBaseline: "The completed study is available; an underserved group is now a documented gap.",
    steps: [
      ["Interview requesters and write the decision the research should inform.", "A question, context, stakeholders and assumptions.", "The team avoids collecting data with no decision in view."],
      ["Define population, terms, method, evidence threshold, ethics and approval authority.", "Versioned protocol and limitations.", "Review can assess whether the study answers its intended question."],
      ["Pilot the interview guide or survey and revise the candidate protocol transparently.", "Pilot responses, changes and candidate instruments.", "Ambiguous questions are found before full collection."],
      ["Review the instrument, consent flow and whether the pilot supports the prescribed method.", "Method review, ethics evidence and verdict.", "A convenient sample cannot quietly stand in for the intended population."],
      ["Launch the approved study and verify the live consent and collection setup.", "Study authorization and effective protocol.", "Participants encounter the reviewed materials."],
      ["Track recruitment, response quality and emerging sample gaps.", "Fieldwork observations and limitations.", "The team notices weak evidence while it can still respond."],
      ["Qualify the underserved-group signal and decide whether a follow-up study is warranted.", "New research trigger or explicit deferral.", "An unexpected finding becomes a scoped question for the next cycle."]
    ]
  }
];

let scenarioIndex = 0;
let stageIndex = 0;
let verdict = "inconclusive";
let cycle = 1;

const $ = id => document.getElementById(id);
const set = (id, value) => { $(id).textContent = value; };

function renderScenarios() {
  const list = $("scenario-list");
  list.replaceChildren();
  scenarios.forEach((scenario, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.scenario = String(index);
    button.setAttribute("aria-pressed", String(index === scenarioIndex));
    const number = document.createElement("span");
    number.textContent = String(index + 1).padStart(2, "0");
    button.append(number, document.createTextNode(scenario.label));
    button.addEventListener("click", () => {
      scenarioIndex = index; stageIndex = 0; verdict = "inconclusive"; cycle = 1;
      render();
    });
    list.append(button);
  });
}

function renderTabs() {
  const list = $("stage-tabs");
  list.replaceChildren();
  stages.forEach((stage, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `stage-tab-${index}`;
    button.role = "tab";
    button.setAttribute("aria-controls", "stage-panel");
    button.setAttribute("aria-selected", String(index === stageIndex));
    button.tabIndex = index === stageIndex ? 0 : -1;
    button.disabled = index > 4 && verdict !== "pass";
    button.innerHTML = `${stage.letter}<span>${stage.name}</span>`;
    button.addEventListener("click", () => { stageIndex = index; renderStage(); });
    button.addEventListener("keydown", event => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const available = [...list.querySelectorAll("button:not(:disabled)")];
      const current = available.indexOf(button);
      const next = event.key === "Home" ? 0 : event.key === "End" ? available.length - 1 : (current + (event.key === "ArrowRight" ? 1 : -1) + available.length) % available.length;
      available[next].click(); available[next].focus();
    });
    list.append(button);
  });
}

function renderStage() {
  const scenario = scenarios[scenarioIndex];
  const stage = stages[stageIndex];
  const [action, output, value] = scenario.steps[stageIndex];
  renderTabs();
  $("stage-panel").setAttribute("aria-labelledby", `stage-tab-${stageIndex}`);
  set("stage-number", String(stageIndex + 1).padStart(2, "0") + " / 07");
  set("stage-question", stage.question);
  set("stage-title", stage.name);
  const applicationAction = verdict === "pass" ? action : verdict === "fail"
    ? "Keep the candidate blocked. Send the failed criteria and correction instructions back to Iteration."
    : "Keep the candidate blocked. Request the missing evidence or clarification before deciding again.";
  const applicationOutput = verdict === "pass" ? output : verdict === "fail"
    ? "Recorded refusal and a correction request linked to the failed criteria."
    : "Recorded evidence request and an unresolved verdict.";
  const applicationValue = verdict === "pass" ? value : verdict === "fail"
    ? "The failed candidate stays out of the effective system while it is corrected."
    : "The candidate stays blocked until the missing evidence is reviewed.";
  set("stage-action", stageIndex === 4 ? applicationAction : action);
  set("stage-output", stageIndex === 4 ? applicationOutput : output);
  set("stage-value", stageIndex === 4 ? applicationValue : value);
  const process = $("process-steps");
  process.replaceChildren();
  processMaps[stageIndex].forEach(step => {
    const item = document.createElement("li");
    item.textContent = step;
    process.append(item);
  });
  const resource = resources[stageIndex];
  const checklist = $("resource-checklist");
  checklist.replaceChildren();
  resource.checks.forEach(check => {
    const item = document.createElement("li");
    item.textContent = check;
    checklist.append(item);
  });
  set("resource-tools", resource.tools.join(" · "));
  set("scenario-tools", scenarioToolchains[scenarioIndex][stageIndex]);
  const template = $("resource-template");
  template.href = `https://github.com/chahmeldine/Spirale-framework/blob/main/resources/${resource.slug}.md`;
  template.setAttribute("aria-label", `Open the ${stage.name} template on GitHub`);
  $("resource-catalogue").href = `catalogue.html#${resource.slug}`;
  $("resource-diagram").href = `https://github.com/chahmeldine/Spirale-framework#${stage.letter.toLowerCase()}--${resource.slug}`;
  const showVerdict = stageIndex === 3 || stageIndex === 4;
  $("verdict-controls").hidden = !showVerdict;
  document.querySelectorAll("[data-verdict]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.verdict === verdict)));
  const explanations = {
    pass: "Evidence supports every mandatory criterion and protected invariant. Application may proceed with authorization.",
    fail: "A mandatory criterion or invariant failed. Application blocks release and routes corrections to Iteration.",
    inconclusive: "Evidence is missing or ambiguous. Application blocks release and requests evidence through Review."
  };
  set("verdict-explanation", explanations[verdict]);
  $("application-result").hidden = stageIndex !== 4;
  const decisions = {
    pass: `PASS · Apply the exact reviewed candidate for “${scenario.label}” and verify the effective result.`,
    fail: `FAIL · Do not release. Return the failed findings for “${scenario.label}” to Iteration.`,
    inconclusive: `INCONCLUSIVE · Do not release. Obtain the missing evidence for “${scenario.label}” through Review.`
  };
  set("application-text", decisions[verdict]);
  $("evolution-result").hidden = stageIndex !== 5 && stageIndex !== 6;
  set("evolution-text", scenario.observation);
  $("previous-stage").disabled = stageIndex === 0;
  const next = $("next-stage");
  next.textContent = stageIndex === 4 ? (verdict === "pass" ? "Go to Lookout" : verdict === "fail" ? "Return to Iteration" : "Return to Review") : stageIndex === 6 ? "Start a new cycle" : "Next stage";
  set("stage-progress", `Cycle ${cycle} · stage ${stageIndex + 1} of 7`);
}

function render() {
  const scenario = scenarios[scenarioIndex];
  renderScenarios();
  set("scenario-category", `${scenario.category} · scenario ${scenarioIndex + 1} of 7 · cycle ${cycle}`);
  set("scenario-title", scenario.title);
  set("scenario-trigger", scenario.trigger);
  set("state-a", cycle > 1 ? scenario.nextBaseline : scenario.a);
  set("state-b", scenario.b);
  set("invariant", scenario.invariant);
  renderStage();
}

document.querySelectorAll("[data-verdict]").forEach(button => button.addEventListener("click", () => {
  verdict = button.dataset.verdict;
  renderStage();
}));
$("previous-stage").addEventListener("click", () => { if (stageIndex > 0) { stageIndex--; renderStage(); } });
$("next-stage").addEventListener("click", () => {
  if (stageIndex === 4) stageIndex = verdict === "pass" ? 5 : verdict === "fail" ? 2 : 3;
  else if (stageIndex === 6) { cycle++; stageIndex = 0; verdict = "inconclusive"; render(); return; }
  else stageIndex++;
  renderStage();
});

render();

