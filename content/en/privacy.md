# Aktime Privacy Policy

**Last updated: December 7, 2026**

Aktime is a focus-time tracking app: Pomodoro, Timer and Stopwatch, activities, goals and statistics. This policy explains what data the app processes, why, where it is stored and what your rights are.

In short:

- **Without an account**, your activities, goals, sessions and settings stay on your phone.
- **With an account**, your Aktime usage data is backed up and synced across your devices.
- **With or without an account**, Aktime sends a **technical error report** when something does not work. **You can object to this** at any time in the app: Settings › Privacy › "Share error reports" (see sections 3.4 and 10.1).
- **With or without an account**, Aktime **measures its usage with PostHog**: a few steps and actions, most of them only once. These statistics are **linked to your account** if you have one. They are **on by default**; you can turn them off in Settings › Privacy › "Share usage statistics" (see section 3.5).
- Aktime contains **no advertising**. Your data is **never sold** or used for advertising profiling.
- You can **delete your account and all its data** at any time from within the app.

---

## 1. Who is responsible for your data

The data controller is **Gabriel Armede**, Reims (France), who publishes Aktime under the name "Aktime Studio" ("we", "us").

For any question about your data: **support@aktime.app**.

## 2. Using Aktime without an account

Aktime works fully without an account. In that case, all the data you create is stored **only on your device**, in the app's storage:

- your activities (name, icon) and their goals;
- your focus sessions (dates, times, durations, timer mode, related activity);
- timer settings and your preferences (theme, language, vibrations, notifications).

This data is not sent to us and we have no access to it. It is deleted if you uninstall the app. Depending on your phone's settings, it may also be included in the backup of your device made by Apple or Google.

However, with or without an account, Aktime sends technical error reports and usage statistics, unless you turn them off: they are described in sections 3.4 and 3.5.

## 3. Using Aktime with an account

Creating an account is optional. It lets you **back up your data** and **access it on your other devices**.

### 3.1 Account creation and sign-in

Accounts are created only with **Sign in with Apple** or **Sign in with Google**. Aktime never asks you for a password.

When you sign in, we receive from that service:

- an **account identifier**;
- your **email address**. With Apple, you can choose to hide it: we then receive a relay address created by Apple;
- your **name**, if the service provides it (Google does; Apple only if you agree to share it on your first sign-in);
- with Google, **the web address of your profile picture**. It is stored with your account's sign-in information. Aktime does not use it and does not display this picture. Apple does not send us a picture.

We never receive your Apple or Google password. These sign-ins are governed by Apple's and Google's own privacy policies.

### 3.2 Data backed up and synced

When you are signed in, the following data is sent to our servers and linked to your account:

| Category | Content |
|---|---|
| Activities | name, icon, archived status, creation and modification dates |
| Goals | goal type, target duration, selected days, start date |
| Focus sessions | activity, timer mode, start and end, time zone offset, planned duration and focus duration, and the detail of each uninterrupted period |
| Timer settings | mode, session and break durations, sessions per cycle, auto-start, selected sounds |
| Preferences | theme, language, vibrations, session-end and break-end notifications |

If you were using Aktime without an account before creating one, the data already on your phone is transferred to the new account when it is created.

### 3.3 Technical data

Like any online service, our hosting provider records **technical logs** when the app communicates with our servers (for example the IP address and time of a connection). They are used for security and to keep the service running, and are kept for a short period under the provider's rules.

The aktime.app website, which presents the app and publishes this policy, is hosted by GitHub (GitHub, Inc.). Like any hosting provider, GitHub records technical logs when you visit it. The website uses no cookies and no analytics tools.

The app also sends error reports and usage statistics: they are described below.

### 3.4 Error reports, with or without an account

To find and fix failures, Aktime automatically sends a technical report when an error, a crash or a freeze of the app occurs, **whether or not you have an account**. Sending is turned on by default. You can turn it off whenever you want.

A report contains:

- the technical description of the error: its type, its message and the place in the code where it occurred;
- technical information about the device and the app, such as the device model, its system version, the language, the time zone and the Aktime version;
- the latest technical events before the error, for example the requests sent by the app to servers (address called, technical parameters, time and result), the pages opened, touches on the screen, the keyboard opening, the state of the battery and the network or the app moving to the background;
- a **random identifier**, created by the tool for this installation of Aktime. It shows that several reports come from the same installation;
- on iPhone, a **technical fingerprint** of the device and the app, calculated by the tool. It also makes it possible to link reports from the same device.

We do not attach your name, your email address or your account identifier. These reports do not count how often you open the app and do not record your screen.

These reports are received by **Sentry** (Functional Software, Inc., United States), our processor for error tracking. They are stored in the European Union, in Frankfurt (Germany), and can be viewed for **up to 90 days** after they are received. Sentry may also access or process them from the United States (see section 7).

As with any connection to a server, Sentry sees your IP address when a report is sent. The tool is set so that neither this address nor the location that can be derived from it is recorded in the report.

