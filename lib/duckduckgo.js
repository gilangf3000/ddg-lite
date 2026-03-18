const cheerio = require("cheerio");
const { cleanUrl, delay } = require("./utils");
const generateUserAgent = require("./useragents");

/**
 * Fetches a single page of results from DuckDuckGo Lite.
 * @param {object} client - The axios client with cookie support.
 * @param {object} params - The search parameters.
 * @param {string} ua - The User-Agent string.
 * @returns {Promise<{results: Array, nextParams: object|null}>}
 */
async function fetchPage(client, params, ua) {
  try {
    const res = await client.post(
      "https://lite.duckduckgo.com/lite/",
      new URLSearchParams(params).toString(),
      {
        headers: {
          accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "accept-language": "en-US,en;q=0.9",
          "content-type": "application/x-www-form-urlencoded",
          origin: "https://lite.duckduckgo.com",
          referer: "https://lite.duckduckgo.com/",
          "user-agent": ua,
        },
        timeout: 15000,
        validateStatus: () => true,
      }
    );

    if (res.status !== 200) return { results: [], nextParams: null };

    const $ = cheerio.load(res.data);
    const results = [];

    $("table tr").each((i, el) => {
      const link = $(el).find("a");

      if (link.length > 0) {
        const title = link.text().trim();
        const url = cleanUrl(link.attr("href"));

        const snippet = $(el)
          .next()
          .find("td")
          .text()
          .trim();

        if (title && url && /^https?:\/\//.test(url)) {
          results.push({ title, url, snippet });
        }
      }
    });

    let nextParams = null;
    $("form").each((i, form) => {
      const data = {};
      $(form)
        .find("input")
        .each((i, input) => {
          const name = $(input).attr("name");
          const value = $(input).attr("value") || "";
          if (name) data[name] = value;
        });

      if (data.q && data.s && data.vqd) {
        nextParams = data;
      }
    });

    return { results, nextParams };
  } catch (error) {
    console.error(`Error fetching page: ${error.message}`);
    return { results: [], nextParams: null };
  }
}

/**
 * Searches DuckDuckGo Lite for the given query.
 * @param {object} client - The axios client with cookie support.
 * @param {string} query - The search query.
 * @param {object} options - Search options (maxPages, delay).
 * @returns {Promise<object>} - Search results.
 */
async function search(client, query = "hai", options = {}) {
  const maxPages = options.maxPages || 3;
  const pollDelay = options.delay || 1500;
  const ua = generateUserAgent();

  // Initialize session
  await client.get("https://lite.duckduckgo.com/lite/", {
    headers: { "user-agent": ua },
  });

  let params = { q: query, kl: "id-en" };
  let allResults = [];
  let page = 0;

  while (page < maxPages) {
    const { results, nextParams } = await fetchPage(client, params, ua);

    if (!results.length) break;

    allResults.push(...results);
    if (!nextParams) break;

    params = nextParams;
    page++;

    await delay(pollDelay);
  }

  return {
    total: allResults.length,
    pages: page,
    results: allResults,
  };
}

module.exports = { search };
