<div align="center">
  <h1>🦆 ddg-lite</h1>
  <p><strong>A blazing fast, lightweight, and hybrid (ESM/CJS) DuckDuckGo search library for Node.js</strong></p>

  [![npm version](https://badge.fury.io/js/ddg-lite.svg)](https://badge.fury.io/js/ddg-lite)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

</div>

`ddg-lite` is a powerful, dependency-light web scraper for retrieving search results from DuckDuckGo Lite. Built with built-in anti-ban mechanisms like highly randomized User-Agents and programmatic delays, it is the perfect zero-configuration search API alternative for Node.js developers.

## Installation

```bash
npm install ddg-lite
```

## Usage

### Simple Usage

```javascript
const { search } = require("ddg-lite");

(async () => {
    const res = await search("gilangf3000", {
      maxPages: 2,
      delay: 1000
    });
    console.log(res.results);
})();
```

### ESM Usage (ES Modules)

Because this package is hybrid, you can use `import` natively:

```javascript
import { search, createClient } from "ddg-lite";

(async () => {
    const res = await search("gilangf3000", {
      maxPages: 1,
      delay: 1000
    });
    console.log(res.results);
})();
```

### Modular Client Usage

```javascript
const { createClient } = require("ddg-lite");
const ddg = createClient();

(async () => {
    const res = await ddg.search("openai");
    console.log(res.results);
})();
```

## Options

- `maxPages`: Number of pages to fetch (default: 3).
- `delay`: Time to wait between requests in milliseconds (default: 1500).

## Ethical Usage & Compliance

This library is designed for educational purposes and lightweight personal use. To ensure you do not violate DuckDuckGo's Terms of Service or abuse their infrastructure, please adhere to the following guidelines:

1. **Respect Rate Limits**: DuckDuckGo provides the Lite version for users with low bandwidth, not for heavy automated scraping. The built-in `delay` (default 1500ms) is crucial. **Do not** lower this delay aggressively.
2. **Identify Your Traffic**: While this library uses randomized User-Agents to function correctly, if you plan to use this for any prolonged programmatic access, consider using a custom User-Agent that identifies your bot and provides contact information.
3. **Do Not Overload Servers**: Limit the `maxPages` parameter. Fetching excessive pages puts unnecessary load on the search engine.
4. **No Commercial Use**: Do not use this scraper to build a commercial product or search API wrapper. If you need search data for commercial purposes, use an official, paid API provider.

By using this software, you agree to use it responsibly and at your own risk. The authors are not responsible for any misuse or violation of website terms of service.

## Project Structure

- `index.js`: Main entry point.
- `lib/duckduckgo.js`: Scraper logic.
- `lib/utils.js`: Utility functions.
- `lib/useragents.js`: User-Agent generator.
