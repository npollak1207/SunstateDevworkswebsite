// Sunstate DevWorks brand art, taken from the master files in the
// "Sunstate DevWorks Logo" folder: the badge is Sunstate-DevWorks-Mark.svg and
// the lettering is the outlined type from Sunstate-DevWorks-Logo.ai.
//
// The lettering keeps the lockup artboard's coordinates (2402 x 956, badge at
// 0-956, letters from x=1039) so the two lines stay exactly where the designer
// set them. components/Logo.tsx composes these into the site's lockups.

export const BRAND_INK = '#17140F'
export const BRAND_ACCENT = '#F04B1F'
export const BRAND_CREAM = '#F4F1EA'

/** viewBox for markSvg() content: the badge is a 956-unit circle. */
export const MARK_VIEWBOX = '22 22 956 956'

// The badge drawing, in its own 1000-unit square (centre 500,500; the horizon at y=530).
// components/DesertHero.tsx redraws the same scene at hero scale from these.
export const BADGE_RAYS = 'M500,530 L1200.00,530.00 L1176.15,348.83 Z M500,530 L1120.91,206.78 L1016.09,57.09 Z M500,530 L901.50,-43.41 L739.41,-127.78 Z M500,530 L591.37,-164.01 L408.63,-164.01 Z M500,530 L260.59,-127.78 L98.50,-43.41 Z M500,530 L-16.09,57.09 L-120.91,206.78 Z M500,530 L-176.15,348.83 L-200.00,530.00 Z'
export const BADGE_MOUNTAINS = 'M0,1000 L0,712 L98,683 L138,647 L178,675 L262,593 L352,692 L388,671 L440,700 L500,720 L560,697 L612,662 L652,685 L755,563 L786,597 L813,598 L856,655 L883,633 L913,662 L1000,615 L1000,1000 Z'
export const BADGE_FACETS = 'M138,678 L161,693 L122,731 Z M260,627 L224,708 L262,690 L193,815 L338,715 Z M752,600 L778,704 L738,690 L807,815 L662,712 Z'
export const BADGE_CHEVRONS = 'M402,735 L275,823 L402,912 L402,877 L328,823 L402,771 Z M598,735 L725,823 L598,912 L598,877 L672,823 L598,771 Z'
export const BADGE_BRACE_LEFT = 'M409,387 C392,387 383,394 383,410 L383,446 C383,458 380,463 372,468 C380,473 383,478 383,490 L383,536 C383,560 398,573 424,573'
export const BADGE_BRACE_RIGHT = 'M591,387 C608,387 617,394 617,410 L617,446 C617,458 620,463 628,468 C620,473 617,478 617,490 L617,536 C617,560 602,573 576,573'
export const BADGE_CACTUS = 'M450,244 A50,50 0 0 1 550,244 L550,519.5 A9.5,9.5 0 0 0 569,519.5 L569,392 A48,48 0 0 1 665,392 L665,540 A75,75 0 0 1 590,615 L550,615 L550,1000 L450,1000 L450,615 L410,615 A75,75 0 0 1 335,540 L335,392 A48,48 0 0 1 431,392 L431,519.5 A9.5,9.5 0 0 0 450,519.5 Z'

/**
 * Badge markup for an <svg viewBox={MARK_VIEWBOX}>. The badge uses gradients
 * and clip paths, so `id` must be unique on the page: it prefixes their ids.
 */
