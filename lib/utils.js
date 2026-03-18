/**
 * Cleans a DuckDuckGo redirect URL to extract the original destination.
 * @param {string} url - The URL to clean.
 * @returns {string} - The cleaned URL.
 */
function cleanUrl(url) {
  if (!url) return url;
  const match = url.match(/uddg=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : url;
}

/**
 * A simple delay function using Promises.
 * @param {number} ms - Milliseconds to wait.
 * @returns {Promise<void>}
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = { cleanUrl, delay };
