import {useEffect} from 'react'
import {Routes,Route,useLocation} from 'react-router-dom'
import {motion} from 'framer-motion'
import * as P from '../pages/Pages'
export default function AppRoutes(){const {pathname}=useLocation();useEffect(()=>scrollTo(0,0),[pathname])
const r={'/':P.Home,'/about':P.About,'/services':P.Services,'/services/:id':P.Detail,'/bridal':P.Bridal,'/prices':P.Prices,'/gallery':P.GalleryPage,'/offers':P.Offers,'/team':P.Team,'/book':P.Book,'/contact':P.Contact,'/faq':P.FAQ,'*':P.NotFound}
return <motion.main key={pathname} initial={{opacity:0}} animate={{opacity:1}}><Routes>{Object.entries(r).map(([p,C])=><Route key={p} path={p} element={<C/>}/>)}</Routes></motion.main>}