export function markSvg(id: string): string {
  return `<defs><clipPath id="${id}i"><circle cx="500" cy="500" r="450"/></clipPath><clipPath id="${id}o"><circle cx="500" cy="500" r="478"/></clipPath><radialGradient id="${id}l" gradientUnits="userSpaceOnUse" cx="500" cy="530" r="470"><stop offset="0" stop-color="#FFE7BC"/><stop offset="0.38" stop-color="#FFC578"/><stop offset="0.7" stop-color="#FF974E"/><stop offset="1" stop-color="#F5602B"/></radialGradient><radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="500" cy="530" r="470"><stop offset="0" stop-color="#FF7A3D"/><stop offset="0.4" stop-color="#F04B1F"/><stop offset="0.8" stop-color="#B8341A"/><stop offset="1" stop-color="#9E2C15"/></radialGradient><radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="500" cy="530" r="460"><stop offset="0" stop-color="#FF974E"/><stop offset="0.55" stop-color="#F04B1F"/><stop offset="1" stop-color="#B8341A"/></radialGradient></defs><g><circle cx="500" cy="500" r="478" fill="#17140F"/><g clip-path="url(#${id}i)"><rect x="0" y="0" width="1000" height="530" fill="url(#${id}l)"/><path d="${BADGE_RAYS}" fill="url(#${id}r)"/><rect x="0" y="530" width="1000" height="470" fill="url(#${id}g)"/><path d="${BADGE_MOUNTAINS}" fill="#17140F"/><path d="${BADGE_FACETS}" fill="#F04B1F"/><path d="${BADGE_CHEVRONS}" fill="#F04B1F"/></g><g clip-path="url(#${id}o)"><path d="${BADGE_CACTUS}" fill="none" stroke="#F4F1EA" stroke-width="40" stroke-linejoin="round"/><path d="${BADGE_CACTUS}" fill="#17140F"/><line x1="500" y1="243" x2="500" y2="1000" stroke="#FF7A3D" stroke-width="22" stroke-linecap="round"/><path d="${BADGE_BRACE_LEFT}" fill="none" stroke="#FF7A3D" stroke-width="20" stroke-linejoin="miter" stroke-miterlimit="6"/><path d="${BADGE_BRACE_RIGHT}" fill="none" stroke="#FF7A3D" stroke-width="20" stroke-linejoin="miter" stroke-miterlimit="6"/></g></g>`
}

