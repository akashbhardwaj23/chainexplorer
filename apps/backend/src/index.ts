import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { getCurrentEthGasPrice, getEthBlockLatest, getLatestEthBlockNumber } from "./eth";
import type { EthBlocksType, SolBlocksType, SymbolType } from "@repo/common/type"
import { getBlockDetails, getLatestSolanaBlock, getSolanaTokenSupply } from "./solana";
import { getTokensPrice } from "./lib";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

const ethBlocks: EthBlocksType[] = [];


const solBlocks: SolBlocksType[] = []

app.get("/getEthBlocks", async (req, res) => {
  try {
    const blockNumber = await getLatestEthBlockNumber()

    const newBlock = await getEthBlockLatest()
    if (ethBlocks.find((block) => block.value.number === Number(blockNumber).toString())) {
      res.json({
        message: "Block Already present",
        blocks: ethBlocks
      })
      return
    }
    if (ethBlocks.length > 5) {
      ethBlocks.pop();
    }
    ethBlocks.unshift({
      value: newBlock,
      blockTime: Date.now()
    });

    res.json({
      blocks: ethBlocks
    });

  } catch (error) {
    console.log("Error is ", error);
  }

});


app.get("/getSolBlocks", async (req, res) => {
  try {
    const slotNumber = await getLatestSolanaBlock();

    const newBlock = await getBlockDetails()


    if (solBlocks.find((block) => Number(block.value?.parentSlot) === slotNumber)) {
      res.json({
        message: "Block Already Present",
        blocks: solBlocks
      })
      return
    }

    if (solBlocks.length > 5) {
      solBlocks.pop()
    }

    if (newBlock) {
      //@ts-ignore
      solBlocks.unshift({
        value: newBlock,
        blockTime: Date.now()
      })
    }

    res.json({
      blocks: solBlocks
    })
  } catch (error) {
    console.error
  }
})

app.get("/getPrices", async (req, res) => {
  try {
    const data = await getTokensPrice()
    const currentGasPrice = await getCurrentEthGasPrice()
    
    res.json({
      data,
      currentGasPrice
    });
  } catch (error) {
    console.error
  }
});


app.get("/getSolValue", async (req, res) => {
  try {
    const value = await getSolanaTokenSupply();

    res.json(value)
  } catch (error) {
    console.error
  }
})

app.get("/getSolValue/:symbol", async (req, res) => {
  try {
    
  } catch (error) {
    
  }
})


app.listen(process.env.PORT || 8080, () => {
  console.log(`Server Running at Port ${process.env.PORT}`);
});

// app.get("/getTransaction/:blockchain", (req, res) => {
//   const blockchain = req.params.blockchain;

//   if (blockchain === "Ethereum") {
//     ws.onopen = (e) => {
//       ws.send(
//         JSON.stringify({
//           id: 1,
//           jsonrpc: "2.0",
//           method: "eth_subscribe",
//           params: ["alchemy_minedTransactions"],
//         })
//       );
//     };
//   }

//   if (ws.OPEN){
//     ws.onmessage = (e) => {
//       const data = e.data;
//       const parsedData = JSON.parse(data);

//     }
//   }
// });
