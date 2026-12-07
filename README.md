# LLB’31 FRESHERS HUB

A multi-page website for UI LLB’31 freshers: a live countdown to resumption, key dates, a tickable preparation checklist, class links, and fresher advice with legal maxims. Built with HTML, CSS and JavaScript.

## Preview 
![preview](./preview.png)

## Pages
- `index.html`: countdowns, what is happening next, maxim of the moment
- `calendar.html`: timeline of registration, orientation, course registration and resumption
- `checklist.html`: documents, fees and prep, with ticks saved in the browser
- `courses.html`: the 100 Level course list with a status filter
- `law-freshers.html`: class name vote and the two freshmen groups
- `mindset.html`: fresher tips and legal maxims, with pronunciation
- `contacts.html`: who to ask, with WhatsApp and call buttons

## How it works
All dates, links and maxims live in one object, `SITE`, at the top of `site.js`. The pages build their content from it. Countdowns recalculate every second against the dates in `SITE.targets`. The checklist saves ticks in `localStorage`, so progress stays on the visitor’s phone.

## Customising
Open `site.js`:
- `targets`: change a countdown date (`YYYY-MM-DD`)
- `events`: edit the timeline
- `links`: update the vote form and group links
- `maxims`: add your own

Open `notices.js` to post a notice, and `contacts.js` to add a contact. Open `courses.js` to update the course list when the official one is out.

## Link preview
In every page’s `<head>`, replace `REPLACE-WITH-YOUR-LINK` in the `og:image` tag with your live domain so WhatsApp shows the preview image.

## Project structure
```
llb31-freshers-hub/
├── index.html
├── calendar.html
├── checklist.html
├── courses.html
├── law-freshers.html
├── mindset.html
├── contacts.html
├── style.css
├── site.js
├── countdown.js
├── calendar.js
├── checklist.js
├── courses.js
├── mindset.js
├── notices.js
├── contacts.js
├── og-image.png
├── logo.png
├── favicon.ico
└── README.md
```

## Author
Coded by DevAdeh —
[GitHub](https://github.com/DevAdeh)
