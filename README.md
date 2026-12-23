# Sidenote for Mac

Sidenote is a private meeting sidekick for macOS. It listens to the call audio playing on
your Mac and, when you ask, shows a short suggested reply, commands, or code on your screen.
It never speaks or joins the meeting.

## Download and install

The easiest place to start is the official website:

**[Download Sidenote and follow the illustrated install guide](https://breeganzo.github.io/sidenote-app/download.html)**

Or download the latest DMG directly from
**[GitHub Releases](https://github.com/Breeganzo/sidenote-app/releases/latest)**.

1. Download `Sidenote-0.2.3.dmg`.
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
required on first install. The DMG includes a **Read me first** file with the same steps, and
Sidenote now has its own app icon in Finder and Applications.

## See it before installing

The public site includes the real app screenshots, a one-minute product demo, a short install
video and a pricing preview:

- [Home and product demo](https://breeganzo.github.io/sidenote-app/)
- [Features and real screenshots](https://breeganzo.github.io/sidenote-app/features.html)
- [All product, install, pricing and practice videos](https://breeganzo.github.io/sidenote-app/videos.html)
- [Pricing and payment flow](https://breeganzo.github.io/sidenote-app/pricing.html)
- [Common questions](https://breeganzo.github.io/sidenote-app/faq.html)

## Pricing and payment

Current pricing and the payment instructions are shown on the
[pricing page](https://breeganzo.github.io/sidenote-app/pricing.html). Payment starts inside
the signed-in app under **Account > Subscribe**, where Sidenote shows the server-controlled
price and UPI QR. You submit the payment reference, and it is checked manually before access
is extended. Nothing renews automatically. The QR is deliberately not published on the
website because a website payment could not be matched reliably to a Sidenote account.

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

This is the public website and release repository. It contains the website, public demo
media, signed update feed, and downloadable release files. The payment QR and application
source code are maintained separately in the private source repository and are not published
here.