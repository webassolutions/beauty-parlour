import {motion} from 'framer-motion'
// The unclipped outer span triggers the reveal; a clipped child is never seen as "in view".
export default function Split({text,as:T='h2',delay=0}){return <T aria-label={text}>{text.split(' ').map((w,i)=><motion.span key={text+i} aria-hidden="true" initial="hide" whileInView="show" viewport={{once:true}}><span className="w"><motion.span variants={{hide:{y:'110%'},show:{y:0}}} transition={{delay:delay+i*.08,duration:.8,ease:[.2,.8,.2,1]}}>{w}</motion.span></span>{' '}</motion.span>)}</T>}
