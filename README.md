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

Each stage has a distinct responsibility, a process diagram, an expected output and a [catalogue of candidate tools and solutions](TOOL_CATALOGUE.md).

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

