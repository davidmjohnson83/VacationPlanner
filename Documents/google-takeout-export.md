# Google Takeout — Exporting Saved Places & Location History

Google Maps stores two distinct types of data that require different export methods: **Saved Places** (lists, favorites, "Want to go") and **Timeline** (location history). Each has its own export path.

---

## Exporting Saved Places (Lists, Favorites, "Want to go")

Saved places are exported via [Google Takeout](https://takeout.google.com) as CSV files.

### Steps

1. Go to [takeout.google.com](https://takeout.google.com) in a web browser
2. Click **"Deselect all"** to clear all pre-selected products
3. Scroll down and find **"Saved"** — select it
   - ⚠️ Do **not** select "Maps (your places)" — that's a different, less useful export
4. Click **"Next step"**
5. Choose your delivery method (email link is simplest), frequency (export once), and file type (`.zip`)
6. Click **"Create export"**
7. Google will email you a download link when the archive is ready

### What You Get

The `.zip` contains a folder of **CSV files** — one per list:

| File | Contents |
|------|----------|
| `Favorites.csv` | Your starred/favorited places |
| `Want to go.csv` | Your "Want to go" saved places |
| `[List name].csv` | Any custom lists you've created |

Each CSV row includes the place **name** and a **Google Maps URL** but typically does **not** include coordinates. If you need lat/lon for import into another tool, use a conversion tool such as [Takeout Tools](https://takeout.google.com) or a scripts-based geocoder.

---

## Exporting Timeline / Location History

Google Maps Timeline (location history) is now stored **on-device** rather than in the cloud, so it cannot be exported via Google Takeout. Instead, export directly from the app:

### Steps (Android or iPhone)

1. Open the **Google Maps** app
2. Tap your profile photo → **Your Timeline**
3. Tap the **⋮ menu** (three dots, top right)
4. Tap **Export Timeline data**
5. Choose a location to save the `.json` file

The exported file is a JSON document containing your full location history log.

---

## Why Takeout May Take Days or Weeks

If your Google Account has **Advanced Protection** enabled, exports are intentionally delayed — sometimes by several days or weeks.

### Why the delay exists

Advanced Protection is designed for high-risk accounts (journalists, executives, activists). The export delay is a deliberate security buffer:

- **Prevents instant data theft**: If a hacker gains access to your account, they cannot immediately download all your data. The waiting period gives you time to detect the intrusion, regain control, and cancel the export before it completes.
- **Acts as an early warning**: A pending Takeout export you didn't initiate is a signal that your account has been compromised.

### If you need data immediately

You have two options:

1. **Wait** for the export to complete — the delay is the security working as intended
2. **Temporarily unenroll** from Advanced Protection via [myaccount.google.com/security](https://myaccount.google.com/security), export immediately, then re-enroll

> ⚠️ Unenrolling from Advanced Protection reduces your account security. Only do this on a trusted device and re-enroll immediately after exporting.

---

## Quick Reference

| Data Type | Export Method | Format | Has Coordinates? |
|-----------|--------------|--------|-----------------|
| Saved places / Lists | Google Takeout → "Saved" | CSV | No (names + URLs only) |
| Timeline / Location history | Google Maps app → Export Timeline | JSON | Yes |
