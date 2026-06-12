# Dil Se Falooda — Website

A premium, mobile-first marketing site for **Dil Se Falooda**, a falooda cart and dessert catering business ([@dilsefalooda](https://instagram.com/dilsefalooda)). Pure HTML/CSS/JS — no frameworks, no build step, no dependencies, **no paid services**.

Project location: `~/Projects/dilse-falooda-site` (a shortcut/symlink on the Desktop points here).

## Files

| File | What it is |
|---|---|
| `index.html` | The entire site — all 10 sections, from hero to footer |
| `styles.css` | Design system: palette, typography, layout, animations |
| `script.js` | Mobile menu, scroll reveals, FAQ accordion, booking form |
| `CLAUDE.md` | Project spec / design brief |

## Run it locally

**Easiest:** double-click `index.html`. (This works now that the project lives in `~/Projects` — when it was on the Desktop, macOS privacy protection blocked the browser from loading `styles.css`, which made the page look unstyled.)

**With a local server** (e.g. to test on your phone over Wi-Fi):

```bash
cd ~/Projects/dilse-falooda-site
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy it — free, no credit card

This site uses a fully free stack with **zero risk of surprise charges**:

| Piece | Service | Free limit | What happens at the limit |
|---|---|---|---|
| Hosting | **Netlify Free** | 300 credits/mo (~15 GB bandwidth) | Site pauses until next month — **no charge possible** (free accounts can't enable auto-recharge and need no card) |
| Booking form | **Formspree Free** | 50 submissions/mo | Extra submissions are rejected with an error — **no charge possible** (no card on file). The site shows visitors a fallback message with your email/Instagram |

### Deploy to Netlify (recommended)

1. Sign up free at [app.netlify.com](https://app.netlify.com) — **do not add a credit card** (you don't need one, and without one Netlify cannot charge you, ever).
2. Easiest path: **Deploys → drag and drop this whole folder** onto the dashboard.
3. Your site is live at `<something>.netlify.app`. Rename it under **Site configuration → Site details → Change site name** (e.g. `dilsefalooda.netlify.app`).
4. Optional: connect a custom domain (`dilsefalooda.com`) under **Domain management**. The domain itself costs money from a registrar (~$10–15/yr); Netlify's HTTPS for it is free.

When you update the site later, just drag the folder onto the same site's **Deploys** tab again.

> **Alternative (also 100% free, no card):** GitHub Pages. A git repository is already initialized in this folder — create a repo on github.com, push, then enable **Settings → Pages → Deploy from branch (main)**. Slightly more steps, equally safe.

> **Avoid Netlify Forms** for this site: it's free for 100 submissions/month, but beyond that each submission consumes the same credits that keep your site online — heavy form traffic could pause the whole site. Formspree keeps the form completely separate from hosting.

## Booking form (Formspree Free) — already active

The form is **live**, connected to Formspree endpoint `https://formspree.io/f/xbdepjqr`. Submissions arrive at the email address configured in your [Formspree dashboard](https://formspree.io/forms).

How it's wired:

- `script.js` submits via fetch to `FORM_ENDPOINT` (top of the "Booking form" section) and shows the inline thank-you panel.
- The `<form>` tag's `action` attribute points at the same endpoint, so the form still works even if JavaScript fails to load.
- A hidden `_subject` field sets the email subject line; a hidden `_gotcha` honeypot field silently filters spam bots.
- If sending fails (network hiccup, or you've passed 50 submissions that month), the visitor sees a fallback message with your email and Instagram so the lead isn't lost.

**To change where submissions go:** update the email in your Formspree dashboard (no code change needed). **To switch to a different form/endpoint:** update both `FORM_ENDPOINT` in `script.js` and the `action` attribute in `index.html`, then re-deploy.

## Placeholders to replace before going live

- **Email address** — `hello@dilsefalooda.com` appears in the footer and in the form's fallback message; replace with your real email (search `index.html`).
- **Phone** — none listed yet (footer points to Instagram DMs); add one to the footer if you want calls.
- **Service area** — the FAQ says "our local service area"; name your real city/region for trust and SEO.
- **Testimonials** — three realistic sample quotes; swap in real customer words.
- **Gallery** — styled gradient tiles standing in for Instagram photos; replace with real photos when ready.

## Updating content

All copy lives in `index.html` in commented sections (`<!-- ===== MENU ===== -->` etc.). Colors and fonts are CSS variables at the top of `styles.css` (`:root`) — change `--rose`, `--raspberry`, etc. once and the whole site updates.
