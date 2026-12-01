# MediConnect AI — proposed pages and journeys

## First version
A welcoming, clickable demonstration of post-discharge support for South African patients and healthcare staff. All people, enquiries and recovery content will be fictional. No real sign-in, medical advice or hospital connection will be enabled.

## Page structure

| Page | What people see and do |
| --- | --- |
| **Welcome** (`/`) | MediConnect AI, “Better Recovery. Connected Care.”, a short service explanation, and prominent **Patient Login** and **Healthcare Staff Login** options. |
| **Patient login** (`/patient/login`) | A clearly labelled demonstration entry screen leading to a fictional patient account; no real credentials collected. |
| **Patient dashboard** (`/patient`) | A greeting, recovery-information shortcuts, contact options, and a summary of enquiry statuses. |
| **Patient chat** (`/patient/chat`) | A friendly conversation screen with suggested questions and scripted demonstration replies. Clinical questions direct patients to staff; emergency guidance appears immediately. |
| **Recovery information** (`/patient/recovery`) | Clearly organised fictional discharge information and general recovery topics. Sample content is labelled as demonstration material, not actually facility-approved guidance. |
| **Contact healthcare staff** (`/patient/contact`) | A simple enquiry form with a topic and message. Submitting creates a demonstration enquiry, with confirmation and a reference. |
| **Patient enquiries** (`/patient/enquiries`) | The fictional patient’s enquiries, statuses, and available staff replies; each enquiry opens its details. |
| **Patient enquiry details** (`/patient/enquiries/$id`) | The selected enquiry’s message, status and reply history. |
| **Staff login** (`/staff/login`) | A separate, clearly labelled demonstration entry screen for a fictional staff account. |
| **Staff dashboard** (`/staff`) | An overview of pending, in-progress and resolved enquiries, plus recent enquiries. |
| **Staff enquiries** (`/staff/enquiries`) | A readable enquiry list with status filters and links to individual enquiries. |
| **Staff enquiry details** (`/staff/enquiries/$id`) | The patient’s fictional enquiry, conversation history, a response field, and controls for **Pending**, **In progress** and **Resolved**. |

Patient pages share a simple patient navigation; staff pages share a separate staff navigation. Both offer a way back to the welcome page and to exit the demonstration.

## Patient journey
1. Open the welcome page and choose **Patient Login**.
2. Enter the clearly labelled patient demonstration and see the dashboard.
3. Read sample recovery information or open the chat.
4. If a question needs clinical judgement, use **Contact healthcare staff**.
5. Submit an enquiry and see its confirmation and status in **My enquiries**.
6. Open the enquiry later in the same demonstration session to read the staff reply.

Emergency instructions must appear immediately, without waiting for a chat reply or a staff response. For South Africa, show **Call 112 from a mobile phone or 10177 for an ambulance**, with guidance to seek immediate emergency help.

## Staff journey
1. Choose **Healthcare Staff Login** from the welcome page.
2. Enter the staff demonstration and review the dashboard.
3. Open incoming enquiries and filter by status.
4. Open an enquiry, read the conversation, and write a demonstration response.
5. Update the enquiry to **Pending**, **In progress** or **Resolved**.
6. Switch to the patient demonstration to see the same reply and updated status.

## Look and accessibility
- Sophisticated purple for primary actions, white for clear reading areas, and warm orange for welcoming accents.
- Readable typography, large labelled controls, clear focus states and comfortable contrast.
- Simple everyday language and uncluttered pages, including on phones.
- A relevant welcoming healthcare image on the public welcome page, with the two entry choices easy to find.
- Prominent demonstration labelling; no suggestion that this replaces a healthcare professional.

## Safety boundaries
- No diagnoses, medication prescriptions, or independent reassurance that symptoms are harmless.
- Scripted chat only: no live AI or unreviewed medical generation in this version.
- Clinical questions direct patients to appropriate healthcare professionals.
- Fictional sample information is explicitly distinguished from future facility-approved material.
- Urgent concerns receive immediate emergency instructions, not merely an enquiry submission.
- No real patient information or credentials should be entered.

## Technical scope
- Use separate pages with shared patient/staff navigation and page-specific titles and descriptions.
- Keep fictional enquiries and replies in shared, temporary demonstration state so the patient-to-staff journey is clickable within the same browser session. Refreshing resets the demonstration; nothing is sent to a facility or stored remotely.
- Add focused tests for emergency guidance, clinical-question handoff and enquiry status updates.
- Check the patient enquiry → staff reply → patient read-back journey, plus phone and desktop layouts.
- Future real authentication, persistent storage and role-based restrictions are not implemented or claimed in this version.

## Explicitly excluded
Real authentication, a database, appointment booking, payments, hospital integrations, live AI medical responses and advanced medical functionality.

## Review outcome
Approve this structure to begin building the visual demonstration, or request changes to the pages or journeys first.
