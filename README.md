# Sidenote for Mac

Sidenote is a private meeting sidekick for macOS. It listens to the call audio playing on
your Mac and, when you ask, shows a short suggested reply, commands, or code on your screen.
It never speaks or joins the meeting.

## Download and install

The easiest place to start is the official website:

**[Download Sidenote and read the install guide](https://breeganzo.github.io/sidenote-app/)**

Or download the latest DMG directly from
**[GitHub Releases](https://github.com/Breeganzo/sidenote-app/releases/latest)**.

1. Download `Sidenote-0.2.1.dmg`.
2. Open the DMG and drag **Sidenote** into **Applications**.
3. Open Sidenote once. macOS will say it cannot verify the developer; click **Done**.
4. Open **System Settings > Privacy & Security**, scroll down, and click **Open Anyway**
   beside Sidenote. Confirm with your Mac password or Touch ID.
5. Open Sidenote, click **Account**, and create an account with your personal email.
6. Create a free Groq API key at [console.groq.com/keys](https://console.groq.com/keys) and
   paste it when Sidenote asks. The key is stored in your Mac's Keychain.
7. Allow **Screen & System Audio Recording** when macOS asks.

Sidenote supports macOS 14.4 or later on Apple silicon and Intel Macs. The current build uses
a stable self-signed identity rather than paid Apple notarization, which is why step 4 is
required on first install.

## Pricing and payment

Current pricing and the payment instructions are shown on the
[official website](https://breeganzo.github.io/sidenote-app/#pricing). Payment is by UPI and
is checked manually before access is extended. Nothing renews automatically.

## Privacy and appropriate use

Your Groq key is stored in Keychain. Meeting audio, screenshots, prompts, and notes are sent
to Groq under your own key when needed to produce an answer. Sidenote's account service stores
only account, subscription, payment-claim, and device-limit information.

Use Sidenote in your own meetings, client calls, demos, and presentations. Tell participants
when consent for transcription is required. Do not use it in exams, proctored assessments,
or interviews where outside assistance is prohibited.

- [Privacy policy](https://breeganzo.github.io/sidenote-app/privacy.html)
- [Terms](https://breeganzo.github.io/sidenote-app/terms.html)
- [Refund policy](https://breeganzo.github.io/sidenote-app/refund.html)
- [Support](mailto:firexfreeze07@gmail.com)

## About this repository

This is the public website and release repository. It contains the website, signed update
feed, payment QR, and downloadable release files. The application source code is maintained
separately in a private repository and is not published here.