const BASE_URL = 'https://api.openf1.org/v1';

export const fetchRecentSessions = async () => {
  try {

    const response = await fetch(`${BASE_URL}/sessions?year=2024`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch sessions:", error);
    throw error;
  }
};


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
    return data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
  } catch (error) {
    console.error("Failed to fetch standings:", error);
    throw error;
  }
};
