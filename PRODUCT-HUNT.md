# Product Hunt launch brief — Color Contrast Checker

## Готовность

Комплект готов для создания Product Hunt draft. Основные обязательные поля подготовлены: название, tagline, описание, logo, gallery image, pricing, tags и maker comment.

По официальному Product Hunt Help Center, опубликованному 1 ноября 2026 года, название должно быть до 40 символов, tagline — до 60 символов, а description — до 500 символов. Для страницы нужен квадратный logo; рекомендованный размер — 240×240 px. Также требуется минимум одна gallery image; рекомендованный размер — 1270×760 px. В Product Hunt можно добавить до трёх launch tags, а Maker comment может содержать до 5 000 символов.

## Поля для Product Hunt

**Name**

Color Contrast Checker

**Tagline**

Check color contrast against WCAG 2.2 in seconds

**Description**

Color Contrast Checker is a free, privacy-friendly tool for designers and developers who need to verify accessible text, background, and UI colors. Paste HEX values or use the picker, see the live ratio, check AA/AAA results, adjust a color just enough to pass, and share the exact pair with a URL.

**Website**

https://color-contrast-checker.github.io/

**Logo**

Use [icon-512.png](/C:/Users/anlib/Desktop/micro-projects/color-contrast-checker.github.io/public/icon-512.png). Product Hunt recommends 240×240 px; this 512×512 PNG is square and can be uploaded directly or resized by the form.

**Primary gallery image**

Use [product-hunt-gallery.png](/C:/Users/anlib/Desktop/micro-projects/color-contrast-checker.github.io/public/product-hunt-gallery.png). It is 1270×760 px and shows the product name, WCAG positioning, color pair preview, and contrast result.

**Social preview**

Use [og-image.png](/C:/Users/anlib/Desktop/micro-projects/color-contrast-checker.github.io/public/og-image.png) for link previews outside Product Hunt. It is 1200×630 px.

**Pricing**

Free

**Suggested launch tags**

Accessibility · Design Tools · Developer Tools

If the exact tag labels are not available, choose the closest available categories without adding more than three tags.

**Maker role**

I made this

**Product links**

Add the live website and the open-source GitHub repository if Product Hunt offers additional link fields:

https://github.com/Color-Contrast-Checker/color-contrast-checker.github.io

## Maker comment / post-announcement

Hi Product Hunt — I built Color Contrast Checker to make the small color decisions behind accessible interfaces easier to verify.

A gray caption can look “almost readable” and still fail WCAG AA. A brand color can work for a button background but fail with white text. A form can pass in its default state and fail when it shows an error or focus state.

Color Contrast Checker helps you test those decisions in seconds:

- Paste foreground and background HEX colors, or choose them visually.
- See the contrast ratio and WCAG 2.2 results for normal text, large text, and essential UI components.
- Adjust the foreground lightness until a failing pair reaches AA for normal text.
- Preview real text, such as a button label, caption, price, or error message.
- Copy or share the exact color pair through a URL.

Everything runs in the browser. There is no account, upload, installation, or tracking requirement.

A useful edge case to try is #777777 on #FFFFFF. It reaches 4.48:1 and fails AA for normal text. Change it to #767676 and it reaches 4.54:1 — one RGB step, but a different result.

I’d especially love feedback from designers and frontend developers on two things: which accessibility checks you want to see next, and whether the “adjust just enough to pass” workflow fits the way you review color systems.

Try it here: https://color-contrast-checker.github.io/

## Short social announcement

I launched Color Contrast Checker — a free browser tool for checking text and UI colors against WCAG 2.2 AA and AAA.

Paste HEX values, preview real text, adjust failing colors, and share the exact pair with a URL. No signup or installation required.

Try it: https://color-contrast-checker.github.io/

## Launch-day reply templates

### If someone asks who it is for

It’s aimed at designers and frontend developers who need a quick answer while working on buttons, captions, forms, themes, and component states. It is intentionally focused on color pairs, not a replacement for a full accessibility audit.

### If someone asks what makes it different

The useful part is the combination of the ratio with a real preview and a one-click adjustment path. Instead of only saying “fail,” it helps you find a nearby foreground color that reaches AA while keeping the background intact.

### If someone reports a failing pair

Thanks for testing it. Please share the two HEX values and the expected result if you can. The checker uses the WCAG relative luminance formula and keeps the full ratio for pass/fail decisions even when the UI rounds the displayed value to two decimals.

## Final pre-schedule checklist

- Confirm the live URL returns HTTP 200.
- Open the website from an incognito window and test the default checker, a shared `?fg=...&bg=...` URL, dark mode, color picker, copy button, and mobile layout.
- Upload the square icon as the logo.
- Upload `product-hunt-gallery.png` as the first gallery image.
- Add at least one more screenshot or a short screen recording if available; Product Hunt marks three or more images as a stronger launch setup.
- Set pricing to Free and choose no more than three launch tags.
- Add the maker comment before scheduling.
- Add the GitHub repository link and mark the project as open source if the Product Hunt form provides that option.
- Create a draft first. Schedule only after all required fields show as complete.

## Official reference

Product Hunt Help Center — Build your product page: https://help.producthunt.com/en/articles/17834537-4-build-your-product-page
