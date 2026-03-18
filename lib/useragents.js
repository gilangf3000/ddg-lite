/**
 * Returns a random item from an array.
 * @param {Array} arr - The array to pick from.
 * @returns {*} - A random item.
 */
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Returns a random integer between min and max (inclusive).
 * @param {number} min - Minimum value.
 * @param {number} max - Maximum value.
 * @returns {number} - A random integer.
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generates a realistic random User-Agent string for various devices and browsers.
 * Used to avoid being blocked by search engines.
 * @returns {string} - A random User-Agent string.
 */
function generateUserAgent() {
  const windowsVersions = ["10.0", "11.0"];
  const macVersions = ["13_6", "13_5", "12_6", "11_7"];
  const androidVersions = ["10", "11", "12", "13", "14"];

  const chromeMajor = randomInt(120, 123);
  const firefoxMajor = randomInt(115, 123);
  const safariMajor = randomInt(16, 17);

  const deviceType = randomItem(["windows", "mac", "android", "iphone"]);
  let ua = "";

  if (deviceType === "windows") {
    const win = randomItem(windowsVersions);
    ua = `Mozilla/5.0 (Windows NT ${win}; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeMajor}.0.0.0 Safari/537.36`;
  }

  else if (deviceType === "mac") {
    const mac = randomItem(macVersions);
    ua = `Mozilla/5.0 (Macintosh; Intel Mac OS X ${mac}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeMajor}.0.0.0 Safari/537.36`;
  }

  else if (deviceType === "android") {
    const android = randomItem(androidVersions);
    ua = `Mozilla/5.0 (Linux; Android ${android}; SM-A515F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeMajor}.0.0.0 Mobile Safari/537.36`;
  }

  else if (deviceType === "iphone") {
    ua = `Mozilla/5.0 (iPhone; CPU iPhone OS ${randomInt(15,17)}_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${safariMajor}.0 Mobile/15E148 Safari/604.1`;
  }

  // 20% chance to return a Firefox User-Agent instead
  if (Math.random() < 0.2) {
    ua = `Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:${firefoxMajor}.0) Gecko/20100101 Firefox/${firefoxMajor}.0`;
  }

  return ua;
}

module.exports = generateUserAgent;