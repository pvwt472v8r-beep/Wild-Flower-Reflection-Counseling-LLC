# WildFlower Reflection Counseling LLC

A responsive, dependency-free, five-page website for Christine Kayga, LPC and Clinical Supervisor. Built with semantic HTML, CSS, and JavaScript enhancements for mobile navigation and optional decorative video.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`. No build or package installation is required.

## Content and assets

- `index.html`: a focused welcome page with counseling and supervision previews.
- `counseling.html`: individual counseling, therapeutic approaches, insurance list, and related FAQs.
- `supervision.html`: LPCC supervision and inquiry guidance.
- `christine.html`: Christine's first-person bio, counseling approach and services, credentials, professional training, recognition badge, and professional profile links. Headway appears only in this page's Professional Profiles section.
- `connect.html`: Psychology Today contact options and a disabled inquiry form awaiting an approved Formspree endpoint.
- `styles.css`: Linen & Riverstone palette with warm linen pages (`#FBF5EA`), dusty turquoise cards and sticky header (`#D1E6E3`), and deep river-teal navigation text and buttons (`#214C50`). Keep the stylesheet URL version in sync across all five pages when refreshing cached styles.
- `script.js`: accessible mobile navigation, optional background video, and current copyright year.
- `contact.js`: optional Formspree submission and on-page success/error feedback.
- `image/Co Logo.jpg` and `image/WRC.jpg`: original supplied business logo and landscape photograph.
- `image/*.webp`: resized, metadata-stripped derivatives used by the site. The responsive hero sources avoid serving the large originals; the bio portrait (`image/headshot2.jpg`), recognition badge (`image/badge.jpg`), and lower logo load lazily.

The site uses system fonts and makes no requests to external font services, analytics, or embedded booking widgets. External professional profiles open in a new tab. Until the form is configured, it is disabled and the site does not collect inquiries.

Layouts adapt to phones, tablets, and desktops, with 44-pixel primary touch targets, a keyboard-operable mobile menu, native expandable FAQs, and reduced-motion support. Navigation and FAQs remain usable without JavaScript.

## Hero photos

Each photo fills the entire hero behind the text, without a gradient or tint. `object-fit: cover` crops the square originals to the hero's shape. Page-specific `--hero-position` and `--hero-mobile-position` values in `styles.css` preserve the main focal points on desktop and mobile. Light text sits over the naturally darker left side, with a small text shadow rather than a photo overlay.

Each photo has a page-specific filename prefix:

| Page | Filename prefix | Photo |
| --- | --- | --- |
| `index.html` | `home` | Mountain wildflowers |
| `christine.html` | `christine` | Evergreen trail |
| `counseling.html` | `counseling` | Alpine lake |
| `supervision.html` | `supervision` | Autumn aspens |
| `connect.html` | `connect` | Mountain ridgelines |

For replacements, export metadata-stripped 640px, 1200px, and 1600px WebP versions without changing the original aspect ratio. Update the page's `.hero-photo` intrinsic dimensions to match the fallback source, keeping `alt=""` for these decorative photos. The `sizes` value allows for the enlarged square image needed to cover tall mobile heroes. Review the crop and text contrast at mobile and desktop widths whenever replacing a photo.

## Optional background videos

Every page has one video-ready hero frame. Until approved footage is supplied, `data-src=""` remains empty: the responsive photo is displayed, the video control is hidden, and no video requests are made. Keep all essential meaning in the page text, not the decorative footage.

To enable a page's video:

1. Add a licensed, locally hosted MP4 (H.264 for broad compatibility), for example `video/counseling.mp4`. Use a short, gentle, seamless loop with no flashes, text, or audio track. Aim for 720p and no more than 2 MB; review loading on a real mobile connection before publishing.
2. In that page's `<video>` element, set `data-src="video/counseling.mp4"`. Do not add `src`, `<source>`, or `autoplay`: JavaScript attaches the source only when playback is allowed. Each page can use different footage.
3. Keep the responsive `<img>` in the same frame as the always-available fallback. Maintain empty alternative text for decorative images, and update the dimensions and responsive sources to match the new still.

Video is muted, looping, inline, and decorative. Playback is attempted only while the frame is in view and the tab is visible. A visible, keyboard-accessible Play/Pause control lets visitors stop motion; a manual pause is preserved when scrolling or switching tabs.

Reduced-motion and browser-reported data-saving preferences prevent automatic video loading and playback. Visitors can explicitly choose Play to load it anyway. Preference changes stop motion and restore the image. Autoplay denial or media errors restore the image and display an explanatory status with a retry option. With JavaScript disabled, only the image is shown.

No videos are bundled or enabled yet. The page layouts reserve their dimensions, so adding footage does not shift content.

## Checks

Run `node --test tests/*.test.cjs` for focused video and inquiry-form tests. No dependencies are required.

## Inquiry form setup

The form is intentionally disabled: its `data-endpoint` in `connect.html` is empty and its fieldset is disabled by default, including without JavaScript. Until setup is complete, visitors can use the existing Psychology Today contact options. Do not remove the disabled attribute or add an HTML form action.

Before enabling it:

1. Select and configure a Formspree account and plan appropriate for the information that could be submitted. A privacy warning cannot prevent people from sending sensitive or protected health information. Review the provider's safeguards, applicable requirements, notification delivery, and any required agreements with Christine; do not assume a standard form is HIPAA-compliant.
2. Set up Christine's recipient, confirm notifications reach her, and disable visitor autoresponse emails in Formspree. No email is sent to visitors by this website, but Formspree account settings can enable one.
3. Replace the empty `data-endpoint` in `connect.html` with the actual `https://formspree.io/f/FORM_ID` URL. The client script enables the form only for that endpoint format; the endpoint is public and must not contain credentials.
4. Test delivery and on-page confirmation with non-sensitive sample data, including invalid fields, network failure, and the counseling and supervision subjects. Confirm Christine can meet the 48-business-hour response expectation. The on-page acknowledgment appears only after Formspree accepts the submission; delivery, recipient notification, and response time depend on the configured service and practice.

The form transmits name, email, phone, subject, and message to Formspree once configured. It does not send an automatic response email itself. Do not use real client information during tests.

## Before launch

- Confirm Christine's preferred counseling intake route and supervision contact route. Configure and verify the Formspree service before enabling inquiries.
- Confirm the published credentials, bio, badge placement, and permission to publish the supplied images. No mission statement has been invented.
- Confirm location, service area, session format, fees, licensing information, and any required legal disclosures. Confirm what “waitlist” means for Optum and United before describing it more specifically.
- Confirm permission to publish the supplied images.
- Choose hosting and a domain. Any static host can serve this repository directly; for GitHub Pages, select the `main` branch and repository root after the site changes are merged.
