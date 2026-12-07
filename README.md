# 6th vibes ✦

Μικρά, μοντέρνα & fun sites για τις εκδηλώσεις του σχολείου. Καθαρό HTML/CSS/JS — χωρίς build, χωρίς εγκαταστάσεις.

## Πώς φτιάχνω νέα εκδήλωση
Με Claude Code, σε αυτόν τον φάκελο:
> Φτιάξε site για τη Χριστουγεννιάτικη γιορτή, Παρασκευή 18/12 στις 18:00 στην αυλή του σχολείου.

(χρησιμοποιεί αυτόματα το skill `new-event`)

Χωρίς Claude: αντέγραψε τον φάκελο `_template` στο `events/2026-onoma` και άλλαξε τα κείμενα στο `index.html`.

## Προεπισκόπηση
```
python -m http.server 8080
```
→ http://localhost:8080

## Ανέβασμα
> Έλεγξέ το και ανέβασέ το

(skills `pre-publish-check` → `deploy`). Hosting: GitHub Pages (δωρεάν).

## Τι υπάρχει στο `.claude/`
| | Τι κάνει |
|---|---|
| skill `new-event` | νέο site από το template + κάρτα στην αρχική |
| skill `event-design` | κανόνες σχεδίασης: χρώματα, ελληνικές γραμματοσειρές, κίνηση |
| skill `pre-publish-check` | checklist πριν τη δημοσίευση |
| skill `deploy` | GitHub Pages / Cloudflare Pages / Netlify Drop |
| agent `event-designer` | φτιάχνει το look & feel, ελέγχει με screenshots |
| agent `greek-copywriter` | γράφει/διορθώνει τα ελληνικά κείμενα |
| agent `site-qa` | ανεξάρτητος έλεγχος (δεν αλλάζει αρχεία) |

## Θέματα
`<html data-theme="...">`: `festive` 🎄 · `spring` 🌸 · `summer` ☀️ · `carnival` 🎭 · `graduation` 🎓
