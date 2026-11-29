# Form Didi

Form Didi is a voice-first form-filling prototype for people who find reading or typing difficult. It guides a person through sample Widow Pension, Ration Card, and Scholarship questions in Hindi, Tamil, or English, reads answers back for confirmation, and shows a review before a demo submission.

## Run it

- **Chrome:** open `index.html` directly. Microphone access and speech recognition support can vary by browser and origin.
- **Localhost:** from this folder, run `python3 -m http.server`, then open `http://localhost:8000` in Chrome.
- **Docker:** with Docker Compose installed, run `docker compose up` from this folder, then open `http://localhost:3000` in Chrome. Press Ctrl+C to stop the server.
- **Live:** once GitHub Pages is enabled, use the repository's Pages URL.

There is no backend, account, API key, database, build step, or network submission. Speech recognition and speech synthesis use the browser Web Speech API. Browser speech recognition may use an online service; no API keys are needed. If voice recognition is unavailable or microphone permission is denied, use the typed answer field.

## Demo mode

Turn on **Demo mode** in the top-right corner to fill each question with fake sample answers. Use the buttons to confirm each read-back, choose a spelling in the Widow Pension name check, review the summary, and submit without a microphone. The Widow Pension demo deliberately uses “Rukmini”; its sample record is “Rukmani”, so the spelling choice is shown. No information is stored or sent.

## Limits

These are sample forms and fake data only, not official government forms or a real application service. The prototype does not save responses. Speech recognition quality, available voices, and supported languages depend on the browser/device and may require an internet connection.

## Three-step launch plan

1. Ask intended users and a local service organization to review the language, questions, consent wording, and accessibility in a supervised usability session.
2. Verify each form's official requirements with the responsible government department, then arrange a privacy, security, accessibility, and legal review before handling real information.
3. Only after approvals, design a secure production service with informed consent, human support, data minimization, encryption, retention controls, and a tested submission integration. This prototype is not that service.

## Files

`index.html`, `style.css`, and `app.js` are the complete plain HTML/CSS/JavaScript app. All user-facing translations are grouped in the `T` object and form definitions in `FORMS` in `app.js`.
