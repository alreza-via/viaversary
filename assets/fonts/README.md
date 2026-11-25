# Fonts (offline option)

The deck loads **Archivo Black**, **Space Grotesk**, and **Space Mono** from
Google Fonts. If the presentation machine will be offline, self-host the fonts
here and the deck will use them instead.

## Steps

1. Download the `.woff2` files (e.g. from Google Fonts → “Download family”).
2. Put them in this folder with these names:

   | File | Weight |
   | --- | --- |
   | `ArchivoBlack-Regular.woff2` | 400 |
   | `SpaceGrotesk-Regular.woff2` | 400 |
   | `SpaceGrotesk-Bold.woff2` | 700 |
   | `SpaceMono-Regular.woff2` | 400 |
   | `SpaceMono-Bold.woff2` | 700 |

3. Open `css/style.css` and uncomment the `@font-face` block at the top.
4. Reload the deck. Without these files the deck still works, using system
   fallbacks (`Arial Black`, `Segoe UI`, `Consolas`).
