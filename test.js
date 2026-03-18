const { search } = require("./index");

/**
 * Example usage of the DuckDuckGo search library.
 */
async function runTest() {
  const query = "gilangf3000";
  console.log(`Searching for: "${query}"...`);

  try {
    const res = await search(query, {
      maxPages: 2,
      delay: 1000,
    });

    // Full results for debugging
    console.log(JSON.stringify(res, null, 2));

  } catch (err) {
    console.error(`Search failed: ${err.message}`);
  }
}

runTest();