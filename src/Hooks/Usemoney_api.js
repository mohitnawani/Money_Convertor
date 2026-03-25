import { useEffect, useState } from 'react'

const Usemoney_api = (currency) => {

  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency.toLowerCase()}.json`
        )
        const jsonData = await response.json()
        setData(jsonData[currency.toLowerCase()])  // ✅ lowercase key
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    fetchData();
  }, [currency]);

  return data;
}

export default Usemoney_api