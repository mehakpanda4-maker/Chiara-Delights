Chiara Delight — Restaurant Website (Demo Source)
A complete, responsive, single-page restaurant website built for Chiara Delight, NH 16, near Baskin Robbins, Brahmapur, Odisha 760003.

What is in this bundle
index.html — clean, editable page markup. Loads css/style.css, js/app.js and assets/.
css/style.css — all styling, responsive breakpoints and reduced-motion rules.
js/app.js — live open/closed status (IST), mobile menu, interactive menu tabs, table-request form validation, request summary and copy-to-clipboard.
assets/ — the 10 optimised photos used by the source version.
built/chiara-delights-demo.html — the finished single-file website with fonts and images embedded. Open this one directly in any browser; it works offline with no server and no dependencies.
README.md — this file.
Quick start
Just view it: open built/chiara-delights-demo.html in Chrome, Safari, Edge or Firefox. On a phone, send that file to the phone and open it in the browser.
Edit the source: open this folder in VS Code (or any editor). Run python3 -m http.server 8000 in the folder, then visit http://localhost:8000/. The source version loads its fonts from Google Fonts, so it needs internet; everything else is local.
Editing essentials
Images: replace files in assets/ keeping the same file names, or change the src paths in index.html. The "room" photo is an actual Chiara Delight dining-room listing photo; the other photos are illustrative placeholders. Swap them with the owner's originals before launch.
Menu items and categories: edit menuData in js/app.js. The first tab ("Guest favourites") is also written statically in index.html inside #menuList; keep both in sync, or clear that static list and call renderMenu('fav') once after the menu code loads.
Menu photos: index.html → .menu-photo img elements. Category keys are fav, sea, tandoor, chinese, rice.
Hours: update the hours blocks in index.html (visit section, mobile menu, footer) and the intervals in updateOpenStatus() in js/app.js. Current display: lunch 12:00–3:30 pm, dinner 6:30–11:00 pm, India time.
Ratings and reviews: hero proof strip, room facts, reviews section and the JSON-LD block in <head>.
Phone / WhatsApp: no number is displayed because Google's listing had none. Add the owner's number once supplied.
Table-request wiring: in js/app.js, the form.addEventListener('submit', ...) block builds the request and stores it in window.__reservationCopy. Replace the demo success step with a WhatsApp deep link, for example: window.open('https://wa.me/91XXXXXXXXXX?text=' + encodeURIComponent(window.__reservationCopy), '_blank'); Then remove the two demo notes in index.html (.form-disclaimer and .success-demo).
Demo behaviour to know before selling
The table-request form validates inputs and shows a request summary with a "Copy request details" button. It does not send or store data. The UI states this in the form disclaimer and success panel.
Only verified prices are shown: Tandoori Murg (Full) ₹450, Tandoori Murg (Half) ₹250, Murg Tikka ₹270, Murg Ajwain Tikka ₹270. Other dishes use badges instead of guessed prices.
Opening hours come from the Google closing time and a recent guest report. Confirm hours, prices and menu with the owner before launch.
Some photos are illustrative; the footer already says "Demo preview · Some images are illustrative".
A simple pitch flow
Show the hero and the real dining-room photo.
Tap through the menu tabs.
Fill the table-request form and show the summary step.
Close: "If you like it, I'll connect this to your WhatsApp, swap in your photos, and put it on your domain."
Notes
The clean source and the built/ single-file version contain the same site. If you edit the source and want a single shareable file again, you can either keep the multi-file version or inline the CSS, JS, fonts and images using any single-file HTML tool.
No tracking, cookies, frameworks or third-party scripts are used beyond Google Fonts (source version only) and the Google Maps location embed.