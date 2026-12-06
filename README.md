# StoryHourGlobal

A multi-page React website for StoryHourGlobal: Indian mythology, culture and history through audiobooks, skits and puppet shows, with a Design Technology puppet-design studio for children.

## Pages (hash routes)
- `#home` Home (hero puppets with voice, gallery, workshops, Design Technology studio, FAQ)
- `#shop` Stories and shows (sales)
- `#about` About Neelima Panumarthy
- `#book` Book a session
- `#admin` Admin dashboard (add/edit/delete products, photos, session requests). Demo passcode: `storyhour`

## Run
It is a single self-contained `index.html` (React 18 + Babel loaded from cdnjs). Open it in a browser or serve the folder:

    npx serve .

## Notes
- Products, bookings and photos are stored in the browser (localStorage). Replace with a real backend and authentication before production.
- Puppet voices use the browser Web Speech API (Telugu and Hindi voices depend on the device).
