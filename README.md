# Youngseo Lee Casual Resume

An English, casual interactive resume and growth diary for Youngseo Lee.

## What This Is

This site is part portfolio, part resume, and part AI-assisted growth diary. It presents Youngseo as a civil-engineering-based construction job seeker, people-loving traveler, cute-things enjoyer, and AI-curious builder experimenting with tools like Codex and Claude Code.

## Structure

- `index.html`: single-page site structure
- `styles.css`: responsive visual design
- `script.js`: diary loading, filters, and scroll interactions
- `data/growth-log.json`: approved public growth diary entries
- `logs/drafts/`: private draft entries ignored by Git
- `scripts/publish-growth-log.mjs`: publishes approved drafts into the public JSON feed

## Local Preview

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080/index.html
```

Use a local server instead of opening `index.html` directly so the JSON feed can load correctly.

## Draft-First Logging

1. Create a draft JSON file inside `logs/drafts/`.
2. Review it and set `"approved": true`.
3. Run:

```bash
node scripts/publish-growth-log.mjs logs/drafts/my-entry.json
```

Only curated public fields are copied to `data/growth-log.json`. Raw prompts, private notes, account details, and full AI conversations should stay private.