This processing is based on our **legitimate interest** in finding failures and keeping the app reliable (Article 6(1)(f) GDPR).

**You can object to it at any time**, without giving a reason: open **Settings › Privacy** and turn off **"Share error reports"**, in the "Improve Aktime" section.

- Sending stops immediately. Only a report that is already waiting may still be sent at that moment.
- Aktime keeps working normally.
- This choice is kept on your phone: it is not synced across your devices and does not depend on your account. You need to make it on each device, and check it if you reinstall the app.
- If you turn sending back on, it resumes the next time the app is launched.

### 3.5 Usage statistics, with or without an account

To understand how the app is used and improve it, Aktime sends **usage statistics** to **PostHog** (PostHog, Inc., United States), our processor for usage analytics, **whether or not you have an account**. Sending is **turned on by default**, from the first launch: we do not ask for your agreement before turning it on. You can turn it off at any time.

Aktime sends few events, each one only once, or at most once a day:

- the first time you open the app each day;
- each step of the app's introduction, the first time you see it, with your answers to the "Why do you want to use Aktime?" question (the themes you chose, for example "Studies" or "Sport");
- the end of this introduction;
- your answer to the notification permission request: allowed or denied;
- the start of your first session each day, with the timer mode;
- the end of your very first session, with its mode and whether it was completed;
- the first time you open three pages: an activity's statistics, the timer settings and the session history;
- the creation of your second activity.

Each event also contains:

- technical information: device manufacturer and model, operating system and its version, screen size, language and region, time zone, Aktime version, and whether it is a test version;
- a **random identifier**, created by PostHog on your phone at first launch and kept until Aktime is uninstalled, and a session identifier, also random, that groups the events of one use of the app. **If you are signed in to an account**, we add **your account's technical identifier** (a string of characters, without your email address or name). Your events are then attached to your account, including those from your other devices and those sent from this phone before you signed in.

This data is **pseudonymous, not anonymous**. If you have an account, it is **linked to your account**: we can see how your account uses the app.

We do not send PostHog your email address, your name, the names of your activities, or the details or length of your sessions. We do not record your screen and do not use automatic capture of taps.

As with any connection to a server, PostHog sees your IP address when the data is sent. Aktime asks PostHog not to derive your location from it. PostHog is set not to store this address.

This data is stored in the European Union, in Frankfurt (Germany), and kept for one year, then deleted. PostHog may also access it from the United States (see section 7). It is not used for advertising and is not sold. When you delete your account, we also ask PostHog to delete the statistics attached to it (see section 9).

This processing is based on our **legitimate interest** in understanding how the app is used and improving it (Article 6(1)(f) GDPR).

**You can turn it off at any time**, without giving a reason: open **Settings › Privacy** and turn off **"Share usage statistics"**, in the "Improve Aktime" section.

- Sending stops immediately. Only events that are already waiting may still be sent at that moment.
- Aktime keeps working normally.
- This choice is kept on your phone: it is not synced across your devices and does not depend on your account. You need to make it on each device, and check it if you reinstall the app.
- If you turn sending back on, it resumes immediately. What happened while sending was off is not sent afterwards.

## 4. Data that stays on your device

Some information is handled on your phone and is not part of the synced data, with or without an account:

- whether you have already seen the app's introduction and some hints;
- the information needed to keep you signed in;
- your choices to share error reports and usage statistics or not;
- what the usage statistics have already sent, so that each event is sent only once;
- your answers to the "Why do you want to use Aktime?" question asked the first time you open the app: they are used to suggest activity templates and are not stored with your data. If you share usage statistics, they are attached to one of the introduction steps (see section 3.5);
- session-end and break-end **notifications**: they are scheduled directly on your device. No data is sent to a notification service.

## 5. Why we use this data

| Purpose | Legal basis (GDPR) |
|---|---|
| Running your account, backing up and syncing your data across your devices | Performance of the service you request (Article 6(1)(b)) |
| Keeping the service secure and preventing abuse | Legitimate interest (Article 6(1)(f)) |
| Finding and fixing errors in the app (error reports) | Legitimate interest (Article 6(1)(f)), with a right to object: see section 10.1 |
| Understanding and improving how the app is used (usage statistics) | Legitimate interest (Article 6(1)(f)), with a right to object: see section 10.1 |
| Replying to your messages | Performance of the service or legitimate interest |

We do not use your data for advertising, resale or profiling. No automated decision with legal effect on you is made.

## 6. Who has access to your data

Your data is only shared with the providers that help us run the service:

- **Supabase** (Supabase, Inc.), which hosts the database and handles account authentication. Data is stored in the **United Kingdom (London)**. Supabase acts as a processor under a data processing agreement.
- **Sentry** (Functional Software, Inc.), which receives the error reports described in section 3.4. They are stored in **Germany (Frankfurt)**. Sentry acts as a processor under a data processing agreement.
- **PostHog** (PostHog, Inc.), which receives the usage statistics described in section 3.5. They are stored in **Germany (Frankfurt)**. PostHog acts as a processor under a data processing agreement.
- **Apple** and **Google**, only to sign you in, if you choose that service.
- **Google** (Google Workspace), for our email: if you write to us, your message is received and kept in our mailbox.

