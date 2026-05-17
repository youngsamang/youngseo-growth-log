# Growth Log Draft Workflow

Drafts are private by default. Put draft JSON files in `logs/drafts/`, review them, then publish only approved entries.

## Draft Shape

```json
{
  "approved": true,
  "id": "2026-05-17-my-entry",
  "date": "2026-05-17",
  "title": "What I made today",
  "mood": "curious",
  "summary": "A short public reflection.",
  "built": ["One thing I built"],
  "learned": ["One thing I learned"],
  "tools": ["Codex"],
  "tags": ["AI", "Code"],
  "artifacts": [],
  "privateNote": "This field is never published by the script."
}
```

## Publish

```bash
node scripts/publish-growth-log.mjs logs/drafts/my-entry.json
```

The script copies only approved public fields into `data/growth-log.json`. Do not publish raw prompts, private notes, account details, or full AI conversations.
