# Color Contrast Checker — Color Contrast Checker

Can people read your button labels, captions and error messages? **Color Contrast Checker** is a free browser tool that checks two colors against WCAG 2.2 contrast requirements and helps you find a readable combination.

[![Color Contrast Checker showing purple and lavender text samples with a contrast ratio of 6.13 to 1](public/og-image.png)](https://color-contrast-checker.github.io/)

**[Open the color contrast checker](https://color-contrast-checker.github.io/)** · [Read the WCAG guide](https://color-contrast-checker.github.io/#guide)

## See how much one shade can change

These two grays look almost identical on white. Only one passes WCAG AA for normal text.

| Text | Background | Contrast ratio | AA for normal text |
| --- | --- | ---: | --- |
| [`#777777`](https://color-contrast-checker.github.io/?fg=777777&bg=FFFFFF) | `#FFFFFF` | 4.48:1 | Fail |
| [`#767676`](https://color-contrast-checker.github.io/?fg=767676&bg=FFFFFF) | `#FFFFFF` | 4.54:1 | Pass |

[Try the first pair](https://color-contrast-checker.github.io/?fg=777777&bg=FFFFFF) and select **Adjust foreground for AA text**. Color Contrast Checker darkens the gray just enough to pass while keeping the white background intact.

## Check a design in seconds

1. **Pick your colors.** Paste HEX codes or use the color picker. Move either lightness slider to see the ratio update instantly.
2. **Read the results.** Check AA and AAA for normal and large text, plus AA for essential icons and controls.
3. **Preview your own words.** Replace the sample text with a real label or message. Swap the colors to see how the reverse combination reads.
4. **Share the exact pair.** Copy the URL from your browser’s address bar and send it to a teammate. Your custom preview text stays out of the link.

Color Contrast Checker runs in your browser. No account or installation required.