We may also disclose data where required by law.

## 7. Transfers outside the European Union

Your account data is hosted in the United Kingdom. The European Commission recognises that this country ensures an adequate level of protection for personal data (adequacy decision, renewed in December 2025).

Supabase is also a company based in the United States. Where data may be accessed from that country, this transfer is covered by the safeguards provided by the GDPR, in particular the European Commission's standard contractual clauses.

Error reports are stored in Germany, in the European Union. Sentry is a company based in the United States: Sentry and its own sub-processors may access or process them from that country or from other countries where they operate. Under the data processing agreement with Sentry, the transfer to the United States relies on the EU–US Data Privacy Framework and, where that framework does not apply, on the European Commission's standard contractual clauses.

Usage statistics are stored in Germany, in the European Union. PostHog is a company based in the United States: it may access them from that country. This transfer is covered by the safeguards provided by the GDPR, in particular the European Commission's standard contractual clauses.

## 8. How long we keep data

- **Without an account**: the data you create stays on your device until you delete it or uninstall the app.
- **With an account**: your data is kept as long as your account exists.
- **After an Aktime Premium subscription ends**: syncing stops, but the data already backed up stays on our servers. You get it back if you subscribe again.
- **Inactive accounts**: we may delete an account that has had no subscription and no sign-in for two years, after notifying you by email.
- **After account deletion**: your data is deleted from our servers and from your device. Copies may remain in the hosting provider's technical backups until they are automatically erased, within at most **30 days**.
- **Technical logs**: kept for a short period under the provider's rules.
- **Error reports**: can be viewed for **up to 90 days** after Sentry receives them, under its retention rules. Turning off sending does not erase the reports already received: they expire within that period.
- **Usage statistics**: kept for one year by PostHog, then deleted. Turning off sending does not erase the statistics already received. Those of a deleted account are erased sooner (section 9).

## 9. Deleting your account and data

You can delete your account at any time from within the app: **Settings › Account › Delete account**.

Deletion erases your account and all its data, on our servers and on the phone used. It is permanent.

We also ask PostHog to delete the usage statistics attached to your account, including those sent before you signed in. PostHog erases them in the following days; copies may remain in its technical backups until they are automatically erased. Statistics sent without ever signing in only carry a random identifier: they are not attached to any account and follow the period stated in section 8.

Error reports are not linked to your account: deleting it does not erase them. They follow the period stated in section 8.

If you have an Aktime Premium subscription, deleting your account does not cancel it: the subscription is managed in your App Store or Google Play settings.

You can also request deletion by email at **support@aktime.app**.

## 10. Your rights

### 10.1 Your right to object

**You can object to the sending of error reports and usage statistics at any time**, without giving a reason: turn off **"Share error reports"** or **"Share usage statistics"** in **Settings › Privacy**. The effects of these choices are described in sections 3.4 and 3.5.

You can also object, on grounds relating to your particular situation, to the other processing based on our legitimate interest (section 5). Write to **support@aktime.app**.

### 10.2 Your other rights

Under the GDPR, you also have the following rights:

- **access**: know what data we hold about you and get a copy;
- **rectification**: correct inaccurate data;
- **erasure**: have your data deleted;
- **portability**: receive your data in a structured, machine-readable format;
- **restriction** of processing, where the law provides for it;
- **instructions** on what happens to your data after your death (French law).

To exercise these rights, write to **support@aktime.app**. We reply within one month. We may ask you to confirm your identity, for example by writing from the address linked to your account.

We do not attach your name, your email address or your account identifier to error reports. From your message alone, we therefore generally cannot find those coming from your device. The same goes for usage statistics sent without an account, which only carry a random identifier. Those of an account, however, can be found through the account identifier.

If you believe your rights are not respected, you can lodge a complaint with the **CNIL** (www.cnil.fr) or with the data protection authority of your country.

## 11. Security

Data exchanged between the app and our servers is encrypted (HTTPS). Each account can only access its own data: this rule is enforced directly by the database. Access to the servers is limited to the people who need it.

No system is perfectly secure. In the event of a data breach likely to put you at risk, we will inform you and the CNIL, as required by law.

## 12. Children

Aktime is not intended for children under 15. A minor under 15 must not create an account without the consent of a parent or guardian. If you believe a child has sent us data, contact us so we can delete it.

## 13. Changes to this policy

We may update this policy, in particular as the app evolves. The last update date is shown at the top of this page. If the change is significant, we will let you know by appropriate means before or when it takes effect, for example in the app's release notes.

## 14. Contact

**Gabriel Armede** (Aktime Studio)
Reims, France
**support@aktime.app**
