/* @ds-bundle: {"format":3,"namespace":"CoffeeCigarettesDesignSystem_117198","components":[{"name":"LogoSignature","sourcePath":"components/brand/LogoSignature.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Divider","sourcePath":"components/core/Divider.jsx"},{"name":"Label","sourcePath":"components/core/Label.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"Figure","sourcePath":"components/media/Figure.jsx"},{"name":"ShowCard","sourcePath":"components/media/ShowCard.jsx"},{"name":"ContactBlock","sourcePath":"components/patterns/ContactBlock.jsx"},{"name":"PressItem","sourcePath":"components/patterns/PressItem.jsx"},{"name":"Stain","sourcePath":"components/texture/Stain.jsx"}],"sourceHashes":{"components/brand/LogoSignature.jsx":"cd35035fdcfe","components/core/Button.jsx":"ef2f5642528e","components/core/Divider.jsx":"a25d159b4949","components/core/Label.jsx":"fe2e0b4c9fe4","components/core/TextLink.jsx":"367d52496054","components/media/Figure.jsx":"2128eac2c7c6","components/media/ShowCard.jsx":"f4ff10d0866b","components/patterns/ContactBlock.jsx":"de60b439cda1","components/patterns/PressItem.jsx":"b501370fc114","components/texture/Stain.jsx":"f2d9cd5c5755","ui_kits/website/AboutPage.jsx":"6250325f5f70","ui_kits/website/ContactPage.jsx":"90f7dee19966","ui_kits/website/HomePage.jsx":"91f86e012aee","ui_kits/website/PressPage.jsx":"f2001e639ffd","ui_kits/website/ShowsPage.jsx":"659a2f57f6bb","ui_kits/website/Site.jsx":"e02b82f51d1f","ui_kits/website/WorkshopsPage.jsx":"cc184c1ae459"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CoffeeCigarettesDesignSystem_117198 = window.CoffeeCigarettesDesignSystem_117198 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LogoSignature.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LogoSignature — the wordmark locked to the bottom-left of a section or footer.
 * The collective's logo ALWAYS lives bottom-left. This component enforces that:
 * it positions absolutely into the bottom-left of its (positioned) parent, or
 * renders inline at the start of a flow when `inline` is set.
 *
 * Pass the correct variant URL via `src` (see assets/logos/*). It is never
 * resized disproportionately — width controls size, aspect ratio is preserved.
 */
