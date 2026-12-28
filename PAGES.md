# Static portfolio deployment

The Flask code remains available. GitHub Pages builds the same Jinja templates without running Flask or sending email. It publishes the generated HTML plus static assets, with public LinkedIn and Calendly links replacing the Flask-only form. No app passwords or secrets are needed.

## Preview locally

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install Jinja2==3.1.6
python scripts/build_pages.py
python scripts/check_pages.py
python -m http.server 8000 --directory dist
```

Open http://localhost:8000/ in a browser. The builder reads literal public fields from `PersonalInfo` in `app/config.py`, so edit this and the original HTML templates to update the portfolio. It writes only `dist/`, which is ignored by Git.

## Publish

1. In this repository, open Settings → Pages, set the publishing source to **GitHub Actions**.
2. Push changes to `main` (the included workflow builds and deploys automatically), or manually run **Deploy portfolio to GitHub Pages** under Actions.
3. Verify the deployment on `https://mgrygles.github.io/maryg-site/` before setting the custom domain. Configure the domain in Settings → Pages, then update web DNS records at your DNS provider (don't change nameservers or mail records). Enable HTTPS once GitHub provisions a certificate.

Do not publish credentials; no server-side contact form is included in the static build.
