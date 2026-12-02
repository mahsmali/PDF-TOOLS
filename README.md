# PDF to Excel & Word

A free web app that turns PDF drawings, schedules, scans and documents into **Excel** and **Word**, page by page in the same order.

Made by **[fslabsco.com](https://fslabsco.com/) - Sitheek A HAMEED**.

## What it does

- **Excel**: finds every schedule on every page (door, window, room finish, hardware, equipment and so on) and gives one workbook: an Index sheet, then one sheet per PDF page, with title, group headings, column headings and a No. column, fully formatted.
- **Word**: one document with each PDF page on its own page. Text becomes headings and paragraphs, and schedules become Word tables.
- **Both**: Excel and Word from the same PDFs.
- Works on drawings saved with "Print to PDF", scans, and normal PDFs. Many PDFs at once.
- **Pick a missed table**: draw a box around any table it didn't find. **Remove**: drop anything that isn't a schedule.
- Nothing is uploaded. Everything runs in the browser, and it works offline once it has been opened.
- Can be installed like an app (Chrome or Edge: **Install app** button, or the install icon in the address bar).

## Put it online (any one of these)

The folder must be opened from a web address (https), not by double-clicking `index.html`.

**GitHub Pages (free)**
1. Create a new repository on github.com, for example `pdf-tools`. Make it **Public**.
2. Click **Add file → Upload files** and drag in everything inside this folder (keep the `lib` and `icons` folders). Click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the address appears at the top of that page, like `https://YOUR-NAME.github.io/pdf-tools/`.

**Netlify (free, no account setup needed for a quick test)**
Go to https://app.netlify.com/drop and drag this whole folder onto the page.

**Your own website (e.g. fslabsco.com)**
Upload the folder to your web host, for example as `fslabsco.com/pdf-tools/`.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `manifest.webmanifest`, `icons/` | App name and icons for installing |
| `sw.js` | Keeps the app on the computer so it opens fast and works offline |
| `lib/` | The free reading tools (PDF.js, Tesseract text recognition, ExcelJS, docx) |
| `.nojekyll` | Tells GitHub Pages to serve every file as it is |

## Good to know

- A page with a big schedule takes about 1 to 1½ minutes; other pages take seconds.
- Always check quantities and sizes against the drawing before pricing. Yellow cells in the app are the ones to look at first.

## Open-source tools used

PDF.js (Apache-2.0), Tesseract.js and tesseract.js-core (Apache-2.0), ExcelJS (MIT), docx (MIT).
