import {Link} from 'react-router-dom'
import {contact as c} from '../data/data'
export default function Footer(){return <footer><div><h3>Rose Aura</h3><p>{c.address}<br/>{c.hours}</p></div><div><Link to="/services">Services</Link><Link to="/book">Book appointment</Link><Link to="/faq">Cancellation policy</Link></div><div><a href={'tel:'+c.phone}>{c.phone}</a><a href={'mailto:'+c.email}>{c.email}</a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></div></footer>}
