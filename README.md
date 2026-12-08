# WildFlower Reflection Counseling LLC

A responsive, dependency-free, five-page website for Christine Kayga, LPC and Clinical Supervisor. Built with semantic HTML, CSS, and JavaScript enhancements for mobile navigation and optional decorative video.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`. No build or package installation is required.

## Content and assets

- `index.html`: a focused welcome page with counseling and supervision previews.
- `counseling.html`: individual counseling, therapeutic approaches, insurance list, and related FAQs.
- `supervision.html`: LPCC supervision and inquiry guidance.
- `christine.html`: Christine's first-person bio, counseling approach and services, credentials, professional training, recognition badge, and professional profile links. Headway appears only in this page's Professional Profiles section.
- `connect.html`: Psychology Today contact options for counseling and supervision, plus emergency guidance.
- `styles.css`: Linen & Riverstone palette with warm linen pages (`#FBF5EA`), dusty turquoise cards and sticky header (`#D1E6E3`), and deep river-teal navigation text and buttons (`#214C50`). Keep the stylesheet URL version in sync across all five pages when refreshing cached styles.
- `script.js`: accessible mobile navigation, optional background video, and current copyright year.
- `image/Co Logo.jpg` and `image/WRC.jpg`: original supplied business logo and landscape photograph.
- `image/*.webp`: resized, metadata-stripped derivatives used by the site. The responsive hero sources avoid serving the large originals; the bio portrait (`image/headshot2.jpg`), recognition badge (`image/badge.jpg`), and lower logo load lazily.

The site uses system fonts and makes no requests to external font services, analytics, or embedded booking widgets. External professional profiles open in a new tab. Inquiries are directed to Psychology Today; this site does not collect inquiries.

Layouts adapt to phones, tablets, and desktops, with 44-pixel primary touch targets, a keyboard-operable mobile menu, native expandable FAQs, and reduced-motion support. Navigation and FAQs remain usable without JavaScript.

## Hero photos

Each photo fills the entire hero behind the text. The homepage adds a bottom gradient to blend into the values strip and a subtle left-side shade while the video is playing for readability; the other photos have no gradient or tint. `object-fit: cover` crops the square originals to the hero's shape. Page-specific `--hero-position` and `--hero-mobile-position` values in `styles.css` preserve the main focal points on desktop and mobile. Light text has a small text shadow.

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

Every page has one video-ready hero frame. The homepage uses `video/Wildflower1.mp4`; other pages retain empty `data-src` values, so their responsive photos are displayed without video requests. Keep all essential meaning in the page text, not the decorative footage.

To enable a page's video:

1. Add a licensed, locally hosted MP4 (H.264 for broad compatibility), for example `video/counseling.mp4`. Use a short, gentle, seamless loop with no flashes, text, or audio track. Aim for 720p and no more than 2 MB; review loading on a real mobile connection before publishing.
2. In that page's `<video>` element, set `data-src="video/counseling.mp4"`. Do not add `src`, `<source>`, or `autoplay`: JavaScript attaches the source only when playback is allowed. Each page can use different footage.
3. Keep the responsive `<img>` in the same frame as the always-available fallback. Maintain empty alternative text for decorative images, and update the dimensions and responsive sources to match the new still.

Video is muted, looping, inline, and decorative. Playback is attempted only while the frame is in view and the tab is visible. A visible, keyboard-accessible Play/Pause control lets visitors stop motion; a manual pause is preserved when scrolling or switching tabs.

Reduced-motion and browser-reported data-saving preferences prevent automatic video loading and playback. Visitors can explicitly choose Play to load it anyway. Preference changes stop motion and restore the image. Autoplay denial or media errors restore the image and display an explanatory status with a retry option. With JavaScript disabled, only the image is shown.

The homepage video is 20 seconds, 720p, and approximately 8.9 MiB. Check loading on a real mobile connection and consider an optimized replacement if it is too slow. The page layout reserves its dimensions so loading footage does not shift content.

## Checks

Run `node --test tests/*.test.cjs` for focused video tests. No dependencies are required.

## Before launch

- Confirm Christine's Psychology Today profile and contact options are current and usable for counseling and supervision inquiries.
- Confirm the published credentials, bio, badge placement, and permission to publish the supplied images. No mission statement has been invented.
- Confirm location, service area, session format, fees, licensing information, and any required legal disclosures. Confirm what “waitlist” means for Optum and United before describing it more specifically.
- Confirm the intended public domain and hosting. The current GitHub Pages site publishes the `main` branch as a demo.
