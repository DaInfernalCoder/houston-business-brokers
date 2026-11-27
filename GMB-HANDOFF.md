# Houston Business Brokers — GMB handoff

## Outcome
Local business-brokerage website + GMB pack for **Houston Business Brokers**, featuring advisor Sunny Datta (photo + credentials in footer), hosted on Cloudflare.

## Confirmed facts
- Business name: Houston Manufacturing Business Brokers (renamed 2026-11-27 from Houston Business Brokers to match the manufacturing domain)
- Service: business brokerage (selling a business, valuation, buyer/acquisition help, M&A advisory)
- City/state: Houston, Texas
- Primary domain: sellmanufacturingbusinesshouston.shop — owner switched to it 2026-11-27; Spaceship 1 yr, high privacy, auto-renew OFF, expires 2027-11-27. Cloudflare zone 5bc550640da277d848a1dc517d1791b0; www 308 → apex.
- Old domain houstonbusinessbrokers.shop (also bought 2026-11-27, auto-renew OFF): Cloudflare zone 01a2f47160f896cf6f7451d2da050796, apex+www 301 → new domain. (.com taken since 2001.)
- Phone: +1 346-724-4931 — new GHL Home Service number bought 2026-11-27 ($1.15/mo). Friendly name + whisper "Houston Manufacturing Business Brokers" (renamed 2026-11-27), Call Connect off.
- Advisor: Sunny Datta, MBA, CBI, CM&AP · Managing Partner, M&A Business Advisors® · TREC # 747658 (copied from SellHVACBusiness.com; source profile https://mabusinessadvisors.com/sunnydatta/).
- Booking link: Sunny's Calendly discovery call https://calendly.com/sunnymabusinessadvisors/new-meeting (car-detailing Cal.com link does not fit a brokerage).
- Address: deferred by owner ("no address for now"). GeoStamp + /make queue wait for it.

## Truth constraints
- No invented deals, prices, fees, customer counts, guarantees, or reviews. Testimonials only those attributed on Sunny's public advisor profile.
- Stock photos (Unsplash) are illustrative, never presented as clients or deals.
- Phone + booking only; no forms/email.

## Hosting
- GitHub: https://github.com/DaInfernalCoder/houston-business-brokers (public), push to main → Actions → Worker `houston-business-brokers` (verified 3 successful runs).
- Fallback: https://houston-business-brokers.sumit-gmb-sites.workers.dev
- Both zones Free plan; Cloudflare NS hasslo/vivienne saved at Spaceship for both domains; public propagation pending as of 2026-11-27.

## Tasks
- [x] Domains registered + verified settings
- [x] GHL number bought + named
- [x] Site built, preflight PASS, desktop/mobile QA (no overflow, no console errors)
- [x] GitHub repo + Actions deploy
- [x] Zones, apex+www custom domains, redirects, Spaceship NS
- [x] GMB pack (logo, 4 covers, 4 photos, SOURCES.txt, GMB-INFO.txt minus address)
- [ ] Verify custom-domain HTTPS after propagation (check_live.py)
- [ ] Address → GMB-INFO, GeoStamp addresses.json, /make queue
- [x] GHL routing: own IVR "IVR — M&A Business Sale" (0fc467b3…) → Venah; Slack "someone's calling to sell their business- M&A" (record: _GMB Operations/ivr/ma-business-sale-2026-11-27.json)
- [ ] TREC IABS form link (needs Sunny's completed IABS)
- [ ] Search Console Domain property TXT

## Design (rebuilt 2026-11-27)
- Industrial shop-document direction: hex-nut HB mark with torque stripe; palette machine green #47604f, safety orange #e2531f, vellum #e8e9e1, graphite #1b1c19; Big Shoulders Display / Literata / Martian Mono.
- Signature sections: parts list (who we serve), incoming-inspection sheet (what buyers check), routing sheet OP 010–060 (process), footer as drawing title block with Sunny's photo/credentials/TREC #.
- Photos: public-domain LOC Kodachromes (Palmer 1942, Hollem 1943) + Carol M. Highsmith 2014 Ship Channel aerials; credits at /credits.

## Next action
Get address + call-routing decision from Sumit; then verify custom domain once NS propagate.
