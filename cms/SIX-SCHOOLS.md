# The six schools of web-v3 (/fashion, /cm, /pharmacy, /ims, /medical, /fnys)

What is where in the Content Manager:

- **School**: the sections of a school's main page, the same way for all six schools. `hidden` takes a section off the page.
  Only on /fnys: the moving sculpture at the top is part of the design, so the School's picture for the top is not shown (nor on /ims and /medical); under Partners the three cards keep their order; the headings of `strengths` and `firsts` are not shown.
- **Person**: teachers. **Article**: news and events. A new entry makes a new page.
- **Page text**: every other page, programme and department, line by line. Change `text`; `original` only finds the place. In a list, several lines become several items and an emptied line goes. Under `pictures`, replace the image.

The screens show only what web-v3's pages use (`src/admin-views.ts`, applied at every start). Fields of web-v2 and the Programme type are hidden there, not deleted.

The site reads the CMS only when it is built: publish, then build web-v3 again.

Import, once on a new database (in `cms`):

    node scripts/seed-v3.mjs design business pharmacy ayurveda medicine naturopathy

Run again, it keeps what editors changed in Page text, but it sets School, Person and Article back to the site's files. After words in web-v3's own files have changed, run `pnpm cms:words` in `apps/web-v3` first.
