/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
async function fetchModel(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Lỗi khi gọi API: ${response.statusText}`);
    }
    const data = await response.json();
    return { data };
  } catch (error) {
    console.error("fetchModel Error:", error);
    return null; // 🔥 thêm dòng này
  }
}

export default fetchModel;
