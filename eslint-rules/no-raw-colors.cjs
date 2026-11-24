// eslint-rules/no-raw-colors.cjs
const HEX = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/i;
const RGB = /\brgba?\(\s*(\d{1,3})\s*[, ]\s*(\d{1,3})\s*[, ]\s*(\d{1,3})/i;
const HSL = /\bhsla?\(\s*(\d{1,3})(?:deg)?\s*[, ]\s*(\d{1,3})%\s*[, ]\s*(\d{1,3})%/i;
const COLOR_PREFIX =
  "(?:bg|text|border(?:-[xytblrse])?|ring(?:-offset)?|fill|stroke|from|via|to|outline|divide|accent|caret|decoration|shadow|placeholder)";
const COLOR_NAME =
  "(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|white|black)";
const PALETTE = new RegExp(`\\b${COLOR_PREFIX}-${COLOR_NAME}\\b`);

const TOKENS = {
  paper: "#fafaf7",
  ink: "#18181b",
  muted: "#71717a",
  line: "#e4e4e7",
  brand: "#2563eb",
  tint: "#eef3ff",
  error: "#dc2626",
  ok: "#16a34a",
};

function hexToRgb(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3 || h.length === 4) {
    h = h
      .slice(0, 3)
      .split("")
      .map((c) => c + c)
      .join("");
  }
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function hslToRgb(h, s, l) {
  const sat = s / 100;
  const light = l / 100;
  const a = sat * Math.min(light, 1 - light);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return Math.round(
      255 * (light - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))),
    );
  };
  return [f(0), f(8), f(4)];
}

function nearestToken(rgb) {
  let best = null;
  let bestDist = Infinity;
  for (const [name, value] of Object.entries(TOKENS)) {
    const [tr, tg, tb] = hexToRgb(value);
    const dist = (rgb[0] - tr) ** 2 + (rgb[1] - tg) ** 2 + (rgb[2] - tb) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = name;
    }
  }
  return best;
}

// Returns { messageId, data } for the first violation in `text`, or null.
function findViolation(text) {
  const hex = text.match(HEX);
  if (hex) {
    return {
      messageId: "raw",
      data: { value: hex[0], token: nearestToken(hexToRgb(hex[0])) },
    };
  }

  const rgb = text.match(RGB);
  if (rgb) {
    const channels = [rgb[1], rgb[2], rgb[3]].map(Number);
    return {
      messageId: "raw",
      data: { value: rgb[0] + ")", token: nearestToken(channels) },
    };
  }

  const hsl = text.match(HSL);
  if (hsl) {
    const [h, s, l] = [hsl[1], hsl[2], hsl[3]].map(Number);
    return {
      messageId: "raw",
      data: { value: hsl[0] + ")", token: nearestToken(hslToRgb(h, s, l)) },
    };
  }

  const palette = text.match(PALETTE);
  if (palette) {
    return {
      messageId: "palette",
      data: { value: palette[0], tokens: Object.keys(TOKENS).join(", ") },
    };
  }

  return null;
}

module.exports = {
  meta: {
    type: "problem",
    messages: {
      raw: "Raw color {{value}}. Use a design token (nearest: {{token}}).",
      palette:
        "Palette class {{value}} bypasses the tokens. Use a token class ({{tokens}}).",
    },
    schema: [],
  },
  create(context) {
    function check(node, text) {
      const violation = findViolation(text);
      if (violation) context.report({ node, ...violation });
    }

    return {
      Literal(node) {
        if (typeof node.value === "string") check(node, node.value);
      },
      TemplateElement(node) {
        check(node, node.value.cooked ?? node.value.raw);
      },
    };
  },
};
