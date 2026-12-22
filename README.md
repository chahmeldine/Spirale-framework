# SPIRALE — The EnginOps Cycle

**From a Trigger to a verified change, and from observation to the next opportunity.**

**Status:** Proposed framework · v0.3.0-draft  
**The seven values:** Specification · Prescription · Iteration · Review · Application · Lookout · Evolution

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

### Trigger

A Trigger is the initiating event, request or observation that motivates a new cycle. There are two origins:

- **Human:** a person initiates a request, creative ambition, inquiry or observation.
- **System:** an existing process produces a signal, detects a threshold breach or initiates a change through an authorized mechanism.

A Trigger can represent an incident, request, opportunity, ambition, optimization or question. Human feedback can also be collected through Lookout and qualified by Evolution as a new system-initiated cycle.

## 3. The seven values

### S — Specification

**Philosophy:** A need must be understood before a solution is chosen.

**Responsibility:** Receive the Trigger and formalize the need in its context.

Identify the observation, context, stakeholders and desired change or question. Separate known facts from assumptions. Do not prescribe constraints, numerical acceptance thresholds or a technical solution prematurely.

**Output:** A clear, contextualized specification that can be used to establish a prescription.

*Example tools:* GitHub Issues, Notion, Jira, Typeform, structured interviews.

### P — Prescription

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

**Philosophy:** Production should be repeatable, controllable and correctable.

**Responsibility:** Implement the prescribed Delta through identifiable candidate attempts. Preserve the ability to retry, correct or return to an earlier safe state when feasible.

Use a suitable test environment, pilot, draft, branch, version or experiment. Record relevant inputs, tools, outputs and changes. Do not silently modify the prescription simply to make a candidate pass.

**Output:** A traceable candidate with evidence and instructions sufficient for Review.

*Example tools:* Git, CI pipelines, WordPress staging, Figma, n8n, ComfyUI, FFmpeg.

### R — Review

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

### A — Application

**Philosophy:** Evaluation must lead to the appropriate action.

**Responsibility:** Receive and act on the Review verdict.

- On **FAIL**, prevent release; return the failed criteria and correction instructions to Iteration.
- On **INCONCLUSIVE**, prevent release; request evidence or clarification. Return to Iteration if new evidence requires a modified candidate.
- On **PASS**, apply the exact approved candidate with the required authorization and verify that the intended change took effect.

A failed deployment is not a successful application. Use authorized recovery when appropriate. Keep the original verdict and any separately authorized exception visible.

**Output:** A recorded application decision, correction request, evidence request or verified effective result.

*Example tools:* GitLab CI/CD, GitHub Actions, n8n, deployment checklists, Brevo, WordPress publishing workflows.

### L — Lookout

**Philosophy:** A system cannot adapt effectively to what it cannot observe.

**Responsibility:** Observe the effective product, service, process, outcomes and relevant environment. Detect deviations, failures, opportunities and emerging user needs through technical telemetry, analytics, surveys, support tickets or external intelligence.

Define useful signals, baselines, observation windows and alert thresholds rather than collecting data without an operational purpose.

**Output:** Observations and signals suitable for qualification by Evolution.

*Example tools:* Grafana, Prometheus, Sentry, Matomo, GA4, YouTube Studio, customer feedback forms.

### E — Evolution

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

## 5. Worked example — Email marketing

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

## 6. Applicability and experimentation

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

## 7. Ecosystem

- **EnginOps:** the philosophy and manifesto, maintained separately.
- **SPIRALE:** this framework, with stage resources, future domain tool catalogues and documented experiments.

No particular product, vendor or agent architecture is required.

## 8. Stage resources

Each stage has a reusable template. The interactive field guide also shows a checklist and possible tools for the selected stage.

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

