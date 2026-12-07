# ElderCare & Longevity Tech

A starting point for exploring technology that helps people age with greater health, independence, and confidence.

## Opportunity

Population aging is increasing demand for accessible, coordinated care. In India, a growing middle class is also spending more on health, creating room for services that combine trusted care with practical technology.

> The demographic figures in the originating opportunity statement are working assumptions. Add dated, sourced evidence before using them in external materials.

## Product directions

- **Remote health monitoring** — help people and care teams track relevant health signals between visits.
- **AI-assisted home-care coordination** — organize schedules, care tasks, and updates among older adults, families, and care providers.
- **Diagnostic wearables** — explore convenient, clinically validated ways to capture useful health measurements.
- **Personalized longevity services** — coordinate prevention-focused assessments and care plans with qualified clinicians.

## Product principles

1. Keep older adults in control, with clear consent and accessible experiences.
2. Design for caregivers and clinicians as partners, not as replacements for human care.
3. Protect sensitive health data and explain how it is used.
4. Validate clinical claims and workflows with qualified professionals.
5. Build for affordability, language diversity, and varied levels of digital access.

## Early questions

- Which user and care setting should the first product serve?
- What recurring task or care gap is painful enough to solve first?
- Which data is necessary, and who should be able to see it?
- What evidence and regulatory review would be needed for each clinical feature?
- How can the service work across different budgets and care arrangements?

## Prototype: Kinloop

A responsive care coordination assistant for organizing everyday routines and caregiver handoffs. It can turn a routine request into small, shareable next steps while keeping the older adult's preferences central.

The prototype includes an editable daily rhythm, a checklist, browser-local demo care-circle entries, copyable handoff messages, an optional OpenAI-backed planner, and safety redirects for a small set of urgent or clinical phrases. See [the app guide](app/README.md) for setup, features, privacy limits, and safety scope.

### Run locally

Requires Node.js 20 or later. The app has no package dependencies.

1. Copy `app/.env.example` to `app/.env`.
2. Add your API key to `OPENAI_API_KEY` in `app/.env`. Choose an API model available to your account with `OPENAI_MODEL` if needed.
3. From the `app` folder, run `npm start`.
4. Open `http://127.0.0.1:3000`.

Without an API key, the sample plan remains available in the dashboard. Real AI requests are sent from the local server to the OpenAI Responses API; the browser never receives the API key. Responses are requested with storage disabled. API use may incur charges through the configured API account.

### Scope and privacy

This is an early concept prototype, not a medical device, clinical service, or substitute for professional care. It supports routine planning only. It must not be used to diagnose, interpret symptoms, manage medications, or make treatment decisions. For possible emergencies, seek local emergency help or urgent professional care.

Do not enter names, contact details, diagnoses, medication details, or other sensitive health information. The local app does not save plans, but request text is sent to the configured AI provider when you use live AI mode. Review the provider's applicable data controls before using any real personal information.

## Contributing

Ideas, research, and prototypes are welcome. Please distinguish sourced evidence from hypotheses, and avoid sharing personal or identifiable health information in issues or pull requests.
