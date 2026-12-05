export const BASE_URL = process.env.REACT_APP_API_URL || "https://final-lap-trinh-web-b23dcat266.onrender.com";

/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 */
async function fetchModel(url) {
  const token = localStorage.getItem("token");
  const headers = {};
  if (token) {
    headers.Authorization = "Bearer " + token;
  }

  const response = await fetch(BASE_URL + url, { headers });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export default fetchModel;
