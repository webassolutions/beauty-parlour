import {useState,useEffect} from 'react'
import {MessageCircle,ArrowUp} from 'lucide-react'
import {contact} from '../data/data'
export default function WhatsAppButton(){const [top,set]=useState(false);useEffect(()=>{const f=()=>set(scrollY>400);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
return <div className="float">{top&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button>}<a aria-label="WhatsApp" href={`https://wa.me/${contact.wa}`} target="_blank" rel="noreferrer"><MessageCircle/></a></div>}
