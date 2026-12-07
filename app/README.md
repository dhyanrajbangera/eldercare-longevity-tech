# Kinloop

Kinloop is a small, responsive care coordination prototype. It helps organize everyday routines and caregiver handoffs while keeping the older adult's preferences in view.

## Start locally

Requirements: Node.js 20 or newer. No npm packages are required.

```powershell
Copy-Item .env.example .env
notepad .env
npm start
```

Set `OPENAI_API_KEY` in `.env` to enable generated plans. Set `OPENAI_MODEL` to a model available to your API account if needed. Keep `.env` private; it is excluded by `.gitignore`. Then open <http://127.0.0.1:3000>.

Without an API key, the demo plan still works. The API key is read only by the local Node server and is never sent to the browser. Live assistant requests go to the OpenAI Responses API with response storage disabled. API usage can incur charges.

## Features

- Responsive dashboard for desktop and mobile.
- Editable daily routine with browser-local persistence.
- Daily checklist that resets on the next local calendar day.
- Demo care circle with browser-local names; adding someone does not send an invite.
- Structured care coordination plans and a copyable message when AI is configured.
- A deterministic urgent-help response for a limited set of emergency phrases, even when the API key is absent.
- Sample plan for exploring the interaction without an API key.

## Privacy and limits

This is a concept prototype, not a medical device, clinical service, or substitute for professional care. Do not use it to diagnose, interpret symptoms, manage medication, or make treatment decisions. For possible emergencies, call your local emergency number or contact urgent professional care.

Do not put names, contact details, diagnoses, medication details, or other sensitive health information into the assistant request. Routine edits, checklist state, and demo circle names are stored in this browser's local storage. Assistant requests are sent to the API provider configured by the operator; they are not saved by this app. The prototype has no accounts, authentication, multi-user sync, production monitoring, or clinical validation.

The emergency phrase handling is a limited safeguard and cannot detect every emergency. Never rely on it to decide whether someone needs urgent care.