/** "Sunstate", first line of the lockup. */
export const SUNSTATE_PATH =
  'M1039.2 357.8L1053.3 326.5C1068.5 337.5 1091.1 345.2 1112.7 345.2C1137.3 345.2 1147.4 337 1147.4 326C1147.4 292.3 1042.8 315.4 1042.8 248.6C1042.8 218 1067.4 192.6 1118.6 192.6C1141.2 192.6 1164.3 198 1181 208.5L1168.2 240.1C1151.5 230.6 1134.3 226 1118.3 226C1093.7 226 1084.1 235.2 1084.1 246.5C1084.1 279.7 1188.7 256.8 1188.7 322.9C1188.7 352.9 1163.8 378.6 1112.4 378.6C1083.9 378.6 1055.1 370.2 1039.2 357.8ZM1353.7 237.3L1353.7 375.6L1315.7 375.6L1315.7 359.1C1305.2 371.2 1289.7 377.6 1272.8 377.6C1238.1 377.6 1213.7 358.1 1213.7 315.4L1213.7 237.3L1253.8 237.3L1253.8 309.5C1253.8 332.6 1264 342.9 1281.8 342.9C1300.3 342.9 1313.6 331.1 1313.6 305.7L1313.6 237.3L1353.7 237.3ZM1532.4 296.4L1532.4 375.6L1492.3 375.6L1492.3 302.6C1492.3 280.2 1482 269.9 1464.2 269.9C1445 269.9 1431.1 281.8 1431.1 307.2L1431.1 375.6L1391 375.6L1391 237.3L1429.3 237.3L1429.3 253.5C1440.1 241.7 1456.3 235.2 1475 235.2C1507.7 235.2 1532.4 254.3 1532.4 296.4ZM1555.2 362.7L1568.6 333.9C1580.9 341.9 1599.7 347.3 1616.6 347.3C1635.1 347.3 1642.1 342.4 1642.1 334.7C1642.1 312.1 1558.6 335.2 1558.6 280C1558.6 253.7 1582.2 235.2 1622.6 235.2C1641.6 235.2 1662.6 239.6 1675.8 247.3L1662.4 275.8C1648.8 268.1 1635.1 265.6 1622.6 265.6C1604.6 265.6 1596.9 271.2 1596.9 278.4C1596.9 302.1 1680.4 279.2 1680.4 333.7C1680.4 359.4 1656.5 377.6 1615.1 377.6C1591.7 377.6 1568.1 371.2 1555.2 362.7ZM1794.2 368.9C1786 374.8 1773.9 377.6 1761.6 377.6C1729 377.6 1709.9 360.9 1709.9 328L1709.9 271.2L1688.6 271.2L1688.6 240.4L1709.9 240.4L1709.9 206.7L1750 206.7L1750 240.4L1784.5 240.4L1784.5 271.2L1750 271.2L1750 327.5C1750 339.3 1756.5 345.7 1767.2 345.7C1773.2 345.7 1779.1 343.9 1783.4 340.6L1794.2 368.9ZM1899.1 331.9L1899.1 317.7L1871.6 317.7C1852.8 317.7 1846.9 324.7 1846.9 333.9C1846.9 343.9 1855.4 350.6 1869.5 350.6C1882.9 350.6 1894.5 344.5 1899.1 331.9ZM1939.2 296.7L1939.2 375.6L1901.7 375.6L1901.7 358.3C1894.2 370.9 1879.8 377.6 1859.5 377.6C1827.1 377.6 1807.9 359.6 1807.9 335.7C1807.9 311.3 1825.1 294.3 1867.2 294.3L1899.1 294.3C1899.1 277.1 1888.8 267.1 1867.2 267.1C1852.6 267.1 1837.4 272 1827.4 280L1813 251.9C1828.2 241.1 1850.5 235.2 1872.6 235.2C1914.8 235.2 1939.2 254.8 1939.2 296.7ZM2064.6 368.9C2056.4 374.8 2044.3 377.6 2032 377.6C1999.3 377.6 1980.3 360.9 1980.3 328L1980.3 271.2L1959 271.2L1959 240.4L1980.3 240.4L1980.3 206.7L2020.4 206.7L2020.4 240.4L2054.8 240.4L2054.8 271.2L2020.4 271.2L2020.4 327.5C2020.4 339.3 2026.8 345.7 2037.6 345.7C2043.5 345.7 2049.4 343.9 2053.8 340.6L2064.6 368.9ZM2112.4 294.3L2180.5 294.3C2177.7 276.9 2164.6 265.6 2146.6 265.6C2128.3 265.6 2115.2 276.6 2112.4 294.3ZM2217.5 317.7L2112.9 317.7C2116.8 335 2131.4 345.5 2152.5 345.5C2167.1 345.5 2177.7 341.1 2187.2 332.1L2208.5 355.3C2195.7 369.9 2176.4 377.6 2151.5 377.6C2103.7 377.6 2072.6 347.5 2072.6 306.4C2072.6 265 2104.2 235.2 2146.3 235.2C2186.9 235.2 2218.3 262.5 2218.3 306.9C2218.3 310 2217.8 314.4 2217.5 317.7Z'

