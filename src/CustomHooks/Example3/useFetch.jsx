import { useState, useEffect } from "react";

const useFetch = (URL) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const makeApiCall = async () => {
    setLoading(true);
    setIsError(false);
    try {
      const response = await fetch(URL);
      const fetchData = await response.json();
      setData(fetchData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setIsError(true);
    }
  };

  useEffect(() => {
    makeApiCall(URL);
  }, []);

  return [data, loading, isError];
};

export default useFetch;
