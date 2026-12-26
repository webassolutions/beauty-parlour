import {useState} from 'react'
import {motion} from 'framer-motion'
import {reviews} from '../data/data'
export default function Testimonial(){const [i,set]=useState(0);const [n,q]=reviews[i];const go=d=>set((i+d+reviews.length)%reviews.length)
return <div className="quote"><motion.blockquote key={i} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}}>“{q}”<cite>{n} (sample review)</cite></motion.blockquote><button className="btn ghost" onClick={()=>go(-1)}>Previous</button> <button className="btn ghost" onClick={()=>go(1)}>Next</button></div>}
