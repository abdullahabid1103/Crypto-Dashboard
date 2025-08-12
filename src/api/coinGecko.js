export async function fetchCoins() {
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false&price_change_percentage=24h`
    const response = await fetch(url)
    if(!response.ok){
        throw new Error("Failed to fetch");
    }
        return await response.json();
    }
