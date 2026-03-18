const axios = require("axios");
const { wrapper } = require("axios-cookiejar-support");
const { CookieJar } = require("tough-cookie");
const { search } = require("./lib/duckduckgo");

/**
 * Creates a configured DuckDuckGo search client.
 * @returns {object} - An object containing the search function.
 */
function createClient() {
  const jar = new CookieJar();
  const axiosClient = wrapper(axios.create({ jar }));

  return {
    /**
     * Searches DuckDuckGo Lite.
     * @param {string} query - The search query.
     * @param {object} options - Search options (maxPages, delay).
     * @returns {Promise<object>}
     */
    search: (query, options) => search(axiosClient, query, options),
  };
}

// Export a default search function for backward compatibility
const defaultClient = createClient();

module.exports = {
  createClient,
  search: defaultClient.search,
};