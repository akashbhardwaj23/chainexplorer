import { IconCurrencyEthereum } from "@tabler/icons-react"
import {motion} from "motion/react"

export default function PriceCard(){
    return (
       <div className="min-h-screen max-w-6xl mx-auto">
         <motion.div whileHover={{
                        scale: 1.05
                    }}
                        transition={{
                            duration: 0.3,
                            ease: "easeInOut"
                        }} className="min-h-80 min-w-80 flex flex-col border-2 border-foreground p-8 cursor-pointer shadow-[-10px_15px_0px_0px_rgba(0,_0,_0,_0.8)]">
                        <div className="flex justify-center border border-foreground w-fit mb-8 -rotate-10">
                            <IconCurrencyEthereum className="w-20 h-20" />
                        </div>
                        <ul className="pl-4">
                            <li className="list-disc">Offers Ethereum Block Details</li>
                            <li className="list-disc">Shows the current Transaction live</li>
                            <li className="list-disc">Make the block exploration ride smother</li>
                        </ul>
                    </motion.div>
                    <motion.div whileHover={{
                        scale: 1.05
                    }}
                        transition={{
                            duration: 0.3,
                            ease: "easeInOut"
                        }} className="min-h-80 min-w-80 flex flex-col border-2 border-foreground p-8 cursor-pointer shadow-[-10px_15px_0px_0px_rgba(0,_0,_0,_0.8)]">
                        <div className="flex justify-center border border-foreground w-fit mb-8 -rotate-10">
                            <IconCurrencyEthereum className="w-20 h-20" />
                        </div>
                        <ul className="pl-4">
                            <li className="list-disc">Offers Ethereum Block Details</li>
                            <li className="list-disc">Shows the current Transaction live</li>
                            <li className="list-disc">Make the block exploration ride smother</li>
                        </ul>
                    </motion.div>
       </div>
    )
}