# نت وان / Net One

Local sample site for an in-person look at services, sample work, and prices. It is not the finished site.

## Open it

```bash
cd /home/ubuntu/net-one
npm install
NUXT_TELEMETRY_DISABLED=1 npm run dev
```

Then open http://127.0.0.1:3000/

The dev server for this sample is already defined to listen on `127.0.0.1` port `3000`. No backend is required. The contact form stays in the browser and does not send a message.

## Language

Persian is the default (`lang="fa"` `dir="rtl"`). The header switches the whole interface to English (`lang="en"` `dir="ltr"`). The choice is stored in a `net-one-locale` cookie, not in `localStorage`.

## Approved home line

Persian:

نت وان — سایت، اپ و خدمات آنلاین برای کسب‌وکارها، با قیمت شفاف و پشتیبانی آنلاین.

English:

Net One — websites, apps, and online services for businesses, with transparent pricing and online support.

Prices on the site are sample placeholders in toman, not a final quote. Portfolio cards are fictional.
