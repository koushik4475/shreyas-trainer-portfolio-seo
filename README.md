# Shreyas — Personal Trainer & Celebrity Strength Coach Portfolio

Static, zero-JS-required, SEO-optimized portfolio built around recruiter/fitness-director evaluation, responsive WebP/JPEG image delivery, `ProfilePage` / `Person` JSON-LD structured data, `sitemap.xml`, and `robots.txt`.

## Structure
- `/` (`index.html`) — Homepage (availability, CV, interview link, celebrity coaching showcase)
- `/coaching/` — 4-step 1-on-1 strength coaching framework
- `/work/` — Celebrity & strength coaching showcase (Nidhi Subbaiah, Daali Dhananjaya) and sample session log
- `/about/` — Background, certifications, languages, portrait, and `ProfilePage` JSON-LD
- `/cv/` — Printable, text-selectable 1-page CV
- `/contact/` — Instagram interview inquiries, and relocation details
- `/images/` — Metadata-stripped, responsive WebP (`480w`/`960w`/`1440w`) + JPEG fallbacks & `1200x630` social card

## Netlify deployment

Connect main to Netlify. The build runs `node build.mjs` and publishes dist. Netlify supplies URL for canonical links, social previews, structured data, robots and sitemap. Set SITE_URL to override it for a custom domain. For manual deployments, set SITE_URL to your full HTTPS production origin before building and upload only dist.

Preview locally with `node build.mjs && python3 -m http.server 8080 --directory dist`. Check that the gallery, navigation, CV printing and Instagram profile link work before publishing.