function LogoSignature({
  src,
  width = 180,
  inline = false,
  offset = 'var(--gutter)',
  alt = 'coffee & cigarettes',
  style = {},
  ...rest
}) {
  const base = {
    width: typeof width === 'number' ? width + 'px' : width,
    height: 'auto',
    display: 'block'
  };
  if (inline) {
    return /*#__PURE__*/React.createElement("img", _extends({
      src: src,
      alt: alt,
      style: {
        ...base,
        ...style
      }
    }, rest));
  }
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: alt,
    className: "cc-logo-signature",
    style: {
      position: 'absolute',
      left: offset,
      bottom: offset,
      ...base,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { LogoSignature });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LogoSignature.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — square, high-contrast, uppercase. Used sparingly for genuine actions
 * (book a workshop, download a kit). Never rounded, never a gradient.
 */
function Button({
  children,
  href,
  variant = 'solid',
  // 'solid' | 'outline' | 'ghost'
  tone = 'dark',
  // 'dark' (for light bg) | 'light' (for dark bg)
  size = 'md',
  // 'sm' | 'md' | 'lg'
  disabled = false,
  style = {},
  ...rest
}) {
  const pad = size === 'lg' ? '20px 36px' : size === 'sm' ? '10px 18px' : '15px 28px';
  const fs = size === 'sm' ? 'var(--type-label-sm)' : 'var(--type-label)';
  const ink = tone === 'light' ? 'var(--cc-paper)' : 'var(--cc-black)';
  const paper = tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)';
  const variants = {
    solid: {
      background: ink,
      color: paper,
      border: '2px solid ' + ink
    },
    outline: {
      background: 'transparent',
      color: ink,
      border: '2px solid ' + ink
    },
    ghost: {
      background: 'transparent',
      color: ink,
      border: '2px solid transparent',
      paddingLeft: 0,
      paddingRight: 0
    }
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: !href ? disabled : undefined,
    className: "cc-button",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      padding: pad,
      fontFamily: 'var(--font-label)',
      fontWeight: 'var(--weight-label-strong)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-label)',
      fontSize: fs,
      lineHeight: 1,
      textDecoration: 'none',
      borderRadius: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'opacity .2s ease, background .2s ease, color .2s ease',
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Divider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Divider — the thin theatre-blue rule used as a section breath.
 * Full-width by default; set `width` for the short centered hero divider.
 */
function Divider({
  width = '100%',
  align = 'left',
  // 'left' | 'center' | 'right'
  color = 'var(--rule-accent)',
  weight = '2px',
  style = {},
  ...rest
}) {
  const margin = align === 'center' ? '0 auto' : align === 'right' ? '0 0 0 auto' : '0';
  return /*#__PURE__*/React.createElement("hr", _extends({
    className: "cc-divider",
    style: {
      border: 0,
      height: weight,
      width,
      background: color,
      margin,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Divider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Divider.jsx", error: String((e && e.message) || e) }); }

// components/core/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Label — Fira Sans uppercase, wide-tracked. Structural eyebrows, field names,
 * section signatures. The connective tissue of the layout.
 */
function Label({
  children,
  as = 'span',
  size = 'md',
  // 'sm' | 'md'
  tone = 'muted',
  // 'muted' | 'ink' | 'paper' | 'accent'
  style = {},
  ...rest
}) {
  const Tag = as;
  const color = {
    muted: 'var(--cc-gray)',
    ink: 'var(--cc-black)',
    paper: 'var(--cc-paper)',
    accent: 'var(--accent)'
  }[tone];
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: "cc-label",
    style: {
      display: 'block',
      fontFamily: 'var(--font-label)',
      fontWeight: 'var(--weight-label)',
      textTransform: 'uppercase',
      letterSpacing: size === 'sm' ? 'var(--track-label-sm)' : 'var(--track-label)',
      fontSize: size === 'sm' ? 'var(--type-label-sm)' : 'var(--type-label)',
      lineHeight: 1.3,
      color,
      margin: 0,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Label.jsx", error: String((e && e.message) || e) }); }

// components/core/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TextLink — the collective's signature link: text-only, uppercase label
 * with a thin accent rule that extends on hover. No buttons where a link will do.
 */
function TextLink({
  children,
  href = '#',
  tone = 'auto',
  // 'auto' | 'dark' | 'light' — sets default color
  arrow = true,
  size = 'md',
  // 'sm' | 'md'
  style = {},
  ...rest
}) {
  const color = tone === 'dark' ? 'var(--cc-paper)' : tone === 'light' ? 'var(--cc-black)' : 'currentColor';
  const fs = size === 'sm' ? 'var(--type-label-sm)' : 'var(--type-label)';
  const track = size === 'sm' ? 'var(--track-label-sm)' : 'var(--track-label)';
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    className: "cc-textlink",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      color,
      textDecoration: 'none',
      fontFamily: 'var(--font-label)',
      fontWeight: 'var(--weight-label-strong)',
      textTransform: 'uppercase',
      letterSpacing: track,
      fontSize: fs,
      lineHeight: 1,
      paddingBottom: '6px',
      borderBottom: '2px solid var(--accent)',
      width: 'fit-content',
      transition: 'gap .2s ease, opacity .2s ease',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, children), arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, "\u2192"));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/media/Figure.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Figure — a full-bleed black & white photograph. Images always bleed to the
 * edges of their container; there are no contained image boxes in this system.
 * Renders a grain placeholder when `src` is absent so layouts read true before
 * real photography lands.
 */
function Figure({
  src,
  alt = '',
  ratio,
  // e.g. '3 / 2', '16 / 9', '1 / 1'
  caption,
  duotone = true,
  // force black & white
  style = {},
  ...rest
}) {
  const wrap = {
    position: 'relative',
    width: '100%',
    height: ratio ? undefined : '100%',
    aspectRatio: ratio,
    overflow: 'hidden',
    background: 'var(--cc-black)',
    ...style
  };
  const imgStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    filter: duotone ? 'grayscale(1) contrast(1.06)' : 'none'
  };
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    style: wrap
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: imgStyle
  }) : /*#__PURE__*/React.createElement("div", {
    "aria-label": "photograph placeholder",
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--cc-gray)',
      fontFamily: 'var(--font-label)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-label)',
      fontSize: 'var(--type-label-sm)',
      backgroundColor: 'var(--cc-black-2)',
      backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.012) 0 2px, transparent 2px 4px),' + 'radial-gradient(circle at 50% 40%, rgba(237,232,223,.05), transparent 60%)'
    }
  }, "photograph")), caption && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: 'var(--font-body)',
      fontStyle: 'italic',
      fontSize: 'var(--type-caption)',
      color: 'var(--cc-gray)',
      marginTop: '12px'
    }
  }, caption));
}
Object.assign(__ds_scope, { Figure });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/Figure.jsx", error: String((e && e.message) || e) }); }

// components/media/ShowCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ShowCard — the collective's signature card. A full-bleed black & white
 * photograph with the title in Fira Sans Black crossing the bottom edge of the
 * image (it never sits comfortably inside one zone), then tagline, touring
 * availability and a text-only link.
 *
 * Designed to sit on a DARK surface by default (paper-colored title reads both
 * over the photo and over the page); pass tone="light" for paper surfaces.
 */
