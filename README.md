# StoryHourGlobal

React + Vite website for StoryHourGlobal: Indian stories through audiobooks, skits and puppet shows, with a Design Technology puppet studio, blog, Story Pass sign-in and an admin dashboard.

## Run
    npm install
    npm run dev          # local dev server
    npm run build        # production build in dist/
    npm run build:single # one self-contained dist/index.html

## Structure (one file per page)
    src/
      main.jsx            entry
      App.jsx             navigation + routing (hash routes) + app state
      data.js             all site content (offers, workshops, FAQ, plans, posts, levels)
      styles.css          global styles and palette
      assets.js + assets/ logo, illustration, photos
      lib/utils.js        storage, voice (speech), image helpers
      components/
        Icon.jsx          SVG icons
        Puppets.jsx       the seven designed puppets
        Voice.jsx         speaking puppets (Web Speech API)
        Ui.jsx            shared UI (headings, rows, gallery, plans, FAQ)
      pages/
        Home.jsx  Shop.jsx  Blog.jsx  Post.jsx  About.jsx
        Book.jsx  Sign.jsx  Library.jsx  Admin.jsx

## Routes
`#home` `#shop` `#blog` `#post-<id>` `#about` `#book` `#signin` `#library` `#admin`

## Notes
- Products, posts, photos, accounts and bookings are kept in the browser (localStorage). Replace with a backend and real authentication (and Razorpay/Stripe for payments) before production.
- Admin demo passcode: `storyhour`.
- Puppet voices use the browser's speech engine; Telugu and Hindi depend on the device.