/** "DevWorks", second line of the lockup, set on a baseline 270 units below "Sunstate". */
export const DEVWORKS_PATH =
  'M1118.8 611.6C1154.6 611.6 1178 590.3 1178 555.9C1178 521.4 1154.6 500.1 1118.8 500.1L1080.8 500.1L1080.8 611.6L1118.8 611.6ZM1039.2 465.9L1120.9 465.9C1179.8 465.9 1220.1 501.4 1220.1 555.9C1220.1 610.4 1179.8 645.8 1120.9 645.8L1039.2 645.8L1039.2 465.9ZM1278.2 564.6L1346.3 564.6C1343.5 547.1 1330.4 535.8 1312.4 535.8C1294.1 535.8 1281 546.9 1278.2 564.6ZM1383.3 588L1278.7 588C1282.5 605.2 1297.2 615.8 1318.3 615.8C1332.9 615.8 1343.5 611.4 1353 602.4L1374.3 625.5C1361.4 640.2 1342.2 647.9 1317.2 647.9C1269.4 647.9 1238.3 617.8 1238.3 576.7C1238.3 535.3 1270 505.5 1312.1 505.5C1352.7 505.5 1384.1 532.7 1384.1 577.2C1384.1 580.3 1383.6 584.7 1383.3 588ZM1545.5 507.6L1487.1 645.8L1445.7 645.8L1387.7 507.6L1429 507.6L1467.3 601.6L1506.9 507.6L1545.5 507.6ZM1836.6 465.9L1777.8 645.8L1733.1 645.8L1693.5 524L1652.6 645.8L1608.2 645.8L1549.1 465.9L1592.2 465.9L1632.8 592.4L1675.2 465.9L1713.8 465.9L1754.9 593.4L1796.8 465.9L1836.6 465.9ZM1947.7 576.7C1947.7 552.8 1932.5 538.4 1912.5 538.4C1892.4 538.4 1877 552.8 1877 576.7C1877 600.6 1892.4 615 1912.5 615C1932.5 615 1947.7 600.6 1947.7 576.7ZM1836.4 576.7C1836.4 535.1 1868.5 505.5 1912.5 505.5C1956.4 505.5 1988.3 535.1 1988.3 576.7C1988.3 618.3 1956.4 647.9 1912.5 647.9C1868.5 647.9 1836.4 618.3 1836.4 576.7ZM2100.8 505.5L2100.8 542.5C2097.5 542.2 2094.9 542 2091.8 542C2069.7 542 2055.1 554.1 2055.1 580.5L2055.1 645.8L2015 645.8L2015 507.6L2053.3 507.6L2053.3 525.8C2063.1 512.4 2079.5 505.5 2100.8 505.5ZM2184.1 591.6L2164.8 610.6L2164.8 645.8L2124.7 645.8L2124.7 455.1L2164.8 455.1L2164.8 563.1L2223.4 507.6L2271.2 507.6L2213.7 566.1L2276.4 645.8L2227.8 645.8L2184.1 591.6ZM2276.4 633L2289.7 604.2C2302.1 612.2 2320.8 617.6 2337.8 617.6C2356.3 617.6 2363.2 612.7 2363.2 605C2363.2 582.3 2279.7 605.5 2279.7 550.2C2279.7 524 2303.4 505.5 2343.7 505.5C2362.7 505.5 2383.8 509.9 2396.9 517.6L2383.5 546.1C2369.9 538.4 2356.3 535.8 2343.7 535.8C2325.7 535.8 2318 541.5 2318 548.7C2318 572.3 2401.5 549.4 2401.5 603.9C2401.5 629.6 2377.6 647.9 2336.2 647.9C2312.9 647.9 2289.2 641.5 2276.4 633Z'

/* ---------------------------------------------------------------- lockups */

// Inline lockup (nav, share image): the badge, then both words on one line.
// Measured in badge heights; the cap height comes out at 0.3 of the badge.
export const INLINE_GAP = 0.28
export const INLINE_WORD_HEIGHT = 0.323
export const INLINE_WORD_VIEWBOX = '1039 185 2631 194'
export const INLINE_WORD_WIDTH = (INLINE_WORD_HEIGHT * 2631) / 194
/** Moves "DevWorks" up onto the "Sunstate" baseline, one word space along. */
export const DEVWORKS_INLINE = 'translate(1268 -270)'

// Stacked lockup (footer): the master's two-line lockup without its tagline,
// which is unreadable at web sizes. The words drop 58 units to sit centred
// on the badge now that the tagline no longer hangs below them.
export const STACKED_VIEWBOX = '0 0 2402 956'
export const STACKED_WORDS = 'translate(0 58)'

/** The inline lockup as a standalone SVG document, for images (the share card). */
export function inlineLockupSvg(tone: 'dark' | 'light' = 'dark'): string {
  const h = 956
  const w = h * (1 + INLINE_GAP + INLINE_WORD_WIDTH)
  const wh = h * INLINE_WORD_HEIGHT
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<svg width="${h}" height="${h}" viewBox="${MARK_VIEWBOX}">${markSvg('m')}</svg>` +
    `<svg x="${h * (1 + INLINE_GAP)}" y="${(h - wh) / 2}" width="${h * INLINE_WORD_WIDTH}" height="${wh}" viewBox="${INLINE_WORD_VIEWBOX}">` +
    `<path d="${SUNSTATE_PATH}" fill="${tone === 'light' ? BRAND_CREAM : BRAND_INK}"/>` +
    `<path d="${DEVWORKS_PATH}" fill="${BRAND_ACCENT}" transform="${DEVWORKS_INLINE}"/>` +
    `</svg></svg>`
}
