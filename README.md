# MediConnect AI

**Connecting Patients. Empowering Healthcare.**

A responsive fictional patient-support demonstration for **Metro General Hospital**, prepared for CAPACITI Week 2. The existing TanStack Start application has been extended, not rebuilt.

## Safety and scope

Metro General Hospital and all accounts, consultation records and replies are fictional. Never enter real patient information, real IDs or real passwords. The care assistant is **scripted, not live AI**. It does not diagnose, prescribe, assess severity or make clinical decisions. Fictional consultation content requires clinical review before real-world use. Emergency concerns immediately show South African instructions: call **112** from a mobile or **10177** for an ambulance; do not wait for staff replies.

## Start the live demonstration

1. Open `/` signed out. Open **Patient onboarding & QR card** (`/onboarding`). Print the information card using its button.
2. Choose **Create Patient Account**. Enter Peter Williams (or any invented name), reference **MC-PAT-001**, fictional ID **0000000000000**, fictional phone **0700000001**, a demonstration password of at least 8 characters and **Outpatient consultation patient**.
3. Show rejection of OTP **000000**, then enter **123456**. No real SMS or email is sent.
4. Log in independently using the registered phone and password. No patient is automatically logged in.
5. Open Care assistant, start a new conversation and ask “What does my abdominal pain consultation say?” The MC-PAT-001 fictional record states abdominal pain assessment, no procedure required at that consultation, and directs individual monitoring questions to the treating team.
6. Ask “Can someone help explain my recovery documents?” Select **Recovery information**, then **Speak to a Healthcare Professional**. The enquiry routes to **Discharge Coordination**.
7. Reopen it from **My Conversations**, then log out.
8. Open `/staff/login`, log in as Sarah, open the incoming enquiry, write a fictional response and select **Resolved**. Save.
9. Log out and log in as the patient. Reopen My Conversations or My enquiries to read the original question, assistant response, queue, timestamped staff reply and updated status. Refresh to demonstrate persistence.

## Pre-authorised fictional staff

All use demonstration password **DemoCare123!**. These are public demo credentials, not real credentials.

| Name           | Email              | Department                  |
| -------------- | ------------------ | --------------------------- |
| Sarah Johnson  | sarah@example.com  | Discharge Coordination      |
| Lily Adams     | lily@example.com   | Patient Support / Reception |
| Daniel Mokoena | daniel@example.com | Nursing / Clinical Team     |
| Amina Patel    | amina@example.com  | Pharmacy / Prescriber Team  |

Staff only see enquiries in their department. Medication questions route to Pharmacy / Prescriber Team; clinical concerns to Nursing / Clinical Team; recovery/discharge to Discharge Coordination; general assistance and appointments to Patient Support / Reception. These are administrative routing categories, not autonomous triage.

## Persistence and limitations

The schema-validated, versioned browser store retains accounts, salted PBKDF2 password hashes, patient details, sessions, conversations, enquiries and dated replies after refresh and logout. Data is **only in the same browser and origin**: a phone and a laptop do not share data. Demonstrate patient and staff roles in one browser, logging out between them. A QR scan opens the public browser app, but histories created on that phone remain on that phone.

Provider reads and writes check verified roles, patient ownership and staff departments. **Client-side guards and browser storage are not production security and can be tampered with.** A production service requires server-enforced access, secure identity verification, clinical governance, auditing and POPIA review. No external database, SMS, email or live AI was added.

Reset is available under **Demonstration reset** on `/onboarding`; it confirms deletion of all fictional data and restores authorised staff accounts.

## Pages

- `/`: public welcome.
- `/onboarding`: tutorial and printable QR card.
- `/governance`: safety, governance and privacy boundaries.
- `/patient/register`, `/patient/verify`, `/patient/login`: independent patient onboarding.
- `/patient`: personalised dashboard and first-visit tutorial.
- `/patient/chat`, `/patient/conversations`: create and list saved conversations.
- `/patient/conversations/:id`: reopen a route-specific conversation and linked staff replies.
- `/patient/recovery`: fictional consultation and recovery documents.
- `/patient/contact`: direct enquiry submission.
- `/patient/enquiries`, `/patient/enquiries/:id`: patient-owned enquiries and replies.
- `/staff/login`, `/staff`, `/staff/enquiries`, `/staff/enquiries/:id`: separate staff journey and departmental inbox.

The exact uploaded logo is CDN-served from its asset pointer; its proportions are preserved and the browser icon is a padded square derivative. The QR destination is configured in `src/lib/public-link.ts`.

## Deployment and repository

Assigned public address: https://screenshot-to-spark-6475.lovable.app. Publishing and external reachability must be confirmed separately; an assigned address is not proof of deployment. Connect or check a GitHub repository in Lovable **Project settings → Git**; repository connection cannot be confirmed from this checkout.

## Development

```sh
bun install
bun run dev
bun run lint
bunx vitest run --maxWorkers=2
```

TanStack Start file routes, React 19, Tailwind v4, Zod validation and qrcode.react. The `build` script is available for normal deployment; Lovable runs its checks automatically. See `IMPLEMENTATION_REPORT.md` for tested results and limitations.
