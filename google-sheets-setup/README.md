# Contact Form -> Google Sheet (Excel-Compatible) + Owner Email Alert Setup Guide

This setup connects both public forms in the application:
- **Contact Us Page** (`/contact-us` — [`ContactUsContent.tsx`](../web/components/smartphoto/ContactUsContent.tsx))
- **Homepage Enquiry Form** (`/#enquiry` — [`EnquiryForm.tsx`](../web/components/smartphoto/EnquiryForm.tsx))

to **your own Google Sheet**, so:
1. You are the **sole owner** of the spreadsheet in your Google account.
2. Every form submission automatically saves a new row containing **every field from the form**.
3. Immediately after the row is saved to the sheet, an **alert email + full copy of the record** (with a one-click button to open the sheet) is sent to **your sheet-owner email address**.
4. You can view/filter live in Google Sheets anytime, or download as Microsoft Excel (`.xlsx`) via **File -> Download -> Microsoft Excel (.xlsx)**.

---

## Columns Stored in Your Sheet

Every submission appends a row to the `Contact Submissions` tab with these exact columns:

| Column | Description |
| :--- | :--- |
| `Submission ID` | Unique reference ID (e.g. `INQ-20261211-A1B2C3`) |
| `Submitted At` | Timestamp formatted in your sheet's timezone |
| `Form Source` | `Contact Us Page` or `Homepage Enquiry Form` |
| `Full Name` | Sender's full name |
| `Work Email` | Sender's email address (also set as `Reply-To` on your alert email) |
| `Phone Number` | Sender's phone number |
| `Editing Category / Service` | Selected editing category/service (or matched scope tags) |
| `Project Details / Instructions` | Project details, volume, and instructions |
| `Attached Files` | Attached sample filenames, sizes, and download links (if uploaded) |
| `Communication Consent` | `Yes` / `No` (from Contact Us consent checkbox) |
| `Page URL` | Page URL where the form was submitted |

---

## Step 1: Create Your Spreadsheet (Owned by You)

