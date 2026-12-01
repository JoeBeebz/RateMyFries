# Rate My Fries

A Flask/SQLite website for discovering restaurants and fries, sharing ratings, and submitting businesses for administrator review.

## Run locally

```powershell
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

Open http://127.0.0.1:5000. Data and the generated signing key remain in ignored `instance/` files. Existing Sprint 2 databases upgrade automatically and retain their accounts/listings/reviews. Back up the database before deployment. `flask --app app seed-demo` optionally adds three clearly fictional restaurants without reviews or users.

## Accounts and businesses

Public registration always creates a regular user. Users can review fries, edit their own profile, save/clear a private address, and submit business requests. Only administrators can directly add stores/fry options, access the request inbox, approve/reject submissions, or authorize another administrator. Pending requests are visible only to their submitter and administrators.

## Catalogue search

Homepage and directory search suggest up to six existing restaurant names, fry names and styles in total. Suggestions start with the typed text and narrow as more letters are entered. Select with a click or Arrow Up/Down and Enter, then submit the search. Full typed names also work, ignoring capitalization and extra spaces. `Wingstop` includes that restaurant's fries; `wngstop` and unselected partial names return no results. Blank search browses everything. Existing price, rating, style and nearby filters still apply. Suggestions load public names once per page and filter locally, separately from Google address suggestions.

Run the search interaction checks with `node --test tests/catalogue-search.test.cjs` alongside the Python suite.

After registering the intended first account, the trusted deployment operator runs this **once**:

```powershell
.venv\Scripts\python -m flask --app app bootstrap-admin REGISTERED_USERNAME
```

This operator-only setup refuses to run when any administrator exists. There is no web bootstrap and no default account/password. Later administrators are registered users promoted from **Admin accounts** by an existing administrator. Promotions record the authorizing administrator. The final administrator cannot delete their account until another administrator exists.

## Google location setup

Enable **Places API (New)** in a billing-enabled Google Cloud project. Configure an API-restricted server key through the deployment secret manager or this process environment; never commit it. Apply appropriate server/IP restrictions and Google quotas/budget alerts. The app sends requests from the server and never exposes the key in page source.

```powershell
# Set GOOGLE_PLACES_API_KEY in your process environment, then restart the app.
.venv\Scripts\python -m flask --app app import-kenosha
```

The import discovers restaurants serving fries in Kenosha, Wisconsin and requires at least three results. It persists only Google place IDs, retrieves business details live, and shows Google Maps/provider attribution. It creates no fabricated fry menus, prices, reviews or ratings. Google Business Profile APIs manage owned businesses; Places API is the appropriate discovery API for other businesses.

### Curated restaurant menus and photos (FRY-57)

`data/kenosha-catalogue.json` separately records 14 independently researched local/nearby restaurants, 37 published fry options, restaurant photos and 20 matching product photos. Every listing records its menu/location/photo sources and verification date. Chain photos are identified as brand imagery. The existing Tr3s Hermanos listing and user-created placeholder remain untouched because reliable menu/photo material was not verified for them. See [content sourcing and operator notes](docs/catalogue.md).

The standalone content utility uses the existing database fields, with no application/schema deployment or Google photo caching. Preview first; applying requires a consistent backup. It fills blank restaurant metadata and inserts missing fry names, retaining existing accounts, reviews, IDs and edited content. An owned/ambiguous listing conflict rolls back the entire import.

```powershell
python tools/import_catalogue.py --database instance/fries.sqlite3
python tools/import_catalogue.py --database instance/fries.sqlite3 --apply --backup-dir PATH_OUTSIDE_WEB_ROOT
```

With a configured key, search/profile/business address fields suggest addresses after three characters. The unified search accepts an address or an explicitly requested device location; an optional saved profile address is used only when selected. Addresses/coordinates are submitted in POST bodies, never inserted into search URLs or saved as search history. User-entered profile/business addresses are stored for their stated purpose. Google lookup results are not persisted. Review the linked location/privacy terms before public deployment.

Without a key, ordinary browsing, accounts, admin workflows, manual business/address entry and reviews work. Suggestions and address distance searches display a useful unavailable message. Actual Google-sourced Kenosha import and live Google acceptance checks remain blocked until configuration exists. Device radius search can use listings with existing coordinates; manually entered listings without coordinates require live address lookup.

## Sprint 5 restaurant map

Search includes an automatically loaded Google map and an accessible restaurant selector with matching fry details. Configure `GOOGLE_MAPS_BROWSER_KEY` separately from the private server Places key. This browser key is intentionally public: restrict it to Maps JavaScript API and the exact HTTP referrer origins used for review. Enable Maps JavaScript API in the existing Google project. Never reuse or expose the server key. The map loads automatically. Selecting a marker or restaurant hides other markers; clicking the map background, closing the popup or clearing selection restores them. Provider failures retain catalogue browsing and offer a retry. Missing coordinates are omitted from markers, and live Google location data is not written to SQLite. Existing exact-name search behavior and private POST location inputs are preserved.

## Validation

```powershell
.venv\Scripts\python -m pip install -r requirements-dev.txt
.venv\Scripts\python -m pytest -q
node --check static/app.js
node --test tests/address-suggestions.test.cjs
```

Tests use isolated temporary databases. They cover role escalation attempts, CSRF, owner-only profile data, request review/duplicate decisions, migrations, combined search and mocked Google success/failure responses. Live Google behavior is a separate credential-dependent acceptance check.

The JavaScript regression checks exercise autocomplete initialization, keyboard selection, independent/rotated session tokens, and device-location fallback both with and without `crypto.randomUUID`. LAN HTTP address suggestions use cryptographically random tokens through `crypto.getRandomValues`. Device geolocation still requires HTTPS (or a browser-trusted localhost origin); enter an address when it is unavailable.

## Deployment

Waitress binds to loopback. For public hosting, use HTTPS, a managed `SECRET_KEY`, `COOKIE_SECURE=1`, backups, trusted proxy configuration, and deployment-specific abuse controls. Passwords use scrypt and server-side sessions support revocation. Google endpoints share a persistent per-IP quota of 60 requests/minute; business submissions allow five/hour per account. Email verification and password reset remain future work. Address-radius searches currently resolve candidate listing addresses synchronously; larger directories will need bounded/paginated discovery and a compliant geospatial storage strategy.

## Sprint evidence

- [Requirements and Jira mapping](Requirements)
- [Sprint 2 reports](docs/sprints/sprint-2/reports/) and [demo](docs/sprints/sprint-2/demos/)
- [Sprint 3 implementation and acceptance evidence](IMPLEMENTATION.md)
- [Sprint 3 reports](docs/sprints/sprint-3/)
- [Sprint 4 reports and demo](docs/sprints/sprint-4/README.md)

## Team workflow

Check Jira before implementation. Reuse the matching story, or create it before changing code; include the Jira key in the feature branch, commits and PR. Develop on that branch, run tests, and open a PR into `main`. Have a teammate review and approve the PR before merging. Jira stories with implemented, tested code stay **In Review** until the PR is approved/merged and the acceptance check is complete. Do not bypass repository review requirements.
