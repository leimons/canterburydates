// ============================================================
// themes
// ============================================================

const files = import.meta.glob("./assets/**/*.{png,jpg,jpeg,webp,gif,svg}", {
  eager: true,
  import: "default",
});
export const asset = (name) => files[`./assets/${name}`];

export const DISPLAY = "font-['IM_Fell_English',serif]"; // headings
export const PAGE =
  "h-[100dvh] overflow-hidden text-[color:var(--text)] font-['DM_Sans',sans-serif]"; // every screen is exactly one viewport tall (no background here: see BACKGROUND_STYLE)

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

export const CARD_IMAGES = {
  mobile: asset("paper.jpg"),
  desktop: asset("paper.jpg"),
};
