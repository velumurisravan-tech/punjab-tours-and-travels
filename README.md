# Punjab Tours and Travels

MVP website for **Punjab Tours and Travels**, a Delhi-based North India travel company focused on lead generation, package discovery, AI-style trip planning, and a mock admin dashboard.

## What Is Included

- Home page with premium hero image slider
- Packages listing with frontend filters
- Package details pages with gallery, itinerary, inclusions, exclusions, reviews, and sticky inquiry panel
- Destination listing and destination detail pages
- AI Trip Planner mock feature with rule-based recommendations
- Custom tour request lead form using frontend/localStorage state
- Mock admin dashboard with lead and package tables
- About Us and Contact Us pages
- Floating TravelMate AI chatbot with rule-based responses
- Floating WhatsApp CTA, scroll-to-top button, dark mode toggle, animations, and responsive layout

## Routes

This is a static single-page app using hash routes so it works reliably on S3 + CloudFront without server routing.

```text
#/
#/packages
#/packages/delhi-kashmir-family-6d
#/destinations
#/destinations/kashmir
#/ai-planner
#/custom-tour
#/admin
#/about
#/contact
```

## Project Files

- `index.html` - app shell
- `styles.css` - responsive UI styling
- `script.js` - app routing, filters, mock AI planner, chatbot, and form behavior
- `src/app.ts` - TypeScript source/types for planner logic
- `data/` - static JSON mock data
- `assets/` - local assets and favicon
- `infrastructure/cloudfront-static-site.yml` - AWS CloudFormation template for S3 + CloudFront
- `scripts/deploy-cloudfront.ps1` - upload and CloudFront invalidation script
- `404.html`, `robots.txt`, `sitemap.xml` - deployment support files

## Run Locally

Open `index.html` directly in a browser, or run:

```powershell
python -m http.server 8080
```

Then visit:

```text
http://localhost:8080
```

## Deploy To AWS CloudFront

The current deployed CloudFront URL is:

```text
https://d305rp5mnpzmcg.cloudfront.net/
```

Upload the latest website files and invalidate CloudFront:

```powershell
.\scripts\deploy-cloudfront.ps1 `
  -BucketName namaste-trails-627581621009-us-east-1 `
  -DistributionId E3UG1DLHN2I7CF
```

## Production Notes

- Current demo email: `info@punjabtoursandtravels.com`.
- Current demo phone: `+91 98765 43210`.
- Current demo WhatsApp: `+91 98765 43211`.
- Add a custom domain and ACM certificate to CloudFront when ready.
- For a real backend, connect inquiry forms and chatbot leads to API Gateway, Lambda, DynamoDB, SES, or a CRM.
- Payment, hotel, cab, flight, authentication, and real admin CRUD are intentionally not implemented in this MVP.
