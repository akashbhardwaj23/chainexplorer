import type { CurrentPriceType, SymbolType } from "@repo/common/type";
import axios from "axios";


export async function getTokensPrice() {
    const response = await axios.get(`https://api.g.alchemy.com/prices/v1/${process.env.ALCHEMY_TOKEN}/tokens/by-symbol?symbols=ETH&symbols=SOL`)

    const data: CurrentPriceType[] = response.data.data;
    const ETH_USD = data.find((val) => {
        let usdValue;

        if(val.symbol === 'ETH'){
            usdValue = val.prices.find(price => {
            if (price.currency === "usd") return price.value
        })
        }

        return usdValue
    })

    const SOL_USD = data.find((val) => {
        let usdValue;
        if(val.symbol === 'SOL'){
            usdValue = val.prices.find(prices => {
                if(prices.currency === "usd") return prices.value
            })
        }

        return usdValue
    })

    return {
        ETH_USD_PRICE : ETH_USD ?? 0,
        SOL_USD_PRICE : SOL_USD ?? 0
    }
}


getTokensPrice()