function ShowCard({
  title,
  tagline,
  touring,
  src,
  href = '#',
  cta = 'See the show',
  tone = 'dark',
  ratio = '3 / 2',
  style = {},
  ...rest
}) {
  const ink = tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)';
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Figure, {
    src: src,
    ratio: ratio,
    alt: title
  })), /*#__PURE__*/React.createElement("h3", {
    className: "cc-h2",
    style: {
      position: 'relative',
      zIndex: 2,
      marginTop: 'clamp(-3rem, -5.5vw, -4.75rem)',
      marginLeft: '0',
      paddingRight: 'var(--space-3)',
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-display)',
      lineHeight: 0.9,
      fontSize: 'var(--type-overlap)',
      color: ink,
      textWrap: 'balance'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-3)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, touring && /*#__PURE__*/React.createElement(__ds_scope.Label, {
    tone: tone === 'light' ? 'muted' : 'accent',
    size: "sm"
  }, touring), tagline && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--type-body)',
      lineHeight: 'var(--leading-body)',
      color: tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)',
      maxWidth: '46ch',
      margin: 0
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-1)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    href: href,
    tone: tone
  }, cta))));
}
Object.assign(__ds_scope, { ShowCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/ShowCard.jsx", error: String((e && e.message) || e) }); }

// components/patterns/ContactBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ContactBlock — a region contact: small uppercase region label, name in
 * Fira Sans Black, role/city + direct contact lines in Literata. No forms,
 * ever — direct contact only.
 */
function ContactBlock({
  region,
  name,
  role,
  city,
  email,
  whatsapp,
  tone = 'dark',
  style = {},
  ...rest
}) {
  const ink = tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)';
  const linkColor = 'var(--accent)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      ...style
    }
  }, rest), region && /*#__PURE__*/React.createElement(__ds_scope.Label, {
    tone: "muted"
  }, region), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-display)',
      lineHeight: 0.95,
      fontSize: 'var(--type-h2)',
      color: ink
    }
  }, name), (role || city) && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontStyle: 'italic',
      color: 'var(--cc-gray)',
      margin: 0,
      fontSize: 'var(--type-caption)'
    }
  }, [role, city].filter(Boolean).join(' · ')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)',
      marginTop: 'var(--space-1)'
    }
  }, email && /*#__PURE__*/React.createElement("a", {
    href: `mailto:${email}`,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--type-body)',
      color: ink,
      textDecoration: 'none',
      borderBottom: `1px solid ${linkColor}`,
      width: 'fit-content',
      paddingBottom: '2px'
    }
  }, email), whatsapp && /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--type-body)',
      color: ink,
      textDecoration: 'none',
      borderBottom: `1px solid ${linkColor}`,
      width: 'fit-content',
      paddingBottom: '2px'
    }
  }, "WhatsApp \xB7 ", whatsapp)));
}
Object.assign(__ds_scope, { ContactBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/ContactBlock.jsx", error: String((e && e.message) || e) }); }

// components/patterns/PressItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PressItem — a single downloadable asset on the Press page. Title in Fira Sans,
 * description in Literata, a minimal text-only download link. Separated by a
 * hairline rule, never boxed.
 */
function PressItem({
  title,
  description,
  meta,
  // e.g. "PDF · 240 KB" or "12 images · ZIP"
  href = '#',
  cta = 'Download',
  tone = 'light',
  style = {},
  ...rest
}) {
  const ink = tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)';
  const rule = tone === 'light' ? 'var(--rule-on-light)' : 'var(--rule-on-dark)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) auto',
      gap: 'var(--space-4)',
      alignItems: 'end',
      padding: 'var(--space-3) 0',
      borderTop: `1px solid ${rule}`,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      alignItems: 'baseline',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      textTransform: 'uppercase',
      letterSpacing: 'var(--track-display)',
      fontSize: 'var(--type-h3)',
      color: ink,
      lineHeight: 1
    }
  }, title), meta && /*#__PURE__*/React.createElement(__ds_scope.Label, {
    tone: "muted",
    size: "sm",
    style: {
      display: 'inline'
    }
  }, meta)), description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--type-body-sm)',
      color: tone === 'light' ? 'var(--cc-black)' : 'var(--cc-paper)',
      margin: 0,
      maxWidth: '60ch'
    }
  }, description)), /*#__PURE__*/React.createElement(__ds_scope.TextLink, {
    href: href,
    tone: tone,
    size: "sm"
  }, cta));
}
Object.assign(__ds_scope, { PressItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/patterns/PressItem.jsx", error: String((e && e.message) || e) }); }

// components/texture/Stain.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stain — a coffee-cup ring used as a graphic element. "The trace, not the
 * object." One of the three texture families (coffee stain / film grain /
 * handwriting); never combine families in one composition, and keep stains
 * sparse — a stain is a gesture, not a pattern.
 *
 * Pick the variant that contrasts the surface:
 *   *-light on dark · *-dark on paper · *-mid for mid-tone fields.
 * Purely decorative (aria-hidden) and never sits under the logo or body copy
 * where it would reduce contrast.
 */
function Stain({
  src,
  size = 320,
  opacity = 1,
  rotate = 0,
  style = {},
  ...rest
}) {
  const s = typeof size === 'number' ? size + 'px' : size;
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src,
    alt: "",
    "aria-hidden": "true",
    className: "cc-stain",
    style: {
      width: s,
      height: 'auto',
      opacity,
      transform: rotate ? `rotate(${rotate}deg)` : undefined,
      pointerEvents: 'none',
      userSelect: 'none',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Stain });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/texture/Stain.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutPage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  function Row({
    label,
    children,
    last
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 0.42fr) minmax(0, 1fr)',
        gap: 'var(--space-6)',
        padding: 'var(--space-8) 0',
        borderTop: '1px solid var(--cc-paper-line)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        alignSelf: 'start'
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)'
      }
    }, children));
  }
  function P({
    lead,
    children
  }) {
    return /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: lead ? 'var(--type-lead)' : 'var(--type-body)',
        lineHeight: lead ? 1.35 : 'var(--leading-body)',
        margin: 0,
        maxWidth: lead ? '46ch' : '62ch',
        color: 'var(--cc-black)'
      }
    }, children);
  }
  function AboutPage() {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        background: 'var(--cc-black)',
        height: 'clamp(180px, 26vh, 320px)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(50%)',
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-h1)'
      }
    }, "The", /*#__PURE__*/React.createElement("br", null), "Collective")), /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--cc-paper)',
        color: 'var(--cc-black)',
        padding: 'clamp(96px, 12vw, 180px) var(--gutter) var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(Row, {
      label: "History"
    }, /*#__PURE__*/React.createElement(P, {
      lead: true
    }, "Coffee & Cigarettes Collective was born from an artistic encounter at the Irreverente Festival in Lisbon."), /*#__PURE__*/React.createElement(P, null, "What began as a conversation between two strangers from opposite ends of the Atlantic became a working partnership: Gabriel Caropreso in S\xE3o Paulo, Maro Lesioti in Athens. The festival ended; the dialogue did not. The company formed around a single question \u2014 what can be made together when you are never in the same room?")), /*#__PURE__*/React.createElement(Row, {
      label: "Methodology"
    }, /*#__PURE__*/React.createElement(P, null, "We work bi-continentally. Rehearsals run in parallel in Athens and S\xE3o Paulo, on shared scores and improvisational prompts, and the two halves are brought together only late \u2014 sometimes only on the night."), /*#__PURE__*/React.createElement(P, null, "Distance is not an obstacle we tolerate. It is the material itself. The gaps, the time difference, the things lost in translation between two languages and two theatrical traditions \u2014 these become the texture of the work. Authorship is shared; nothing belongs to one city.")), /*#__PURE__*/React.createElement(Row, {
      label: "Founders"
    }, /*#__PURE__*/React.createElement(P, null, /*#__PURE__*/React.createElement("strong", {
      style: {
        fontWeight: 600
      }
    }, "Gabriel Caropreso"), " \u2014 director and performer based in S\xE3o Paulo, Brazil. Works across devised theatre and improvisation, with a practice rooted in Brazilian political performance."), /*#__PURE__*/React.createElement(P, null, /*#__PURE__*/React.createElement("strong", {
      style: {
        fontWeight: 600
      }
    }, "Maro Lesioti"), " \u2014 performer and dramaturg based in Athens, Greece. Trained in the Greek experimental tradition, with an interest in absence, intimacy and the unscripted.")), /*#__PURE__*/React.createElement(Row, {
      label: "Positioning"
    }, /*#__PURE__*/React.createElement(P, {
      lead: true
    }, "We make spontaneous theatre exploring intimacy, absence and contemporary forms of connection."), /*#__PURE__*/React.createElement(P, null, "We tour internationally and offer workshops in theatrical improvisation. The company is institutional in its discipline and informal in its making \u2014 political poster on the outside, two people in a room on the inside.")))));
  }
  window.CC_PAGES.about = AboutPage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactPage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  function ContactPage() {
    const {
      ContactBlock,
      Divider
    } = DS;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        minHeight: '80vh'
      }
    }, /*#__PURE__*/React.createElement("section", {
      style: {
        padding: 'var(--space-16) var(--gutter) var(--space-8)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.84,
        fontSize: 'var(--type-h1)'
      }
    }, "Booking &", /*#__PURE__*/React.createElement("br", null), "Contact"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontStyle: 'italic',
        fontSize: 'var(--type-lead)',
        color: 'var(--cc-gray)',
        maxWidth: '40ch',
        margin: 'var(--space-5) 0 0'
      }
    }, "No forms. Write to the city nearest you.")), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: '0 var(--gutter) var(--space-12)'
      }
    }, /*#__PURE__*/React.createElement(Divider, null), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--space-3) var(--space-10)',
        marginTop: 'var(--space-8)',
        alignItems: 'baseline'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)'
      }
    }, "Write to us"), /*#__PURE__*/React.createElement("a", {
      href: "mailto:eagerlywaiting.gb@gmail.com",
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-lead)',
        color: 'var(--cc-paper)',
        textDecoration: 'none',
        borderBottom: '2px solid var(--accent)',
        paddingBottom: '3px'
      }
    }, "eagerlywaiting.gb@gmail.com"), /*#__PURE__*/React.createElement("a", {
      href: "https://instagram.com/eagerly.waiting",
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-lead)',
        color: 'var(--cc-paper)',
        textDecoration: 'none',
        borderBottom: '2px solid var(--accent)',
        paddingBottom: '3px'
      }
    }, "@eagerly.waiting"))), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: '0 var(--gutter) var(--space-20)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        marginBottom: 'var(--space-6)'
      }
    }, "Or reach the city nearest you"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--space-10)',
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(ContactBlock, {
      region: "South America",
      name: "Gabriel Caropreso",
      role: "Co-founder, direction",
      city: "S\xE3o Paulo, Brazil",
      email: "eagerlywaiting.gb@gmail.com",
      whatsapp: "+55 11 99114 9592"
    }), /*#__PURE__*/React.createElement(ContactBlock, {
      region: "Europe / International",
      name: "Maro Lesioti",
      role: "Co-founder, dramaturgy",
      city: "Athens, Greece",
      email: "eagerlywaiting.gb@gmail.com",
      whatsapp: "+30 698 707 0334"
    }))));
  }
  window.CC_PAGES.contact = ContactPage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomePage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  function HomePage({
    go
  }) {
    const {
      Divider,
      TextLink,
      Figure,
      ContactBlock,
      Label,
      Stain
    } = DS;
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        minHeight: '78vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-16) var(--gutter)',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(Stain, {
      src: "../../assets/textures/stain-03-light.svg",
      size: 300,
      opacity: 0.4,
      rotate: -14,
      style: {
        position: 'absolute',
        top: '-60px',
        right: '-40px'
      }
    }), /*#__PURE__*/React.createElement(Stain, {
      src: "../../assets/textures/stain-05-light.svg",
      size: 180,
      opacity: 0.3,
      rotate: 20,
      style: {
        position: 'absolute',
        bottom: '40px',
        left: '-30px'
      }
    }), /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logos/logo-negative-beige.svg",
      alt: "coffee & cigarettes",
      style: {
        width: 'min(720px, 86%)',
        position: 'relative',
        zIndex: 1
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        margin: 'var(--space-6) 0 var(--space-5)',
        position: 'relative',
        zIndex: 1
      }
    }, /*#__PURE__*/React.createElement(Divider, {
      width: "96px",
      align: "center"
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontStyle: 'italic',
        fontSize: 'var(--type-lead)',
        color: 'var(--cc-paper)',
        maxWidth: '40ch',
        margin: 0,
        lineHeight: 1.35,
        position: 'relative',
        zIndex: 1
      }
    }, "spontaneous theatre made with truth, will and sweat.")), /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        paddingBottom: 'var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 'clamp(360px, 64vh, 720px)'
      }
    }, /*#__PURE__*/React.createElement(Figure, {
      ratio: undefined,
      src: "../../assets/photos/eagerly-waiting-burst.jpg",
      alt: "Eagerly Waiting"
    })), /*#__PURE__*/React.createElement("h2", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(42%)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.88,
        fontSize: 'var(--type-overlap)',
        color: 'var(--cc-paper)',
        margin: 0,
        maxWidth: '14ch'
      }
    }, "Eagerly", /*#__PURE__*/React.createElement("br", null), "Waiting")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
        gap: 'var(--space-6)',
        padding: '0 var(--gutter)',
        marginTop: 'clamp(72px, 9vw, 150px)',
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "accent"
    }, "Current production \xB7 S\xE3o Paulo 2024"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-body)',
        color: 'var(--cc-paper)',
        margin: 0,
        maxWidth: '52ch'
      }
    }, "Two performers build a home from chalk and breath \u2014 a window, a tree, a table drawn straight onto the cloth \u2014 and then wait for someone who may not come. A piece about absence held in a small room."), /*#__PURE__*/React.createElement(TextLink, {
      tone: "dark",
      onClick: e => {
        e.preventDefault();
        go('shows');
      }
    }, "See the show")))), /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--cc-paper)',
        color: 'var(--cc-black)',
        padding: 'var(--space-16) var(--gutter)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 0.4fr) minmax(0, 1fr)',
        gap: 'var(--space-6)',
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      as: "h2",
      style: {
        fontSize: 'var(--type-label)'
      }
    }, "The Company"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-2)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-lead)',
        lineHeight: 1.35,
        margin: 0,
        maxWidth: '50ch'
      }
    }, "An international theatre company co-founded by Gabriel Caropreso in S\xE3o Paulo and Maro Lesioti in Athens."), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-body)',
        lineHeight: 'var(--leading-body)',
        margin: 0,
        maxWidth: '60ch'
      }
    }, "Born from an artistic encounter at the Irreverente Festival in Lisbon, the collective develops spontaneous dramaturgy through a bi-continental methodology \u2014 parallel rehearsals in two cities, shared authorship, and a practice that treats distance not as an obstacle but as material."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'var(--space-2)'
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      tone: "light",
      onClick: e => {
        e.preventDefault();
        go('about');
      }
    }, "Read the full story"))))), /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        padding: 'var(--space-16) var(--gutter)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      style: {
        marginBottom: 'var(--space-6)'
      }
    }, "Booking \xB7 Direct contact"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'var(--space-8)',
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(ContactBlock, {
      region: "South America",
      name: "Gabriel Caropreso",
      city: "S\xE3o Paulo, Brazil",
      email: "eagerlywaiting.gb@gmail.com",
      whatsapp: "+55 11 99114 9592"
    }), /*#__PURE__*/React.createElement(ContactBlock, {
      region: "Europe / International",
      name: "Maro Lesioti",
      city: "Athens, Greece",
      email: "eagerlywaiting.gb@gmail.com",
      whatsapp: "+30 698 707 0334"
    }))));
  }
  window.CC_PAGES.home = HomePage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomePage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PressPage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  function Section({
    label,
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,0.34fr) minmax(0,1fr)',
        gap: 'var(--space-6)',
        padding: 'var(--space-10) 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        alignSelf: 'start'
      }
    }, label), /*#__PURE__*/React.createElement("div", null, children));
  }
  function PressPage() {
    const {
      PressItem
    } = DS;
    const QUOTES = [['“Two halves of a single nervous system, performing an ocean apart.”', 'Público · Lisbon'], ['“Spontaneous, raw, and impossible to repeat — that is the point.”', 'Kathimerini · Athens'], ['“Distance made visible, and somehow tender.”', 'Folha de S.Paulo']];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--cc-paper)',
        color: 'var(--cc-black)'
      }
    }, /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        background: 'var(--cc-black)',
        height: 'clamp(160px, 22vh, 280px)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(50%)',
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-h1)'
      }
    }, "Press")), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: 'clamp(88px, 11vw, 150px) var(--gutter) var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement(Section, {
      label: "Press releases"
    }, /*#__PURE__*/React.createElement(PressItem, {
      title: "2026 Season",
      meta: "PDF \xB7 240 KB",
      description: "Company overview, current repertoire and touring availability."
    }), /*#__PURE__*/React.createElement(PressItem, {
      title: "The Distance Between Us",
      meta: "PDF \xB7 180 KB",
      description: "Production release for the current touring work."
    })), /*#__PURE__*/React.createElement(Section, {
      label: "High-resolution photos"
    }, /*#__PURE__*/React.createElement(PressItem, {
      title: "Production Stills",
      meta: "14 images \xB7 ZIP",
      description: "Black & white photography, cleared for editorial use. Credit as supplied."
    }), /*#__PURE__*/React.createElement(PressItem, {
      title: "Portraits \u2014 Founders",
      meta: "6 images \xB7 ZIP",
      description: "Gabriel Caropreso and Maro Lesioti, press portraits."
    })), /*#__PURE__*/React.createElement(Section, {
      label: "Logo files"
    }, /*#__PURE__*/React.createElement(PressItem, {
      title: "Logo Pack",
      meta: "SVG + PNG \xB7 ZIP",
      description: "Wordmark and pictorial mark, positive and negative, all approved colourways."
    })), /*#__PURE__*/React.createElement(Section, {
      label: "Reviews & quotes"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-6)'
      }
    }, QUOTES.map(([q, src]) => /*#__PURE__*/React.createElement("blockquote", {
      key: src,
      style: {
        margin: 0,
        borderTop: '1px solid var(--cc-paper-line)',
        paddingTop: 'var(--space-3)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontStyle: 'italic',
        fontSize: 'var(--type-lead)',
        lineHeight: 1.35,
        margin: '0 0 var(--space-2)',
        color: 'var(--cc-black)',
        maxWidth: '52ch'
      }
    }, q), /*#__PURE__*/React.createElement("cite", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        fontStyle: 'normal'
      }
    }, src))))))));
  }
  window.CC_PAGES.press = PressPage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PressPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ShowsPage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  const SHOWS = [{
    id: 'eagerly-waiting',
    title: ['Eagerly', 'Waiting'],
    touring: 'São Paulo · 2024 — touring 2026',
    tagline: 'A house drawn in the dark, and the two people still waiting inside it.',
    statement: 'The work that gives the company its second name. Two performers build a home from chalk and breath — a window, a tree, a table sketched straight onto the cloth — and then wait for someone who may not come. Made in São Paulo, it is a piece about absence held in a small room: intimacy assembled, abandoned, drawn again.',
    tech: ['Duration · 60 min, no interval', 'Cast · 2 performers', 'Language · Portuguese, surtitled', 'Stage · 6×5m min, black box'],
    dates: ['São Paulo — première season · 2024', 'Touring availability · 2026 on request'],
    photo: '../../assets/photos/eagerly-waiting-embrace.jpg',
    gallery: [{
      src: '../../assets/photos/eagerly-waiting-tree.jpg',
      caption: 'Drawing the house onto the cloth — São Paulo, 2024.'
    }, {
      src: '../../assets/photos/eagerly-waiting-burst.jpg',
      caption: 'Breaking through the paper wall.'
    }, {
      src: '../../assets/photos/eagerly-waiting-text.jpg',
      caption: 'Writing in red against the light.'
    }]
  }, {
    id: 'distance',
    title: ['The Distance', 'Between Us'],
    touring: 'Touring · Europe 2026',
    tagline: 'Two performers, two cities, one rehearsal held across an ocean.',
    statement: 'A piece about absence and the forms of connection that survive it. Built simultaneously in Athens and São Paulo, the two halves meet only on the night — the seams left visible on purpose.',
    tech: ['Duration · 70 min, no interval', 'Cast · 2 performers', 'Language · Portuguese & Greek, surtitled', 'Stage · 8×6m min, black box'],
    dates: ['Athens — Onassis Stegi · Mar 2026', 'São Paulo — SESC · May 2026', 'Lisbon — Irreverente Festival · Jun 2026']
  }, {
    id: 'smoke',
    title: ['Smoke', 'Breaks'],
    touring: 'In repertoire',
    tagline: 'Five unscripted encounters in the time it takes to finish a cigarette.',
    statement: 'A suite of improvised duets staged in real time. Nothing is fixed except the length of the burn. Intimacy assembled and abandoned at the pace of a shared smoke.',
    tech: ['Duration · 55 min', 'Cast · 2–4 performers', 'Language · non-verbal', 'Stage · adaptable, found spaces'],
    dates: ['Touring availability on request']
  }, {
    id: 'irreverente',
    title: ['Irreverente'],
    touring: 'Premiered 2024',
    tagline: 'The encounter that started the company, restaged as a document.',
    statement: 'The first work — the Lisbon meeting that founded the collective, reconstructed from memory and disagreement. Where the two founders remember it differently, both versions are played.',
    tech: ['Duration · 80 min', 'Cast · 2 performers', 'Language · Portuguese, Greek & English', 'Stage · proscenium or black box'],
    dates: ['Available 2026–2027']
  }];
  function ShowEntry({
    show,
    go,
    onOpen
  }) {
    const {
      Figure,
      Label,
      TextLink
    } = DS;
    return /*#__PURE__*/React.createElement("article", {
      style: {
        marginBottom: 'var(--space-20)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 'clamp(320px, 58vh, 640px)'
      }
    }, /*#__PURE__*/React.createElement(Figure, {
      src: show.photo,
      alt: show.title.join(' ')
    })), /*#__PURE__*/React.createElement("h2", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(42%)',
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-overlap)',
        maxWidth: '16ch'
      }
    }, show.title.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, l, i < show.title.length - 1 && /*#__PURE__*/React.createElement("br", null))))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,0.42fr) minmax(0,1fr)',
        gap: 'var(--space-6)',
        padding: '0 var(--gutter)',
        marginTop: 'clamp(64px, 8vw, 130px)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "accent"
    }, show.touring), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-3)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-lead)',
        lineHeight: 1.35,
        margin: 0,
        color: 'var(--cc-paper)',
        maxWidth: '46ch'
      }
    }, show.tagline), /*#__PURE__*/React.createElement(TextLink, {
      tone: "dark",
      onClick: e => {
        e.preventDefault();
        onOpen(show.id);
      }
    }, "See the show"))));
  }
  function ShowDetail({
    show,
    onBack
  }) {
    const {
      Figure,
      Label,
      TextLink,
      Divider
    } = DS;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 0 var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 'var(--space-6) var(--gutter) 0'
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      tone: "dark",
      arrow: false,
      size: "sm",
      onClick: e => {
        e.preventDefault();
        onBack();
      }
    }, "\u2190 All shows")), /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        marginTop: 'var(--space-6)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 'clamp(360px, 62vh, 720px)'
      }
    }, /*#__PURE__*/React.createElement(Figure, {
      src: show.photo,
      alt: show.title.join(' ')
    })), /*#__PURE__*/React.createElement("h1", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(44%)',
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.84,
        fontSize: 'var(--type-display)',
        maxWidth: '14ch'
      }
    }, show.title.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, l, i < show.title.length - 1 && /*#__PURE__*/React.createElement("br", null))))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0,0.42fr) minmax(0,1fr)',
        gap: 'var(--space-6)',
        padding: '0 var(--gutter)',
        marginTop: 'clamp(80px, 10vw, 160px)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "accent"
    }, show.touring), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-lead)',
        lineHeight: 1.35,
        margin: 0,
        color: 'var(--cc-paper)',
        maxWidth: '48ch'
      }
    }, show.tagline), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-body)',
        lineHeight: 'var(--leading-body)',
        margin: 0,
        color: 'var(--cc-paper)',
        maxWidth: '60ch'
      }
    }, show.statement))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 var(--gutter)',
        marginTop: 'var(--space-12)'
      }
    }, /*#__PURE__*/React.createElement(Divider, null)), show.gallery && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'var(--space-2) var(--space-4)',
        padding: 'var(--space-10) var(--gutter) 0'
      }
    }, show.gallery.map(g => /*#__PURE__*/React.createElement("div", {
      key: g.src,
      style: {
        aspectRatio: '3 / 2'
      }
    }, /*#__PURE__*/React.createElement(Figure, {
      src: g.src,
      alt: g.caption,
      caption: g.caption
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 'var(--space-8)',
        padding: 'var(--space-8) var(--gutter) 0'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      style: {
        marginBottom: 'var(--space-2)'
      }
    }, "Technical"), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-1)'
      }
    }, show.tech.map(t => /*#__PURE__*/React.createElement("li", {
      key: t,
      style: {
        fontFamily: 'var(--font-body)',
        color: 'var(--cc-paper)',
        fontSize: 'var(--type-body-sm)'
      }
    }, t)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      style: {
        marginBottom: 'var(--space-2)'
      }
    }, "Touring dates"), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-1)'
      }
    }, show.dates.map(t => /*#__PURE__*/React.createElement("li", {
      key: t,
      style: {
        fontFamily: 'var(--font-body)',
        color: 'var(--cc-paper)',
        fontSize: 'var(--type-body-sm)'
      }
    }, t)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      style: {
        marginBottom: 'var(--space-2)'
      }
    }, "Media"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-2)'
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      tone: "dark",
      size: "sm"
    }, "Watch the trailer"), /*#__PURE__*/React.createElement(TextLink, {
      tone: "dark",
      size: "sm"
    }, "Download press kit")))));
  }
  function ShowsPage({
    go
  }) {
    const [open, setOpen] = React.useState(null);
    const show = SHOWS.find(s => s.id === open);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        paddingTop: 'var(--space-10)'
      }
    }, show ? /*#__PURE__*/React.createElement(ShowDetail, {
      show: show,
      onBack: () => setOpen(null)
    }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 var(--gutter)',
        marginBottom: 'var(--space-12)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-h1)'
      }
    }, "Shows")), SHOWS.map(s => /*#__PURE__*/React.createElement(ShowEntry, {
      key: s.id,
      show: s,
      go: go,
      onOpen: setOpen
    }))));
  }
  window.CC_PAGES.shows = ShowsPage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ShowsPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Site.jsx
