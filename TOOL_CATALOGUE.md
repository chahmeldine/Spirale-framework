# SPIRALE — Candidate tools and solutions

This catalogue accompanies the [v0.3.0-draft framework](README.md). Choose a capability before choosing a product. Examples are not mandatory, tested integrations or claims about current pricing, compatibility or availability. ACROM is a candidate reference implementation, not a dependency. A tool can serve more than one stage with a different role.

## S — Specification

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

## P — Prescription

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

## I — Iteration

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

## R — Review

Select tools according to the evidence method fixed in Prescription. A tool produces evidence; the Review gate interprets it.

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

## A — Application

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

## L — Lookout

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

Observe configured signals with appropriate privacy controls, data minimization, access controls and consent where required. Correlation is a lead for investigation, not proof of cause.

## E — Evolution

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

