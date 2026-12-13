export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: "color-mix(in srgb, var(--bg) calc(<alpha-value> * 100%), transparent)", panel: "color-mix(in srgb, var(--panel) calc(<alpha-value> * 100%), transparent)", line: "color-mix(in srgb, var(--line) calc(<alpha-value> * 100%), transparent)", fg: "color-mix(in srgb, var(--fg) calc(<alpha-value> * 100%), transparent)", mute: "color-mix(in srgb, var(--mute) calc(<alpha-value> * 100%), transparent)", accent: "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)" },
    fontFamily: { display: ["Bricolage Grotesque", "sans-serif"], sans: ["Instrument Sans", "system-ui", "sans-serif"] },
  } },
};