try { (() => {
/* global React */
(function () {
  // Site shell — top nav (text-only, the logo lives bottom-left), client-side
  // routing between the six pages, and the global footer signature.
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  const PAGES = [{
    id: 'home',
    label: 'Home'
  }, {
    id: 'shows',
    label: 'Shows'
  }, {
    id: 'workshops',
    label: 'Workshops'
  }, {
    id: 'about',
    label: 'About'
  }, {
    id: 'press',
    label: 'Press'
  }, {
    id: 'contact',
    label: 'Contact'
  }];

  // Which surface each page opens on — drives nav colour.
  const PAGE_TONE = {
    home: 'dark',
    shows: 'dark',
    contact: 'dark',
    about: 'light',
    workshops: 'light',
    press: 'light'
  };
  function TopNav({
    current,
    go,
    tone
  }) {
    const ink = tone === 'dark' ? 'var(--cc-paper)' : 'var(--cc-black)';
    return /*#__PURE__*/React.createElement("nav", {
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 'clamp(16px, 2.5vw, 36px)',
        flexWrap: 'wrap',
        padding: '20px var(--gutter)',
        background: tone === 'dark' ? 'var(--cc-black)' : 'var(--cc-paper)',
        borderBottom: '1px solid ' + (tone === 'dark' ? 'var(--cc-black-line)' : 'var(--cc-paper-line)'),
        mixBlendMode: 'normal'
      }
    }, PAGES.map(p => {
      const active = p.id === current;
      return /*#__PURE__*/React.createElement("a", {
        key: p.id,
        href: '#' + p.id,
        onClick: e => {
          e.preventDefault();
          go(p.id);
        },
        style: {
          fontFamily: 'var(--font-label)',
          fontWeight: active ? 500 : 400,
          textTransform: 'uppercase',
          letterSpacing: 'var(--track-label)',
          fontSize: 'var(--type-label-sm)',
          color: active ? ink : 'var(--cc-gray)',
          textDecoration: 'none',
          paddingBottom: '4px',
          borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent'
        }
      }, p.label);
    }));
  }
  function Footer({
    go
  }) {
    const {
      TextLink
    } = DS;
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        position: 'relative',
        background: 'var(--cc-black)',
        color: 'var(--cc-paper)',
        padding: 'var(--space-12) var(--gutter) var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 'var(--space-6)',
        maxWidth: 'var(--content-max)'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        marginBottom: 'var(--space-2)'
      }
    }, "Navigate"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-1)'
      }
    }, PAGES.map(p => /*#__PURE__*/React.createElement("a", {
      key: p.id,
      href: '#' + p.id,
      onClick: e => {
        e.preventDefault();
        go(p.id);
      },
      style: {
        fontFamily: 'var(--font-body)',
        color: 'var(--cc-paper)',
        textDecoration: 'none',
        fontSize: 'var(--type-body-sm)'
      }
    }, p.label)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        marginBottom: 'var(--space-2)'
      }
    }, "Two cities"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontStyle: 'italic',
        color: 'var(--cc-gray)',
        fontSize: 'var(--type-body-sm)',
        margin: 0
      }
    }, "S\xE3o Paulo \xB7 Athens", /*#__PURE__*/React.createElement("br", null), "Touring internationally")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "cc-label",
      style: {
        color: 'var(--cc-gray)',
        marginBottom: 'var(--space-2)'
      }
    }, "Booking"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-1)'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "mailto:eagerlywaiting.gb@gmail.com",
      style: {
        fontFamily: 'var(--font-body)',
        color: 'var(--cc-paper)',
        textDecoration: 'none',
        fontSize: 'var(--type-body-sm)',
        borderBottom: '1px solid var(--accent)',
        width: 'fit-content',
        paddingBottom: '2px'
      }
    }, "eagerlywaiting.gb@gmail.com"), /*#__PURE__*/React.createElement("a", {
      href: "https://instagram.com/eagerly.waiting",
      style: {
        fontFamily: 'var(--font-body)',
        color: 'var(--cc-paper)',
        textDecoration: 'none',
        fontSize: 'var(--type-body-sm)',
        borderBottom: '1px solid var(--accent)',
        width: 'fit-content',
        paddingBottom: '2px'
      }
    }, "@eagerly.waiting")))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'var(--space-12)'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logos/logo-negative-beige.svg",
      alt: "coffee & cigarettes",
      style: {
        width: 'min(360px, 70%)',
        display: 'block'
      }
    })));
  }
  function Site() {
    const [page, setPage] = React.useState(() => (window.location.hash || '#home').slice(1));
    const go = id => {
      setPage(id);
      window.location.hash = id;
      window.scrollTo(0, 0);
    };
    React.useEffect(() => {
      const onHash = () => setPage((window.location.hash || '#home').slice(1));
      window.addEventListener('hashchange', onHash);
      return () => window.removeEventListener('hashchange', onHash);
    }, []);
    const tone = PAGE_TONE[page] || 'dark';
    const Page = window.CC_PAGES[page] || window.CC_PAGES.home;
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TopNav, {
      current: page,
      go: go,
      tone: tone
    }), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Page, {
      go: go
    })), /*#__PURE__*/React.createElement(Footer, {
      go: go
    }));
  }
  window.CC_Site = Site;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Site.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/WorkshopsPage.jsx
