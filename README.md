# Internship Offer Letter Generator

Node.js project — 2-page Internship Offer Letter (Adeeb Technology Lab) with output page and edit screen. Sample data (Muhammad Abdullah, Web Developer, ATL-0747) is seeded by default.

## Run
```
npm install
npm start
```
- Output page: http://localhost:3000/  (both pages, Print / Save PDF prints 2 A4 pages)
- Edit screen: http://localhost:3000/edit

## Edit kar sakte hain
Letter title, candidate name, position, company, duration, hours/day, payment type, location, acceptance email, Page 2 ke 6 Terms (har term alag box, **bold** ke liye dono taraf ** lagayein), NTN/Proprietor/Date/Ref.No, dono signature blocks (intern name/title/date label, signatory name/title/company/tagline, signature text + colour picker, green default), header contacts (clickable — number par WhatsApp, address par Google Maps) aur map link.

Save karne se data `data/letter.json` mein save ho jata hai. Reset dabane se sample data wapas aa jata hai.

Print: A4, Portrait, "Background graphics" ON rakhein.
