# 6th-vibes — μικρά, μοντέρνα & fun event sites για το σχολείο

## Τι είναι αυτό το repo
Μια συλλογή από μικρά **static** sites για εκδηλώσεις του σχολείου (γιορτές, bazaar, θεατρικά,
αθλητικές μέρες, αποφοιτήσεις). Όλα φιλοξενούνται δωρεάν από **ένα** repo (GitHub Pages ή
Cloudflare Pages). Κάθε εκδήλωση είναι ένας αυτόνομος φάκελος μέσα στο `events/`.

## Stack — αυστηρά
- **Plain HTML + CSS + vanilla JS.** Χωρίς React, χωρίς build step, χωρίς npm dependencies.
- Κάθε site πρέπει να ανοίγει και με διπλό κλικ στο `index.html` και να δουλεύει σε 5 χρόνια χωρίς συντήρηση.
- Επιτρέπονται μόνο: CSS custom properties, `<details>`, IntersectionObserver, Web Share API, Canvas.
- Αν κάτι «χρειάζεται βιβλιοθήκη» (π.χ. GSAP), πρώτα ρώτα τον χρήστη. Default απάντηση: όχι.

## Δομή
```
index.html          ← hub: λίστα με όλες τις εκδηλώσεις (κάρτες)
_template/          ← το σημείο εκκίνησης κάθε νέας εκδήλωσης — ΜΗΝ το πειράζεις για ένα event
  index.html          περιεχόμενο + <script id="event-data"> με ημερομηνίες
  css/style.css       design system + θέματα (data-theme στο <html>)
  js/main.js          countdown, .ics ημερολόγιο, confetti, reveal, share
  assets/
events/<yyyy>-<slug>/ ← ένα αντίγραφο του _template ανά εκδήλωση (π.χ. events/2026-christmas)
.claude/skills/     ← new-event, event-design, pre-publish-check, deploy
.claude/agents/     ← event-designer, greek-copywriter, site-qa
```

## Κανόνες
1. **Μόνο σχετικά paths** (`css/style.css`, όχι `/css/style.css`) — τα sites σερβίρονται από υποφάκελο.
2. **Γλώσσα: Ελληνικά** με σωστό τονισμό. `lang="el"`. Ημερομηνίες τύπου «Παρασκευή 18 Δεκεμβρίου».
3. **Γραμματοσειρές** μόνο με υποστήριξη ελληνικών (έλεγξε πριν τη χρησιμοποιήσεις). Φορτώνονται από
   Bunny Fonts (GDPR-friendly), όχι Google Fonts. Ασφαλείς επιλογές: Comfortaa, Commissioner, Manrope,
   Noto Sans, Didact Gothic, GFS Didot, Advent Pro.
4. **Ιδιωτικότητα (σχολείο = ανήλικοι):** κανένα analytics/tracking, κανένα embed Google Maps (link σε
   OpenStreetMap), καμία φωτογραφία παιδιού με αναγνωρίσιμο πρόσωπο χωρίς ρητή επιβεβαίωση από τον
   χρήστη ότι υπάρχει συγκατάθεση, κανένα προσωπικό τηλέφωνο/email γονέα.
5. **Mobile-first.** Οι γονείς ανοίγουν το link από Viber/Messenger στο κινητό.
6. **Προσβασιμότητα:** contrast ≥ 4.5:1, `alt` σε κάθε εικόνα, focus states, σεβασμός `prefers-reduced-motion`.
7. **Ελαφριά sites:** εικόνες WebP/JPG ≤ 300 KB η καθεμία, συνολικό βάρος σελίδας στόχος < 1.5 MB.
8. Μετά από κάθε νέα εκδήλωση, πρόσθεσε κάρτα στο root `index.html` (hub).

## Τοπική προεπισκόπηση
```
python -m http.server 8080
```
και άνοιγμα `http://localhost:8080/events/<φάκελος>/`. Για έλεγχο οπτικά/mobile/Lighthouse χρησιμοποίησε
τα εργαλεία chrome-devtools MCP (ο agent `site-qa` το κάνει).

## Ροή εργασίας
- Νέα εκδήλωση → skill `new-event`
- Look & feel → skill `event-design` / agent `event-designer`
- Κείμενα → agent `greek-copywriter`
- Πριν ανέβει → skill `pre-publish-check` / agent `site-qa`
- Ανέβασμα → skill `deploy`
