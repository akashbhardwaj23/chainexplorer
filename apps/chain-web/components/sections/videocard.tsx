import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {animate, motion} from "motion/react"

export default function Videocard(){
    const [hovered, setHovered] = useState(false)
    const videoRef = useRef<HTMLVideoElement | null>(null)

    
    useEffect(() => {
        if(videoRef.current){
            const video = videoRef.current
            videoRef.current.addEventListener("mouseenter", () => {
                video.play()
            })

             videoRef.current.addEventListener("mouseleave", () => {
                video.pause()
            })
            
        }

    }, [videoRef.current])

    const handleMouseLeave = async () => {
        if(videoRef.current){
            console.log("Pause....")
            videoRef.current.pause()
        }
    }

    return (
        <div className="max-w-7xl mx-auto mt-80 mb-48">
            <div className="flex flex-col gap-4 h-full">
                 <div className="flex items-center">
                <h1 className="text-5xl">BlockChain</h1>
            </div>
                 <motion.div className="max-h-48 h-48 shadow-[10px_12px_0px_0px_rgba(0,_0,_0,_0.8)]" initial={{
                    z: 0
                }} whileInView={{
                    z:100
                }}>
                    {/* <Image src={'/hero.png'} width={600} height={600} alt="hero" className="h-full w-full object-cover rounded-[10px]" /> */}
                    <motion.video src="/hero2.mp4" ref={videoRef} autoPlay className="h-full w-full object-cover" muted></motion.video>
                </motion.div>    
            </div>   
        </div>
    )
}