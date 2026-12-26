import {Link} from 'react-router-dom'
import {onError} from '../data/data'
export default function ServiceCard({s}){return <article className="card"><Link to={'/services/'+s.id}><img src={s.img} onError={onError} alt={s.name} loading="lazy"/><h3>{s.name}</h3></Link><p>{s.desc}</p><p className="price">₹{s.price} · {s.mins} min</p><Link className="btn" to={'/book?service='+s.id}>Book now</Link></article>}