1. Sign in to Google Drive / Google Sheets with **your own Google / Gmail account** (the exact email where you want to receive alerts).
2. Go to [https://sheets.new](https://sheets.new) to create a new blank spreadsheet.
3. Rename the spreadsheet at the top-left (for example: `LIRISHA Contact Submissions`).
4. Do **not** share edit access with anyone else — keep yourself as the sole owner.

---

## Step 2: Add the Apps Script (`Code.gs`)

1. Inside your new Google Sheet, click **Extensions -> Apps Script** in the top menu.
2. Delete any default `function myFunction() {}` code in `Code.gs`.
3. Open [`Code.gs`](./Code.gs) from this folder, copy the entire file, and paste it into the Apps Script editor.
4. *(Optional)* Review `CONFIG` at the top of `Code.gs`:
   - `NOTIFY_SHEET_OWNER`: `true` by default — automatically sends alerts to the Google account that owns the sheet.
   - `ADDITIONAL_ALERT_EMAILS`: Pre-configured as `"info@onenineimageservices.com"` so **both** the sheet owner and `info@onenineimageservices.com` receive the exact same alert & copy. You can add more comma-separated emails here anytime.
   - `OWNER_EMAIL`: Optional extra comma-separated emails if needed.
   - `WEBHOOK_SECRET`: Leave as `""` or set a random secret string (if you set one, add the exact same string to `GOOGLE_SHEET_WEBHOOK_SECRET` in `web/.env.local` and Render).
5. Click the **Save** icon (`Ctrl + S`).

---

## Step 3: Authorize & Run a 1-Click Test

1. In the Apps Script toolbar, choose **`testSetup`** in the function dropdown (next to Debug) and click **Run**.
2. Google will ask you to authorize permissions:
   - Click **Review permissions** -> select **your Google account**.
   - If you see *"Google hasn't verified this app"*, click **Advanced -> Go to <Project Name> (unsafe) -> Allow** (this is normal because it is your own private script running inside your own account).
3. Once it finishes:
   - Check your Google Sheet: a **`Contact Submissions`** tab will be created with styled headers and Row 2 filled with a test record.
   - Check your Gmail / inbox (the sheet owner's email): you will receive a **`[One Nine (LIRISHA)] New Form Record: Test Lead (...)`** alert email with a button linking directly to your sheet.
4. *(Optional)* Delete the test row (Row 2) from the sheet once you've confirmed it worked.

---

## Step 4: Deploy as a Web App

1. In the Apps Script editor, click **Deploy -> New deployment** (top right).
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure the deployment settings **exactly** as follows:
   - **Description**: `LIRISHA Contact Form Receiver v1`
   - **Execute as**: `Me (<your-email>)`
   - **Who has access**: `Anyone`
4. Click **Deploy**.
5. Copy the **Web app URL** (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

> **Important:** Whenever you edit `Code.gs` in the future, you must click **Deploy -> Manage deployments -> Edit (pencil icon) -> Version: New version -> Deploy** for changes to go live.

---

## Step 5: Connect the Web App URL to Next.js

### Local Development (`web/.env.local`)
Open `web/.env.local` and add:

```env
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
# Optional (only if you set CONFIG.WEBHOOK_SECRET in Code.gs):
GOOGLE_SHEET_WEBHOOK_SECRET=
```

Restart your Next.js dev server (`npm run dev` inside `web/`) so it picks up the new environment variable.

### Production (Render / `render.yaml`)
In your Render dashboard for the **`lirisha-web`** service -> **Environment**:
1. Add `GOOGLE_SHEET_WEBHOOK_URL` with your `https://script.google.com/macros/s/.../exec` Web App URL.
2. *(Optional)* Add `GOOGLE_SHEET_WEBHOOK_SECRET` if you configured `CONFIG.WEBHOOK_SECRET` in `Code.gs`.
3. Save and redeploy `lirisha-web`.

---

## Step 6: Verify Live Form Submission

1. Open `/contact-us` (or the homepage `#enquiry` form) in your running web app.
2. Fill in **Full Name**, **Work Email**, **Phone Number**, **Editing Category**, **Project Details**, optionally attach a sample file, and submit.
3. Confirm:
   - The form shows the confirmation message with a **Reference ID** (`INQ-...`).
   - A new row appears immediately in your **Google Sheet**.
   - An alert email with a copy of every field + an **Open Google Sheet & Check Record** button arrives in your sheet-owner email inbox.

---

## Exporting as Microsoft Excel (`.xlsx`) Anytime

Because Google Sheets is 100% Excel-compatible:
- In your Google Sheet, click **File -> Download -> Microsoft Excel (.xlsx)** anytime to download an offline Excel copy.
- Or install Google Drive for Desktop / sync via Excel Power Query if you want local Excel workbooks updated from the sheet URL.

---

## Troubleshooting

| Symptom | Fix |
| :--- | :--- |
| **"Form storage is not configured yet"** | `GOOGLE_SHEET_WEBHOOK_URL` is missing in `web/.env.local` (or Render env vars). Add it and restart/redeploy `web`. |
| **"Google Apps Script did not return valid JSON"** or HTML login page | In Apps Script **Deploy -> Manage deployments**, ensure **Who has access** is set to **`Anyone`** (not *Only myself*) and **Execute as** is **`Me`**. |
| **Row saves in Sheet, but no email arrives** | Run `testSetup` once in Apps Script to make sure `MailApp` permissions were granted, and check Spam/Promotions for the first email. If your sheet is in a Shared Drive without a single owner, set `CONFIG.OWNER_EMAIL` in `Code.gs` to your email address and redeploy a new version. |
| **Phone number shows `#ERROR!` in Sheet** | Make sure you are using the included `Code.gs`, which sets `setNumberFormat("@")` before writing values so `+1...` phone numbers stay plain text. |
