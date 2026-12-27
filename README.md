# Accommodation website prototype
`npm install`, then `npm run dev`. Without `.env` values it runs in demo mode (sample data; enquiries are not sent).
Live mode: copy `.env.example` to `.env` and set the URL and website key. The key is visible in the browser, and the backend must allow your domain (CORS).
Content: `src/business/`. Photos for live stays: `stayImages` in business.json, keyed by stay ID.
Endpoints used: stays, calendar, availability, quote, enquiries, services, add-ons (public only). Stay, service and add-on details come from the list calls.
Untested against a real backend. Demo photos are Unsplash links. No online payment or booking confirmation.
