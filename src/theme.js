// ============================================================
// THEME: shared style strings (change the look in one place)
// ============================================================
// Colours come from src/palette.css (--color-1 ... --color-10 and the roles built on them)

// Looks up images in src/assets by file name, e.g. asset('background.jpg').
// Returns undefined (instead of crashing) if the file isn't there.
const files = import.meta.glob("./assets/**/*.{png,jpg,jpeg,webp,gif,svg}", {
  eager: true,
  import: "default",
});
export const asset = (name) => files[`./assets/${name}`];

export const DISPLAY = "font-['IM_Fell_English',serif]"; // headings
export const PAGE =
  "h-[100dvh] overflow-hidden text-[color:var(--text)] font-['DM_Sans',sans-serif]"; // every screen is exactly one viewport tall (no background here: see BACKGROUND_STYLE)

// ------------------------------------------------------------
// SITE BACKGROUND (applied once, in App.jsx)
// Put your image at src/assets/background.jpg (.png or .webp also work).
// No image found -> falls back to the soft glow from palette.css.
// ------------------------------------------------------------
const BACKGROUND_FILE =
  asset("background.jpg") ??
  asset("background.png") ??
  asset("background.webp");
const OVERLAY = 45; // % of dark tint over the image (0 = none, 100 = solid colour)
const tint = `color-mix(in srgb, var(--bg) ${OVERLAY}%, transparent)`;

export const BACKGROUND_STYLE = BACKGROUND_FILE
  ? {
      backgroundImage: `linear-gradient(${tint}, ${tint}), url(${BACKGROUND_FILE})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }
  : {
      backgroundImage:
        "radial-gradient(ellipse at top, var(--glow), var(--bg) 65%)",
    };

// ------------------------------------------------------------
// CARD IMAGES: PNG frames for the swipe cards (placeholders for now)
// Files live in src/assets/. Replace them, keeping the same names,
// or change the names here.
//   mobile  -> shown below 768px wide (portrait works best)
//   desktop -> shown from 768px up   (landscape works best)
// ------------------------------------------------------------
export const CARD_IMAGES = {
  mobile: asset("paper.jpg"),
  desktop: asset("paper.jpg"),
};
