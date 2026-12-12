# Electronic Student Grade Book

## Files
- `index.html` — page structure
- `style.css` — responsive navy, gold, and white design
- `app.js` — student data, calculations, event handlers, DOM updates, and AJAX
- `server.js` — small Node.js server that reads and writes `records.txt`
- `records.txt` — created automatically when you save records

## Run the project
1. Install Node.js if it is not already installed.
2. Open this folder in Visual Studio Code.
3. Open the terminal in this folder.
4. Run: `node server.js`
5. Visit: `http://localhost:3000`
6. Make changes and click **Save records**.

Do not open `index.html` directly as a file. The AJAX feature needs the local server.

## Assignment requirements demonstrated
- Variables: `students`, `selectedIndex`, and student record properties
- Functions: `calculateAverage`, `renderStudent`, `renderNotes`, `saveRecords`, etc.
- DOM changes: profile, grade table, average, notes, supplies, appointment, and immunization list are rendered with JavaScript
- Events: change, submit, and click event listeners
- AJAX: `fetch()` reads from and posts to `/api/records`; the server writes JSON text into `records.txt`
- UL: supply and immunization records use unordered lists

## Notes
The grade average is the arithmetic mean of five percentage grades. It is not a 4.0 GPA conversion.
The email button uses a `mailto:` link, which opens the user's email application; it does not send email silently.
The supplied names, dates, emails, grades, and immunization entries are fictional examples. Do not enter real student health or identifying information into this demonstration.
