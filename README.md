# Enchantress website

A simple website that works on phones and computers. No login, no online payment: customers order with cash on delivery, and every order goes to your Google Sheet and your email.

## What's inside

| File | What it is |
|---|---|
| `index.html` | Homepage (hero, products, story, gifts) |
| `shop.html` | All products with filters (`shop.html?cat=mist`, `care`, `pack`) |
| `product.html` | Product page (`product.html?id=mist-1`) |
| `mist.html` | Landing page for ads (`mist.html?id=mist-1`) |
| `confirm.html` | "Thank you" page after an order |
| `info.html` | Story, delivery, returns, FAQ, contact |
| `js/config.js` | **Your settings**: WhatsApp, email, order link |
| `js/products.js` | **Your products**: names, prices, photos, offers |
| `images/` | Leopards and flowers. Put product photos in `images/products/` |
| `google-apps-script/Code.gs` | The script that saves orders in Google Sheets |

## Step 1: Get orders in a Google Sheet (10 minutes)

1. Create a new Google Sheet, for example "Enchantress orders".
2. In the Sheet: **Extensions → Apps Script**.
3. Delete what's there, paste everything from `google-apps-script/Code.gs`, and write your email in `NOTIFY_EMAIL`.
4. Click **Save**, then choose `testOrder` at the top and click **Run**. Accept the permissions. You should get a test email and see a test row in the "Orders" tab.
5. Click **Deploy → New deployment → type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy** and copy the **Web app URL**.
7. Paste it in `js/config.js` → `ORDER_ENDPOINT: "paste-here"`.

**Phone notifications (optional, free):** in Telegram, message `@BotFather`, send `/newbot` and copy the token. Then send any message to your new bot, open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy the `chat` → `id` number. Put both in `Code.gs`, save, then **Deploy → Manage deployments → Edit → New version**.

## Step 2: Add your details

- `js/config.js`: your WhatsApp number (`2126…`, no `+`), email, Instagram and TikTok links.
- `js/products.js`: names, prices (numbers in dh), sizes, scent notes and the 1/2/3 offers.
- Photos: put them in `images/products/` and write the file names in `images`, e.g. `images: ["mist-1.jpg", "mist-1-b.jpg"]`. Square or portrait photos look best.
- `index.html` and `info.html`: replace the text in `[brackets]` (your story, delivery times, returns).
- Review screenshots: put them in `images/reviews/` and follow the note in `product.html` and `mist.html`.

## French / English

The site is in French and English, with a **FR | EN** switch in the header. Visitors whose phone is in English see English; everyone else sees French. Their choice is remembered.

- English page text: in the `.html` files.
- French page text: in `js/i18n.js`, in the part called `PAGE_FR`.
- French product names and descriptions: in `js/products.js`, in each product's `fr: { ... }`.
- To send people to one language, add `?lang=fr` or `?lang=en` to the link, e.g. `mist.html?id=mist-1&lang=fr`.

Your Google Sheet always gets the English product name, whatever language the customer used.

## Step 3: Put it online with Vercel (no VS Code needed)

1. On github.com: **New repository** → name it `enchantress-site` → **Create**.
2. Click **uploading an existing file**, drag in **everything inside this folder** (not the folder itself), and click **Commit changes**.
3. On vercel.com: **Add New → Project → Import** your repository → **Deploy**. No settings needed.
4. In the Vercel project: **Settings → Domains** to connect your own domain.

To change something later, edit the file on GitHub (pencil icon) and commit. Vercel updates the site by itself in about a minute.

Note: Vercel's free Hobby plan is for non-commercial use only, so a shop needs the paid Pro plan. Any other static host works too, because this site is plain HTML, CSS and JavaScript.

## Ads

Link your ads to `yoursite.com/mist.html?id=mist-1`. Orders from that page show **landing** in the "Source" column, and orders from the main site show **website** or **cart**.

## Daily routine

1. You get an email (or Telegram message) for each order.
2. Call the customer to confirm, then change **Status** in the Sheet (New → Confirmed → Shipped → Delivered).
3. Send the order with your delivery company.
