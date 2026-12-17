# LLB’31 FRESHERS HUB

A multi-page website for UI LLB’31 freshers: a live countdown to resumption, key dates, a tickable preparation checklist, class links, welfare essentials, and fresher advice with legal maxims. Built with HTML, CSS and JavaScript.

## Preview 
![preview](./preview.png)

## Pages
- `index.html`: countdowns, what is happening next, maxim of the moment
- `steps.html`: seven steps to get ready for online lectures, with saved ticks
- `online.html`: online classes guide, class summaries, orientation notes, GST 111 overview
- `calendar.html`: timeline of registration, orientation, course registration and resumption
- `checklist.html`: documents, fees and prep, with ticks saved in the browser
- `welfare.html`: back-to-campus essentials from the Welfare Team, with saved ticks
- `courses.html`: the 100 Level course list with a status filter
- `law-freshers.html`: class name vote, Academic Discussion Group, Opportunity Desk, Academic Desk, Telegram archive
- `mindset.html`: fresher tips and legal maxims, with pronunciation
- `contacts.html`: who to ask, with WhatsApp and call buttons
- `wrap.html`: class wrap — group chat statistics, courtesy Zainabs

## How it works
All dates, links and maxims live in one object, `SITE`, at the top of `site.js`. The pages build their content from it. Countdowns recalculate every second against the dates in `SITE.targets`. The checklist, steps and welfare checklists save ticks in `localStorage`, so progress stays on the visitor’s phone.

## Customising
Open `site.js`:
- `targets`: change a countdown date (`YYYY-MM-DD`)
- `events`: edit the timeline
- `links`: update the vote form and group links
- `vote`: update the vote closing date, count and note
- `maxims`: add your own

Open `notices.js` to post a notice, and `contacts.js` to add a contact. Open `courses.js` to update the course list when the official one is out.

## Credits
- Class wrap by Zainabs
- Back-to-campus essentials list compiled by the Welfare Committee, LLB’31, shared by Shekinah
- Website coded by DevAdeh

## Link preview
In every page’s `<head>`, the `og:image` tag points to the live domain (`https://llb-31-freshers-hub.vercel.app/og-image.png`) so WhatsApp shows the preview image. Update it if the domain changes.

## Project structure

llb31-freshers-hub/
├── index.html
├── steps.html
├── online.html
├── calendar.html
├── checklist.html
├── welfare.html
├── courses.html
├── law-freshers.html
├── mindset.html
├── contacts.html
├── wrap.html
├── style.css
├── update.css
├── site.js
├── steps.js
├── countdown.js
├── calendar.js
├── checklist.js
├── welfare.js
├── courses.js
├── mindset.js
├── notices.js
├── contacts.js
├── wrap.js
├── og-image.png
├── logo.png
├── favicon.ico
├── preview.png
└── README.md


## Author
Coded by DevAdeh —
[GitHub](https://github.com/DevAdeh)