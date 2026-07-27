// We define the base URL so we don't have to type it out for every single request.
const BASE_URL = 'https://api.openf1.org/v1';

/**
 * Fetches the most recent session data from the OpenF1 API.
 * The 'async' keyword means this function will operate in the background
 * without freezing the rest of your website.
 */
export const fetchRecentSessions = async () => {
  try {
    // 'fetch' is built into modern browsers to make HTTP network requests.
    // 'await' pauses this specific function until the data arrives from the server.
    const response = await fetch(`${BASE_URL}/sessions?year=2024`);

    // If the server returns a 404 (Not Found) or 500 (Server Error), we throw an error.
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    // We must parse the raw network response into a usable JSON JavaScript object.
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch sessions:", error);
    // We throw the error again so our React components know something went wrong.
    throw error;
  }
};

/**
 * Fetches car telemetry data for a specific session.
 */
export const fetchCarData = async (sessionKey) => {
    try {
        const response = await fetch(`${BASE_URL}/car_data?session_key=${sessionKey}`);
        if (!response.ok) throw new Error('Failed to fetch car data');
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch car data:", error);
        throw error;
    }
};

const JOLPICA_BASE = 'https://api.jolpi.ca/ergast/f1';

export const fetchDriverStandings = async () => {
  try {
    const response = await fetch(`${JOLPICA_BASE}/current/driverStandings.json`);
    if (!response.ok) throw new Error(`Jolpica API Error: ${response.status}`);

    const data = await response.json();
    // We drill down into the complex JSON response to return just the array of drivers
    return data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
  } catch (error) {
    console.error("Failed to fetch standings:", error);
    throw error;
  }
};
