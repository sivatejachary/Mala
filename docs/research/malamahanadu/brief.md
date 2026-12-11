# Mala Mahanadu Portal — End-to-End Architecture & Research Brief

## Reference Sites Inspected
1. **Telugu Desam Party (`https://www.telugudesam.org/`)**
   - **Layout & Structure**: Multi-tier header (30px white top utility bar with pill links + search toggle; 140px branding midbar with left logo, 6 circular social buttons, red `Join` CTA, green `Donate` CTA, and right emblem; yellow `#FFCB05` main dropdown navbar with 3-level nested flyouts; 60px sticky compact bar on scroll + `#jeg_off_canvas` mobile drawer). Boxed `1140px` container.
   - **Homepage Modules**: Full-width Hero Carousel with Prev/Next arrows & pagination dots -> Two 3-column News Grids (Row 1 with `#FFCB05` card background and `#00A651`/`#D71920` header bars; Row 2 with `#D7D0B6` warm beige background; 4 horizontal thumbnail+title+clock-date cards + `More` link per column) -> Founder & Visionary Leader editorial banners (`40px/600` H2, `30px/500 italic` H3, `#CACACA` CTA button) -> 4-column Portrait Achievement Showcase (`4px solid #ED1C24` border, translucent color overlay, bottom `>>` links) -> 33%/67% Social Tabs + Multi-Step Personal Details Form with PDF download row -> Asymmetric 2-column YouTube Video Grid (1 large `16:9` left + 2 stacked right) -> Rich red/yellow multi-column Footer (`3x2` link grid + bottom copyright & social strip) + `.jscroll-to-top`.
   - **Typography**: `Mallanna, Helvetica, Arial, sans-serif` for Telugu & display UI.

2. **YSR Congress Party (`https://www.ysrcongress.com/`)**
   - **Layout & Structure**: Full-width top banner -> Sticky `#0747a6` primary blue navbar with 14 categories, vertical dropdowns (`#008749` hover), circular white `.social_share` utility icons, and mobile accordion drawer -> Breaking News Marquee ticker (`#f9f9f9`, logo bullets) -> Mobile hero carousel.
   - **Homepage Modules**: 3-column News + Leadership Spotlight row (left featured carousel, center 4 stacked mini-news cards + CTA, right circular portrait `border-radius: 50%` leadership carousel with bio snippet) -> 3-column Booklets / Radial-Blue Interactive Opinion Poll / Factbook row -> 3-column Top Stories / Special Stories / Live TV embed row -> Horizontal Photo Gallery & Video Gallery carousels with blue-green gradient headers -> Campaign Archives 2-column grid -> Manifestos & Programs showcase with `New` badge -> Social Network section -> `#018141` green social strip + `#0747a6` blue 3-column footer + dismissible floating `.popup` news toast + fixed `#Top` `.btn-btt` button.
   - **Typography**: `Hind Guntur`, `Noto Sans Telugu`, `Anek Telugu`, `Roboto`.

## Target Content & Data Source (`site-data`)
- **Brand**: **Mala Mahanadu** (`Empowering Communities` — *Rising With Dignity, Leading With Strength*)
- **Assets**: All 12 real assets from `malamahanadu.org` mapped into `/public/sites/malamahanadu/`.
- **Routes Mapped**:
  - `/` — Integrated Portal Homepage combining TDP & YSRCP structural patterns (multi-tier header + sticky bar, breaking ticker, hero carousel with Dr. B.R. Ambedkar & community gatherings, 3-column news/circular-leadership grid, 3-column regional/rights/youth news grid, constitutional booklets + radial-blue interactive poll + broadcast spotlight, Dr. Ambedkar & Leadership banners, 4-column Key Elements overlay showcase, horizontal gallery carousel, 33%/67% Social Tabs + Quick Membership/Donation gateway, Testimonials, multi-column rich footer, dismissible toast, scroll-to-top)
  - `/about` — About Mala Community, Vision & Mission, 3 Key Elements, 5 complete Historical Background accordions
  - `/key-persons` — All 5 leadership profiles with complete working detail modals + Leadership Message
  - `/district-persons` — Filterable 16 District Presidents directory with working `tel:` and `mailto:` links + How to Get Involved
  - `/donations` — Impact cards, tabbed payment options (Bank Transfer, UPI with QR `/sites/malamahanadu/qr.jpg`, Online Payment, Cheque, Cash), validated Donation Acknowledgment Form synced to local store, Success Modal
  - `/complaints` — Grievance guidance, Important Information, full validated Complaints Form with working file attachment, Subject, Description, Reference ID generation, synced to local store
  - `/gallery` — Tabbed Photo & Video Gallery (`All`, `Images`, `Videos`) with lightbox modal, backed by verified assets + admin CRUD store
  - `/membership` — Why Join, full Membership Application Form (73 designations, 33 Telangana districts + cascading Mandals including Komaram Bheem Asifabad, split DOB, Aadhaar/Phone validation, webcam/gallery photo upload, `localStorage` draft), live interactive `856x540px` Front & Back Digital ID Card with QR code & print-PDF support, Cancellation Rules
  - `/verify` & `/verify/[memberId]` — Public QR/ID verification portal reading pre-seeded & approved members
  - `/admin-login` & `/admin/dashboard`, `/admin/members`, `/admin/donations`, `/admin/complaints`, `/admin/gallery` — Complete interactive Admin Portal with live KPIs, approval/verification/status mutations, CSV export, and gallery CRUD
  - `/privacy-policy`, `/terms-of-service`, `/sitemap` — Complete legal & navigation pages
