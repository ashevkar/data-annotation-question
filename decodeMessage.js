/**
 * Decodes a secret message from a published Google Doc
 * @param {string} docUrl - URL of the published Google Doc
 */
async function decodeSecretMessage(docUrl) {
  const response = await fetch(docUrl);
  const html = await response.text();

  const rowRegex = /<tr[\s\S]*?<\/tr>/g;
  const cellRegex = /<td[\s\S]*?>([\s\S]*?)<\/td>/g;

  const rows = html.match(rowRegex) || [];

  const points = [];
  let maxX = 0;
  let maxY = 0;

  for (const row of rows) {
    const cells = [...row.matchAll(cellRegex)].map(c =>
      c[1].replace(/<[^>]+>/g, "").trim()
    );

    if (cells.length === 3 && !isNaN(cells[0]) && !isNaN(cells[2])) {
      const x = parseInt(cells[0], 10);
      const char = cells[1];
      const y = parseInt(cells[2], 10);

      points.push({ x, y, char });
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }

  const grid = Array.from({ length: maxY + 1 }, () =>
    Array(maxX + 1).fill(" ")
  );

  for (const { x, y, char } of points) {
  grid[maxY - y][x] = char;
  }

  for (const row of grid) {
    console.log(row.join(""));
  }
}


const googleDocUrl = "https://docs.google.com/document/d/e/2PACX-1vTMOmshQe8YvaRXi6gEPKKlsC6UpFJSMAk4mQjLm_u1gmHdVVTaeh7nBNFBRlui0sTZ-snGwZM4DBCT/pub";
const decodeDoc = "https://docs.google.com/document/d/e/2PACX-1vRPzbNQcx5UriHSbZ-9vmsTow_R6RRe7eyAU60xIF9Dlz-vaHiHNO2TKgDi7jy4ZpTpNqM7EvEcfr_p/pub";

decodeSecretMessage(decodeDoc);
