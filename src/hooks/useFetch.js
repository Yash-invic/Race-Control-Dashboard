import { useState, useEffect} from 'react';

/**
 * A custom React Hook to manage data fetching, loading states, and errors.
 * @param {Function} apiFunction - The function from api.js we want to execute.
 * @param {Array} dependencies - Variables that, when changed, should trigger a re-fetch.
 */

export const useFetch = (apiFunction, dependencies = []) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const result = await apiFunction();
                setData(result);
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, dependencies);

    return { data, isLoading, error };
};
