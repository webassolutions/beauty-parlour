import {Link} from 'react-router-dom'
export default function OfferCard({o:[t,d,k]}){return <article className="card offer"><small>{k}</small><h3>{t}</h3><p>{d}</p><Link to="/book">Book this offer</Link></article>}