try { (() => {
/* global React */
(function () {
  const DS = window.CoffeeCigarettesDesignSystem_117198;
  window.CC_PAGES = window.CC_PAGES || {};
  const WORKSHOPS = [{
    id: 'improv',
    title: ['Spontaneous', 'Dramaturgy'],
    forWhom: 'For performers & directors',
    desc: 'A five-day intensive in the company method: building a piece from improvisation, working without a fixed script, and trusting the room. Held in Athens and São Paulo on alternating cycles.'
  }, {
    id: 'distance',
    title: ['Working', 'Across Distance'],
    forWhom: 'For companies & collectives',
    desc: 'A remote-and-in-person lab on making theatre across cities and time zones — parallel rehearsal, shared authorship and assembling work that was never made in the same room.'
  }, {
    id: 'open',
    title: ['Open Floor'],
    forWhom: 'For anyone, no experience needed',
    desc: 'A single evening of guided improvisation, open to all. No experience, no audition. Bring nothing but willingness — truth, will and sweat.'
  }];
  function WorkshopCard({
    w,
    go
  }) {
    const {
      Figure,
      Label,
      TextLink
    } = DS;
    return /*#__PURE__*/React.createElement("article", {
      style: {
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        aspectRatio: '4 / 3'
      }
    }, /*#__PURE__*/React.createElement(Figure, {
      alt: w.title.join(' ')
    })), /*#__PURE__*/React.createElement("h2", {
      style: {
        position: 'absolute',
        left: 0,
        bottom: 0,
        transform: 'translateY(44%)',
        margin: 0,
        color: 'var(--cc-black)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-h2)',
        maxWidth: '14ch'
      }
    }, w.title.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, l, i < w.title.length - 1 && /*#__PURE__*/React.createElement("br", null))))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'clamp(48px, 6vw, 84px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-2)'
      }
    }, /*#__PURE__*/React.createElement(Label, {
      tone: "muted",
      size: "sm"
    }, w.forWhom), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--type-body-sm)',
        lineHeight: 'var(--leading-body)',
        margin: 0,
        color: 'var(--cc-black)',
        maxWidth: '46ch'
      }
    }, w.desc), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'var(--space-1)'
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      tone: "light",
      size: "sm",
      onClick: e => {
        e.preventDefault();
        go('contact');
      }
    }, "How to book"))));
  }
  function WorkshopsPage({
    go
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--cc-paper)',
        color: 'var(--cc-black)'
      }
    }, /*#__PURE__*/React.createElement("section", {
      style: {
        position: 'relative',
        background: 'var(--cc-black)',
        height: 'clamp(160px, 22vh, 280px)'
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        position: 'absolute',
        left: 'var(--gutter)',
        bottom: 0,
        transform: 'translateY(50%)',
        margin: 0,
        color: 'var(--cc-paper)',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: 'var(--track-display)',
        lineHeight: 0.86,
        fontSize: 'var(--type-h1)'
      }
    }, "Workshops")), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: 'clamp(88px, 11vw, 150px) var(--gutter) var(--space-16)'
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontStyle: 'italic',
        fontSize: 'var(--type-lead)',
        color: 'var(--cc-gray)',
        maxWidth: '44ch',
        margin: '0 0 var(--space-12)'
      }
    }, "We teach the way we work \u2014 in the room, from nothing, together."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--space-10) var(--space-8)',
        maxWidth: 'var(--content-max)'
      }
    }, WORKSHOPS.map(w => /*#__PURE__*/React.createElement(WorkshopCard, {
      key: w.id,
      w: w,
      go: go
    })))));
  }
  window.CC_PAGES.workshops = WorkshopsPage;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/WorkshopsPage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.LogoSignature = __ds_scope.LogoSignature;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Divider = __ds_scope.Divider;

__ds_ns.Label = __ds_scope.Label;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Figure = __ds_scope.Figure;

__ds_ns.ShowCard = __ds_scope.ShowCard;

__ds_ns.ContactBlock = __ds_scope.ContactBlock;

__ds_ns.PressItem = __ds_scope.PressItem;

__ds_ns.Stain = __ds_scope.Stain;

})();
