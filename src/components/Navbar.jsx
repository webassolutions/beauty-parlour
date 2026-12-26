import {useState,useEffect} from 'react'
import {NavLink,Link,useLocation} from 'react-router-dom'
import {Menu,X} from 'lucide-react'
const links=['About','Services','Bridal','Prices','Gallery','Offers','Team','FAQ','Contact']
export default function Navbar(){const [open,set]=useState(false);const {pathname}=useLocation();useEffect(()=>set(false),[pathname])
return <header className="nav"><Link to="/" className="logo">Rose Aura</Link><button className="burger" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'open':''}>{links.map(l=><NavLink key={l} to={'/'+l.toLowerCase()}>{l}</NavLink>)}<Link className="btn" to="/book">Book appointment</Link></nav></header>}
