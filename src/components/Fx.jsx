import {useEffect,useState} from 'react'
import {useLocation} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
gsap.registerPlugin(ScrollTrigger)
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
export default function Fx(){const {pathname}=useLocation();const [load,set]=useState(!calm())
useEffect(()=>{const t=setTimeout(()=>set(false),1600);return()=>clearTimeout(t)},[])
useEffect(()=>{if(calm())return;const l=new Lenis();l.on('scroll',ScrollTrigger.update);const f=t=>l.raf(t*1000);gsap.ticker.add(f)
const move=e=>{const b=e.target.closest?.('.btn');if(!b||e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.x-r.width/2)*.18}px ${(e.clientY-r.y-r.height/2)*.3}px`;b.onpointerleave=()=>b.style.translate=''}
addEventListener('pointermove',move);return()=>{gsap.ticker.remove(f);l.destroy();removeEventListener('pointermove',move)}},[])
useEffect(()=>{if(calm())return;const c=gsap.context(()=>{const on=(el,from,extra={})=>gsap.from(el,{...from,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true},...extra})
gsap.utils.toArray('.card,.row-svc,.quote,.ba').forEach((el,i)=>on(el,{y:50,opacity:0},{delay:(i%3)*.08,clearProps:'all'}))
gsap.utils.toArray('.reveal').forEach(el=>on(el,{clipPath:'inset(100% 0 0 0)'},{clearProps:'clipPath'}))
gsap.utils.toArray('.par').forEach(el=>gsap.fromTo(el,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:el.parentElement,scrub:true}}))
gsap.utils.toArray('[data-count]').forEach(el=>on(el,{textContent:0},{snap:{textContent:1},duration:1.8}))});return()=>c.revert()},[pathname])
return <><AnimatePresence>{load&&<motion.div className="loader" exit={{y:'-100%'}} transition={{duration:.7,ease:'easeInOut'}}><motion.span initial={{opacity:0,letterSpacing:'.4em'}} animate={{opacity:1,letterSpacing:'.02em'}} transition={{duration:1.2}}>Rose Aura</motion.span></motion.div>}</AnimatePresence><motion.div key={pathname} className="curtain" initial={{scaleY:1}} animate={{scaleY:0}} transition={{duration:.6,ease:'easeInOut'}}/></>}
