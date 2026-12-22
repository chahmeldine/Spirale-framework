# SPIRALE — The EnginOps Cycle

**From a Trigger to a verified change, and from observation to the next opportunity.**

**Status:** Proposed framework · v0.3.0-draft (expanded tool and diagram edition)  
**The seven values:** Specification · Prescription · Iteration · Review · Application · Lookout · Evolution

## Contents

- [Lifecycle](#2-lifecycle)
- [The seven values](#3-the-seven-values): [S](#s--specification) · [P](#p--prescription) · [I](#i--iteration) · [R](#r--review) · [A](#a--application) · [L](#l--lookout) · [E](#e--evolution)
- [Feedback loops](#4-the-two-feedback-loops)
- [Example toolchains by domain](#5-example-toolchains-by-domain)
- [Worked example](#6-worked-example--email-marketing)
- [Applicability and experimentation](#7-applicability-and-experimentation)
- [Stage resources](#9-stage-resources)

## 1. Purpose

SPIRALE is the operational framework of EnginOps. It formalizes seven values into a reusable, evidence-driven cycle for creating, improving and operating products, services and professional processes.

The framework is domain- and technology-agnostic. It describes responsibilities and decisions, not a mandatory toolchain or an obligation to automate every action.

## 2. Lifecycle

```mermaid
flowchart TD
    H[Human] --> T[Trigger]
    SYS[System] --> T
    T --> S[Specification]
    S --> P[Prescription]
    P --> I[Iteration]
    I --> R[Review]
    R --> A{Application}
    A -->|FAIL: route corrections| I
    A -->|INCONCLUSIVE: obtain evidence| R
    A -->|PASS: apply and verify| L[Lookout]
    L -->|Significant signal| E[Evolution]
    E -->|Qualified new trigger| SYS
    E -->|Monitor or defer| L
```

This diagram represents logical responsibilities, not necessarily sequential scheduling. Lookout can continue monitoring an existing release while another candidate is under development.

### Information flow

```mermaid
flowchart TD
    T["Trigger"] --> S["S: Specification"]
    S --> P["P: Prescription"]
    P --> I["I: Candidate"]
    I --> R["R: Evidence and verdict"]
    R --> A["A: Application decision"]
    P -.->|Acceptance contract| R
    A -->|Verified effective state| L["L: Observations"]
    L --> E["E: Adaptation decision"]
    E -->|Qualified Trigger| T
```

### Trigger

A Trigger is the initiating event, request or observation that motivates a new cycle. There are two origins:

- **Human:** a person initiates a request, creative ambition, inquiry or observation.
- **System:** an existing process produces a signal, detects a threshold breach or initiates a change through an authorized mechanism.

A Trigger can represent an incident, request, opportunity, ambition, optimization or question. Human feedback can also be collected through Lookout and qualified by Evolution as a new system-initiated cycle.

## 3. The seven values

Each stage has a distinct responsibility, a process diagram, an expected output and a catalogue of candidate tools and solutions below.

Choose tools by the capability required, not by brand. A spreadsheet, checklist or trained reviewer may be sufficient for lightweight work; an automated pipeline may be justified when repetition, scale or risk increases. Tools can serve multiple stages with different roles. The examples are not mandatory, tested integrations or claims about current pricing, compatibility or availability. ACROM is a candidate reference implementation, not a dependency.

### S — Specification

```mermaid
flowchart TD
    T["Human or System Trigger"] --> S["Identify and contextualize"]
    S --> O["Observation"]
    S --> C["Context"]
    S --> U["Stakeholders"]
    S --> N["Need or question"]
    O --> SPEC["Specification"]
    C --> SPEC
    U --> SPEC
    N --> SPEC
```

**Philosophy:** A need must be understood before a solution is chosen.

**Responsibility:** Receive the Trigger and formalize the need in its context.

Identify the observation, context, stakeholders and desired change or question. Separate known facts from assumptions. Do not prescribe constraints, numerical acceptance thresholds or a technical solution prematurely.

**Output:** A clear, contextualized specification that can be used to establish a prescription.

*Example tools:* GitHub Issues, Notion, Jira, Typeform, structured interviews.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Capture and structure incoming needs | GitHub issue forms | Structure incoming problem reports and feature requests. |
| Capture and structure incoming needs | Typeform | Capture structured human requests, observations, stakeholders and context. |
| Capture and structure incoming needs | Canny | Collect and organize product feedback as potential requests. |
| Document requirements | Notion | Document mission briefs and stakeholder requirements. |
| Document requirements | Jira | Track requirements and bounded work items. |
| Explore audience and market needs | Google Trends | Explore relative search interest as input to a brief. |
| Explore audience and market needs | Google Search Console | Identify existing search visibility and content opportunities. |
| Explore audience and market needs | Pollfish | Conduct targeted audience research to inform requirements. |
| Understand user context | Figma | Capture existing visual context or explain the need without prescribing a final design. |
| Understand user context | Qualitative interviews | Gather needs and contextual constraints directly from participants. |
| Understand user context | Structured interview or observation log | Capture reported needs and observed situations without assuming the solution. |

### P — Prescription

```mermaid
flowchart TD
    SPEC["Specification"] --> A["State A: known baseline"]
    SPEC --> B["State B: desired outcome"]
    A --> D["Expected Delta"]
    B --> D
    A --> INV["Protected invariants"]
    RULES["Domain rules, ontology, constraints"] --> INV
    B --> AC["Acceptance criteria and evidence methods"]
    D --> P["Versioned Prescription"]
    INV --> P
    AC --> P
    RULES --> P
```

**Philosophy:** Improvement requires a known starting point, an explicit desired outcome and protection against unintended regression.

**Responsibility:** Establish the conditions under which a change will be considered acceptable.

- **State A:** the current capabilities, accepted behavior, known measurements and existing safeguards.
- **State B:** the desired capabilities and measurable or otherwise verifiable outcomes.
- **Delta:** the intended changes between the two states.
- **Business rules and ontology:** domain vocabulary, entities, relationships and rules.
- **Constraints and invariants:** limits and properties that must remain true.
- **Acceptance criteria:** required results, evidence methods, thresholds and approval authorities.
- **Preparedness:** recovery, rollback or contingency conditions when necessary.

A missing baseline must be recorded as unknown or measured before any claim of improvement. For a new product, State A may be an explicit absence of the capability rather than a historical measurement.

**Output:** A versioned prescription that Review can evaluate.

*Example tools:* JSON Schema, OpenAPI, business rule registers, ADRs, Figma guidelines, UTM conventions, KPI baselines.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Establish State A, State B and invariants | Capability inventory and baseline measurement | Document existing proven capabilities, limitations, cost, performance and desired measurable Delta. |
| Establish State A, State B and invariants | State/invariant register | Record protected properties and explicitly authorized changes with evaluation methods. |
| Formalize domain knowledge and constraints | Domain glossary and business-rule register | Represent domain terms, rules, relationships and responsibility boundaries; simpler than a formal ontology when sufficient. |
| Formalize domain knowledge and constraints | W3C RDF and OWL | Model domain concepts and relationships when formal semantics are useful. |
| Formalize domain knowledge and constraints | Figma | Maintain visual standards and design components. |
| Formalize domain knowledge and constraints | Style guide and rights register | Define allowed assets, voice, palette, usage rights and prohibited claims. |
| Specify testable contracts and rules | JSON Schema | Define and validate structured inputs and outputs. |
| Specify testable contracts and rules | OpenAPI | Constrain expected endpoint contracts and payloads. |
| Specify testable contracts and rules | Open Policy Agent | Evaluate explicit authorization and operational policies. |
| Specify testable contracts and rules | ESLint | Formalize supported JavaScript and TypeScript lint rules. |
| Prescribe operational and agent boundaries | AGENTS.md | Express repository-level agent guidance; enforce critical restrictions separately. |
| Prescribe operational and agent boundaries | Capability and permission matrix | Define least privilege, spend boundaries, allowed data and human approvals. |
| Prescribe operational and agent boundaries | GitHub repository rules | Define permitted repository operations and protected changes. |
| Define measurement and attribution | UTM naming convention / Campaign URL Builder | Define campaign parameter vocabulary and example links; avoid personal data in URLs. |
| Define measurement and attribution | Google Tag Manager | Specify a controlled tag and event implementation corresponding to the measurement plan. |
| Prepare recovery and infrastructure controls | Backup/restore policy and runbook | Specify authorized failure response, safe limits, backups, restore tests and recovery conditions. |
| Prepare recovery and infrastructure controls | OpenTofu | Version supported infrastructure configuration as part of the prescribed operating environment. |

### I — Iteration

```mermaid
flowchart TD
    P["Prescription"] --> W["Prepare controlled attempt"]
    F["Correction or evidence request"] --> W
    W --> X["Produce or revise"]
    X --> V["Version candidate and record evidence"]
    V --> R["Submit candidate to Review"]
    X -.-> B["Retry or restore if needed"]
    B -.-> W
```

**Philosophy:** Production should be repeatable, controllable and correctable.

**Responsibility:** Implement the prescribed Delta through identifiable candidate attempts. Preserve the ability to retry, correct or return to an earlier safe state when feasible.

Use a suitable test environment, pilot, draft, branch, version or experiment. Record relevant inputs, tools, outputs and changes. Do not silently modify the prescription simply to make a candidate pass.

**Output:** A traceable candidate with evidence and instructions sufficient for Review.

*Example tools:* Git, CI pipelines, WordPress staging, Figma, n8n, ComfyUI, FFmpeg.

**Cross-stage orchestration:** GitLab CI/CD and GitHub Actions can span multiple stages: build and package during Iteration, invoke tests and collect evidence during Review, then route the verdict and deploy during Application. The workflow runner does not itself constitute evidence of business success. UiPath can similarly automate bounded business operations in Iteration; actions that have real-world side effects require the appropriate authorization.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Orchestrate work and agent missions | n8n | Connect workflow steps and authorized service integrations. |
| Orchestrate work and agent missions | LangGraph | Coordinate stateful agent and tool workflows. |
| Orchestrate work and agent missions | Temporal | Coordinate durable background workflows where appropriate. |
| Orchestrate work and agent missions | ACROM | Candidate implementation for controlled mission attempts and artifact orchestration; not qualified by this draft. |
| Continuous integration and candidate production | GitLab CI/CD | Execute repeatable build jobs, prepare isolated candidates, retain artifacts and execution logs, and retry failed production jobs within controlled limits. |
| Continuous integration and candidate production | GitHub Actions | Run versioned workflows that build and package candidates and support repeatable attempts. |
| Robotic process automation (RPA) | UiPath | Automate repetitive, authorized user-interface and business-process operations, with controlled retries, exception handling and human review where needed. |
| Version attempts and preserve recovery | Git | Version artifacts and work on recoverable candidate branches or prior revisions. |
| Version attempts and preserve recovery | Docker Compose | Reproduce supported development or staging environments for controlled attempts. |
| Version attempts and preserve recovery | Restic | Protect eligible project data with authorized tested backups. |
| Implement software and web changes | Vue.js and Nuxt | Build frontend applications and web experiences. |
| Implement software and web changes | Supabase | Provide database and application backend services. |
| Implement software and web changes | WP-CLI | Perform approved WordPress administration tasks programmatically. |
| Produce campaigns and email assets | MJML | Generate responsive email markup. |
| Produce campaigns and email assets | Brevo | Build campaign assets and organize eligible recipient segments. |
| Generate and edit visual or video assets | Figma | Produce reviewed visual assets and creative variants. |
| Generate and edit visual or video assets | ComfyUI | Build repeatable image or video asset generation workflows. |
| Generate and edit visual or video assets | FFmpeg | Transform and assemble media assets. |
| Collect research evidence | Zotero | Collect source metadata and organize research references. |
| Collect research evidence | Public records and primary documents | Collect lawful, authorized source material and provenance. |
| Prototype a service change | Service-flow prototype and pilot | Try a controlled alternative work sequence using a bounded pilot and preserve the previous workflow. |

### R — Review

```mermaid
flowchart TD
    C["Versioned candidate"] --> V["Evaluate mandatory criteria"]
    P["Prescription: target and invariants"] --> V
    E["Evidence: tests, measurements, human review, simulation"] --> V
    V --> F{"Any mandatory failure?"}
    F -->|Yes| FAIL["FAIL + linked findings"]
    F -->|No| Q{"Sufficient evidence for all criteria?"}
    Q -->|Yes| PASS["PASS + evidence"]
    Q -->|No| INC["INCONCLUSIVE + evidence gaps"]
    FAIL --> A["Application"]
    PASS --> A
    INC --> A
```

**Philosophy:** Review is the guardian of Prescription.

**Responsibility:** Evaluate the candidate against State B, the mandatory acceptance criteria and protected State A invariants.

Record expected behavior, observed result, evaluation method, evidence, candidate version, evaluator and verdict. Tests, human approval, structured audience research and AI-assisted assessments may all be appropriate, depending on risk and the criterion.

| Verdict | Meaning |
| --- | --- |
| **PASS** | All mandatory acceptance criteria and invariants have sufficient passing evidence. |
| **FAIL** | At least one mandatory criterion or invariant is not satisfied. |
| **INCONCLUSIVE** | Evidence is missing, insufficient or ambiguous, with no established mandatory failure. |

Review evaluates; it does not make an unapproved candidate effective.

**Output:** An evidence-linked verdict and actionable findings.

*Example tools:* Vitest, Playwright, k6, Lighthouse, SurveyMonkey, rubric-based evaluation, GA4 DebugView.

**Select the evaluation method from the prescription:**

| Evidence type | Question | Example |
| --- | --- | --- |
| Deterministic | Does the candidate satisfy an explicit rule or expected behavior? | Playwright: the reservation confirmation flow succeeds. |
| Quantitative | Does a measured indicator meet the threshold? | k6: prescribed latency under a controlled load. |
| Perceptual (human panel) | Do target users prefer or understand the candidate? | Pollfish or PickFu: compare two logo variants among a defined target audience. |
| Usability (observed task) | Can intended users complete a specified task effectively? | Maze or UserTesting: measure reservation task completion and investigate friction. |
| Controlled outcome experiment | Does the proposed change improve the outcome relative to a control? | GrowthBook, VWO or a native split test: compare registration conversion and protected guardrails. |
| Factual and provenance | Are claims adequately corroborated? | Fact Check Explorer, primary sources and independent verification. |
| Agent-based simulation | How could agents interact or respond under explicitly modeled conditions? | MiroFish or OASIS: explore simulated audience reactions; Mesa: model service-flow behaviors. |
| AI-assisted | Does an evaluator provide useful evidence against a calibrated rubric? | promptfoo, LangSmith or DeepEval: score candidate outputs and review uncertain cases. |

For a logo preference study, establish the target audience, sample size, comparison method, minimum acceptable preference and protected brand properties during Prescription. Collect responses in Review with an appropriate panel tool; do not treat audience preference as proof of future sales. For live experiments, preauthorize the bounded pilot separately, then evaluate its evidence before broader Application.

**Agent-based simulation:** MiroFish can use configured AI personas and a simulated social environment to explore possible outcomes. Its [maintainer FAQ](https://github.com/666ghj/MiroFish/issues/726) identifies [OASIS](https://github.com/camel-ai/oasis) as the multi-agent environment; Mesa is a more general agent-based modeling library for representing explicit rules and interactions. In Review, simulation can help screen variants, explore scenarios and identify possible risks before a real-world pilot. For example, model potential reactions to two new brand identities with MiroFish, compare the simulated themes against the prescribed design rubric, and then validate the selected candidate using a real audience study when required. For retail, simulate the queue and service rules using Mesa, then verify the result through measured operational trials.

Document simulation assumptions, persona sampling, model and prompt versions, scenario conditions, evaluation method, repeated runs and known biases. Synthetic agents are not independent human respondents: simulation results are conditional on the model, not verified market responses or proof of future behavior. A simulation may satisfy an explicitly prescribed model-based criterion; it cannot substitute for required real-world evidence. A test tool produces evidence; the Review gate interprets that evidence against the prescription. Unknown or conflicting evidence must not be silently promoted to PASS.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Functional and API testing | Vitest | Check executable behavior against defined expected results. |
| Functional and API testing | Bruno | Execute API requests and assertions. |
| Functional and API testing | Playwright | Check browser workflows and observable user interactions. |
| Unit and integration testing | pytest | Run Python tests against defined expected results. |
| Unit and integration testing | JUnit | Run JVM tests to validate prescribed behavior. |
| API testing | Postman | Execute API test collections and response assertions. |
| Contract testing | Pact | Check agreement between API consumers and providers. |
| Browser end-to-end testing | Cypress | Verify browser-based application flows and assertions. |
| Mobile end-to-end testing | Appium | Automate supported mobile user-interface tests. |
| Cross-device compatibility | BrowserStack | Execute supported tests across device and operating-system combinations. |
| Visual regression | Percy | Compare visual snapshots with an approved reference. |
| Performance and accessibility testing | k6 | Evaluate controlled load and latency thresholds. |
| Performance and accessibility testing | Lighthouse | Audit web quality under a defined testing configuration. |
| Performance and accessibility testing | axe-core | Identify automated accessibility rule violations; supplement with human checks. |
| Performance and load testing | Apache JMeter | Measure behavior under configured test loads and compare performance to thresholds. |
| Accessibility testing | WAVE | Identify accessibility findings for further evaluation; supplement with manual accessibility review. |
| Code and security verification | SonarQube | Collect configured code-quality and security findings. |
| Code and security verification | Trivy | Scan authorized artifacts for configured vulnerability and misconfiguration findings. |
| Code and security verification | WPScan | Run permitted WordPress security assessments within authorized scope. |
| Static application security testing | Checkmarx | Identify potential source-code security weaknesses against the prescribed rules. |
| Static application security testing | Semgrep | Check source code against configured patterns and policies. |
| Dynamic application security testing | ZAP | Evaluate an authorized test application for supported dynamic security findings. |
| Email and conversion tracking | Mailpit | Capture test emails in a controlled environment. |
| Email and conversion tracking | Litmus | Review campaign rendering and email quality. |
| Email rendering and quality testing | Email on Acid / Mailgun Inspect | Preview email rendering and inspect campaign quality before an authorized send. |
| Email and conversion tracking | Tag Assistant | Inspect tags and event behavior during authorized test sessions. |
| Email and conversion tracking | GA4 DebugView | Inspect collected test events and parameters under the configured privacy policy. |
| Email and conversion tracking | UTM URL schema and link tests | Verify required parameters, redirect behavior and naming conventions without leaking personal data. |
| Audience perception and human judgment | SurveyMonkey | Run structured questionnaires and audience preference checks. |
| Audience perception and human judgment | Pollfish | Collect targeted consumer survey responses under a defined study protocol. |
| Creative preference and concept testing | PickFu | Compare design, logo, naming or creative alternatives through structured preference polls. |
| Creative preference and comprehension testing | Lyssna | Run preference and five-second tests to assess first impressions and comprehension. |
| UX and prototype testing | Maze | Evaluate candidate prototypes using task completion, misclicks and other usability measurements. |
| UX and real-user testing | UserTesting | Collect observed task execution and participant feedback using a defined research protocol. |
| Audience perception and human judgment | Prolific | Recruit participants for structured evaluation studies. |
| Audience perception and human judgment | Independent reviewer or panel | Evaluate ambiguous or subjective criteria using disclosed rubrics. |
| Controlled outcome experimentation | GrowthBook | Compare controlled variants against predefined outcome and guardrail metrics. |
| Controlled outcome experimentation | VWO | Run website experiments to evaluate changes against prescribed outcome criteria. |
| Controlled campaign experimentation | Platform-native split tests | Compare approved email or advertising variants under a defined experiment protocol and budget. |
| Media and factual verification | FFprobe | Inspect output media properties against technical requirements. |
| Media and factual verification | Whisper | Generate transcript evidence for comparison; human review may be necessary. |
| Media quality testing | VMAF | Compare candidate video quality to a suitable reference; does not establish semantic or creative quality. |
| Visual source verification | Google Lens | Locate visually similar images as provenance leads requiring corroboration. |
| Media and factual verification | InVID-WeVerify verification plugin | Support media verification; corroborate results independently. |
| Media and factual verification | Google Fact Check Explorer | Find existing fact-check reports as evidence leads, not proof by itself. |
| AI-assisted evaluation and quantitative evidence | promptfoo | Run configured AI evaluation workflows; calibrate assessors and review uncertainty. |
| AI-assisted evaluation and quantitative evidence | LangSmith | Capture evaluation and trace evidence for configured AI workflows. |
| AI and agent evaluation | DeepEval | Evaluate configured LLM and agent behavior against test cases and criteria; calibrate automated judgments. |
| AI multi-agent social simulation | MiroFish | Explore simulated outcomes and hypothetical audience reactions using configured agent personas and a social environment. Treat outputs as model-dependent evidence. |
| AI multi-agent social simulation | OASIS (CAMEL-AI) | Model social interactions, information diffusion and group dynamics with LLM agents. |
| Agent-based service simulation | Mesa | Model service-flow behaviors using explicit agent rules and interactions. |

### A — Application

```mermaid
flowchart TD
    R["Review verdict + evidence"] --> A{"Route decision"}
    A -->|FAIL| F["Send corrective findings"]
    F --> I["Iteration"]
    A -->|INCONCLUSIVE| Q["Request missing evidence"]
    Q --> RV["Re-evaluate in Review"]
    Q -->|Candidate changes| I
    A -->|PASS| U["Check authorization"]
    U -->|Authorized| D["Apply approved candidate"]
    U -->|Not authorized| H["Hold"]
    D --> V{"Effective state verified?"}
    V -->|Yes| L["Lookout"]
    V -->|No| B["Execute authorized recovery or escalate"]
```

**Philosophy:** Evaluation must lead to the appropriate action.

**Responsibility:** Receive and act on the Review verdict.

- On **FAIL**, prevent release; return the failed criteria and correction instructions to Iteration.
- On **INCONCLUSIVE**, prevent release; request evidence or clarification. Return to Iteration if new evidence requires a modified candidate.
- On **PASS**, apply the exact approved candidate with the required authorization and verify that the intended change took effect.

A failed deployment is not a successful application. Use authorized recovery when appropriate. Keep the original verdict and any separately authorized exception visible.

**Output:** A recorded application decision, correction request, evidence request or verified effective result.

*Example tools:* GitLab CI/CD, GitHub Actions, n8n, deployment checklists, Brevo, WordPress publishing workflows.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Route decisions and corrective tasks | n8n | Route structured Review outcomes to correction missions, evidence requests or authorized apply actions. |
| Route decisions and corrective tasks | Temporal | Coordinate durable, recoverable decision-handling workflows where appropriate. |
| Route decisions and corrective tasks | GitHub Issues | Create criteria-linked correction tasks for failed candidates or missing evidence. |
| Route decisions and corrective tasks | ACROM | Candidate implementation for acting on supervised Review decisions. |
| Deploy approved software and websites | GitHub Actions | Automate approved release workflows and environment controls. |
| Deploy approved software and websites | GitLab CI/CD | Route authorized workflow decisions and apply approved builds or release jobs with verification. |
| Deploy approved software and websites | Vercel | Deploy supported web applications to a target environment. |
| Deploy approved software and websites | WP-CLI | Apply approved release and administrative changes. |
| Distribute approved campaigns | Brevo | Schedule or deliver approved campaigns to eligible contacts. |
| Distribute approved campaigns | Google Ads | Activate approved campaigns under explicit spending controls. |
| Distribute approved campaigns | Meta Ads Manager | Activate approved ad campaigns under explicit spending controls. |
| Publish approved content | Buffer | Schedule approved content for supported channels and permissions. |
| Publish approved content | Meta Business Suite | Publish or schedule eligible content using authorized accounts. |
| Publish approved content | Ghost | Publish reviewed articles or reports with evidence references. |
| Verify rollout and prepare restoration | Review decision table and release checklist | Apply PASS/FAIL/INCONCLUSIVE routing under recorded authority. |
| Verify rollout and prepare restoration | UpdraftPlus | Manage backups and restoration within the approved deployment plan. |
| Verify rollout and prepare restoration | Controlled service rollout and verification checklist | Adopt an approved work sequence, confirm effective use and prepare restoration if needed. |

### L — Lookout

```mermaid
flowchart TD
    A["Effective product or service"] --> T["Technical telemetry"]
    A --> B["Business outcomes and analytics"]
    A --> UX["User behavior and experience"]
    A --> U["User feedback"]
    X["External environment"] --> W["Watch and research"]
    T --> L["Collect and interpret observations"]
    B --> L
    UX --> L
    U --> L
    W --> L
    P["Monitoring policy and thresholds"] --> L
    L -->|Significant signal| E["Evolution"]
    L -->|Routine observation| M["Continue monitoring"]
```

**Philosophy:** A system cannot adapt effectively to what it cannot observe.

**Responsibility:** Observe the effective product, service, process, outcomes and relevant environment. Detect deviations, failures, opportunities and emerging user needs through technical telemetry, analytics, surveys, support tickets or external intelligence.

Define useful signals, baselines, observation windows and alert thresholds rather than collecting data without an operational purpose.

**Output:** Observations and signals suitable for qualification by Evolution.

*Example tools:* Grafana, Prometheus, Sentry, Matomo, GA4, YouTube Studio, customer feedback forms.

**Complementary sources of evidence:** Technical observability (for example Datadog, Grafana or Sentry) asks whether the service is healthy and responsive. Web and product analytics (for example GA4, Matomo, Plausible, Mixpanel or PostHog) observe intended outcomes and funnels. Behavior and experience analytics (for example Clarity, Hotjar / Contentsquare or Mouseflow) suggest where users hesitate. Direct feedback and external monitoring capture reports and emerging needs. Correlate signals before qualifying a new Trigger; none alone proves causation.

Use session recordings and analytics only with appropriate privacy controls, sensitive-field masking, data minimization, access controls and consent where required. Do not retain unnecessary sensitive information.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Technical observability and alerts | OpenTelemetry | Instrument and export supported telemetry from workflows and software. |
| Technical observability and alerts | Prometheus | Collect configured time-series metrics and evaluate meaningful conditions. |
| Technical observability and alerts | Grafana | Visualize configured operational metrics and trends. |
| Technical observability and alerts | Sentry | Observe configured application errors and performance signals. |
| Technical observability and alerts | Uptime Kuma | Observe availability of approved service endpoints. |
| Technical observability and alerts | Grafana Alerting | Detect configured alert conditions and route signals for qualification. |
| Technical observability and alerts | Datadog | Correlate application traces, logs, metrics and real-user telemetry to investigate operational failures and performance degradation. |
| Technical observability and alerts | New Relic | Monitor application performance and investigate technical health signals. |
| Acquisition, conversion and website analytics | Google Analytics 4 | Observe configured acquisition and conversion events subject to measurement limitations. |
| Acquisition, conversion and website analytics | Matomo | Measure instrumented site behavior and defined conversion events. |
| Acquisition, conversion and website analytics | Google Search Console | Review search visibility and search-related outcomes. |
| Acquisition, conversion and website analytics | Plausible Analytics | Observe essential website traffic and outcome metrics using a lightweight analytics approach. |
| Product analytics | Mixpanel | Analyze product usage through event-based funnels, cohorts and retention. |
| Product analytics | PostHog | Explore product events and user journeys; combine quantitative signals with session replay where appropriate. |
| User experience and behavior analytics | Microsoft Clarity | Observe navigation, click and scroll patterns, heatmaps and session recordings to identify possible usability friction. |
| User experience and behavior analytics | Hotjar / Contentsquare | Use heatmaps, session recordings and feedback to investigate digital experience and conversion barriers. |
| User experience and behavior analytics | Mouseflow | Review interaction recordings, heatmaps and form behavior to identify possible sources of abandonment. |
| Email and advertising performance | Brevo | Review available delivery, engagement and campaign metrics. |
| Email and advertising performance | Google Ads | Review measured costs, ad outcomes and configured conversions. |
| Email and advertising performance | Meta Ads Manager | Review campaign outcomes and costs with attribution limitations. |
| Video and social media outcomes | YouTube Studio | Review available channel and video performance indicators. |
| Video and social media outcomes | TikTok Analytics | Review available video performance within the authorized account. |
| Video and social media outcomes | Instagram Insights | Review available account and content metrics. |
| Feedback and audience follow-up | Typeform | Collect structured user or customer feedback and observations. |
| Feedback and audience follow-up | Canny | Monitor recurring feature requests and product feedback. |
| Feedback and audience follow-up | Pollfish | Measure post-release perceptions using a defined sample. |
| Business measurement and reporting | Looker Studio | Visualize configured business and operational datasets. |
| Business measurement and reporting | Queue time and service throughput reporting | Observe wait time, throughput, demand, satisfaction and costs over defined periods. |
| Public information monitoring | Feedly | Follow selected public sources for updates or corrections. |
| Public information monitoring | Google Alerts | Follow selected public topics and collect relevant signals for corroboration. |

### E — Evolution

```mermaid
flowchart TD
    L["Lookout signal"] --> E["Qualify: relevance, evidence, impact"]
    E --> D{"Disposition"}
    D -->|Insufficient evidence| W["Investigate or monitor"]
    D -->|No change justified| HOLD["Record and defer"]
    D -->|Prepared response authorized| REC["Recover or adapt within policy"]
    D -->|Durable change justified| T["New System Trigger"]
    T --> S["Specification: next cycle"]
    REC --> W
    HOLD --> W
    W --> L
```

**Philosophy:** Adaptation depends on timely information and preparedness.

**Responsibility:** Qualify signals, assess impact and uncertainty, prioritize responses, and initiate a new cycle when change is justified.

Use preauthorized recovery actions when needed, such as a tested rollback or resource-scaling policy. Do not quietly change durable requirements or bypass Review. Small or unsupported signals may be deferred, investigated or monitored instead.

Where a new measurement is available, the observed state becomes the next baseline. Keep the previously approved state as a reference. If evidence is insufficient, make the uncertainty explicit.

**Output:** A recorded adaptation decision, recovery action, or qualified Trigger for a new Specification.

*Example tools:* Incident runbooks, GitHub Issues, Grafana Alerting, n8n, experiment backlogs.


#### Tools and solutions

| Capability | Tool or solution | Concrete role |
| --- | --- | --- |
| Qualify and prioritize new work | GitHub Issues | Turn observations into traceable follow-up work. |
| Qualify and prioritize new work | Notion | Record decisions, evidence and next experiments. |
| Qualify and prioritize new work | Signal deduplication and prioritization queue | Group related observations, assess significance, assign a disposition and create qualified triggers. |
| Compare outcomes and design follow-up experiments | Jupyter | Compare iterations and investigate evidence before changing the harness. |
| Compare outcomes and design follow-up experiments | GrowthBook | Organize experiments using configured feature and outcome instrumentation. |
| Compare outcomes and design follow-up experiments | Platform-native split tests | Prefer randomized comparisons where supported and appropriate. |
| Coordinate governed production-system learning | Git | Version policies, templates and reusable harness changes. |
| Coordinate governed production-system learning | ACROM | Candidate implementation for signal qualification, next-cycle triggers and governed production-system improvements. |
| Coordinate governed production-system learning | Retrospective and corrective-action record | Document lessons, assign owners and qualify proposed process changes. |
| Handle prepared recovery and resilience | Authorized incident runbook / Grafana alert routing | Evaluate significant alerts and invoke preauthorized recovery through a separately qualified workflow. |
| Handle prepared recovery and resilience | Restic and verified restoration procedure | Recover eligible data only under a tested, authorized recovery policy. |
| Handle prepared recovery and resilience | OpenTofu and preapproved infrastructure plan | Implement separately reviewed infrastructure changes or authorized prepared responses. |
| Adapt physical service operations | Capacity planning and response runbook | Decide whether to activate prepared staffing or service-flow responses or initiate a new experiment. |
| Adapt physical service operations | Issue prioritization and decision record | Record accept, defer, monitor, recover or new-cycle dispositions with evidence and responsible owner. |

## 4. The two feedback loops

- **Conformity loop:** Iteration → Review → Application → Iteration when correction is required.
- **Evolution loop:** Application → Lookout → Evolution → Trigger → Specification.

The first prevents unauthorized or unsupported changes from being accepted. The second keeps the effective system responsive to real outcomes and changing conditions.

## 5. Example toolchains by domain

These are illustrative combinations. They show how the same responsibilities can be fulfilled with different capabilities; they are not integration recipes. See the [tool catalogue](TOOL_CATALOGUE.md) for the concrete role of each candidate.

| Domain | Specification | Prescription | Iteration | Review | Application | Lookout | Evolution |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Software engineering | GitHub Issues | OpenAPI, JSON Schema | Git, Docker Compose, GitLab CI/CD or GitHub Actions | Vitest, Bruno, Playwright, k6, Checkmarx | GitLab CI/CD or GitHub Actions | Datadog or Grafana, Sentry | Incident runbook, GitHub Issues |
| WordPress | Search Console | Backup policy, performance baseline | WP-CLI, staging | Lighthouse, Playwright | WP-CLI | Uptime Kuma, Matomo, Clarity | Maintenance backlog |
| Branding | Pollfish | Figma brand guidelines | Figma, ComfyUI | MiroFish (exploration), Pollfish, PickFu, Lyssna, SurveyMonkey | Approval checklist | Pollfish follow-up | Brand experiment backlog |
| Email marketing | Typeform | UTM convention, KPI baseline | MJML, n8n, Brevo | Mailpit, Email on Acid / Mailgun Inspect, Tag Assistant, controlled trial | Brevo | GA4, Looker Studio, Clarity | Split tests, Notion |
| AI video | Audience interviews | Style and rights register | ComfyUI, FFmpeg | FFprobe, Whisper, human rubric | Buffer | TikTok Analytics, YouTube Studio | Editorial experiment backlog |
| Traffic management | Search Console | UTM policy, budget and KPI limits | Figma, campaign drafts | Tag Assistant, VWO or controlled conversion tests | Ads Manager | GA4, Google Ads reporting, Hotjar / Contentsquare | GrowthBook or platform split tests |
| Retail | Customer feedback forms | State and invariant register | Controlled service pilot, UiPath for eligible repetitive digital tasks | Time study, regression checklist | Rollout checklist | Queue metrics, Looker Studio | Capacity plan, response runbook |
| Research / OSINT | Research question, Notion | Source and provenance policy | Zotero | Fact Check Explorer, independent corroboration | Ghost, editorial approval | Feedly, public updates | Corrective-action record |

## 6. Worked example — Email marketing

The following example is illustrative. All numbers are hypothetical; they are not results of a completed campaign.

| Stage | Example |
| --- | --- |
| Specification | A training team wants to obtain more qualified registrations from its existing email campaign. |
| Prescription | State A: 2% registration conversion. State B: at least 3.5%. Protect consent and opt-out controls, brand rules and an approved budget. Define attribution, comparison groups, sample size and a seven-day observation window. |
| Iteration | Prepare a candidate campaign and validate the content, landing page, tracking setup and sending configuration in a controlled environment. |
| Review | Verify links, UTM parameters, conversion event, opt-out and consent rules. Evaluate the campaign hypothesis with the agreed controlled trial. If evidence is missing or the target is not met, refuse approval. |
| Application | Route failed findings back for correction, or approve and roll out the exact candidate when mandatory criteria pass. Verify the effective configuration. |
| Lookout | Monitor qualified registrations, conversion rate, complaints, delivery metrics and costs after rollout. |
| Evolution | If the conversion rate deteriorates to 2.6%, qualify the signal. Start a new cycle using the observed 2.6% as the current baseline and the previously validated outcome as a reference. |

**Tracking:** Prescribe the UTM naming convention and conversion attribution method in Prescription. Verify them in Review (e.g. Tag Assistant or GA4 DebugView), then monitor the resulting metrics in Lookout. UTM parameters alone do not prove that the campaign caused an improvement.

*Possible tools:* Brevo, Mailpit, n8n, Matomo, GA4 and Looker Studio. These are illustrative candidates, not required dependencies or integrations.

## 7. Applicability and experimentation

SPIRALE can be explored in software, webmastering, branding, email marketing, AI video production, traffic management, retail and research.

For each real case study, document:

- Trigger and context.
- Baseline, target and invariants.
- Tools, methods and controlled attempts.
- Evidence, failures and Review verdicts.
- Application and measured outcomes.
- Lookout observations and Evolution decisions.
- Time, manual effort, cost, limitations and lessons.

Evaluate SPIRALE itself against the prior workflow, where possible. Automation should deliver a justified benefit without concealing risk, added maintenance or worse outcomes. Publish negative and inconclusive results as well as successes.

The [interactive SPIRALE field guide](https://chahmeldine.github.io/Spirale-framework/) demonstrates the cycle with seven fictional scenarios. It illustrates decisions and feedback routes; it is not empirical validation.

## 8. Ecosystem

- **EnginOps:** the philosophy and manifesto, maintained separately.
- **SPIRALE:** this framework, with stage resources, a [candidate tool catalogue](TOOL_CATALOGUE.md), domain toolchains and documented experiments as these are developed.

No particular product, vendor or agent architecture is required.

## 9. Stage resources

Each stage has a reusable template. The [interactive field guide](https://chahmeldine.github.io/Spirale-framework/) shows the process, a checklist and scenario-specific tool examples. The [site catalogue](https://chahmeldine.github.io/Spirale-framework/catalogue.html) and [repository catalogue](TOOL_CATALOGUE.md) explain candidate tools by capability and concrete role.

| Stage | Resource |
| --- | --- |
| Specification | [Trigger brief](resources/specification.md) |
| Prescription | [Acceptance contract](resources/prescription.md) |
| Iteration | [Candidate log](resources/iteration.md) |
| Review | [Evidence and verdict](resources/review.md) |
| Application | [Decision and effective result](resources/application.md) |
| Lookout | [Observation plan and log](resources/lookout.md) |
| Evolution | [Signal qualification and adaptation](resources/evolution.md) |

**Specify the need. Prescribe the outcome. Iterate the candidate. Review the evidence. Apply the decision. Observe the result. Evolve the system.**

