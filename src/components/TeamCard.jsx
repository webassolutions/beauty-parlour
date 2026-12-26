import {onError} from '../data/data'
export default function TeamCard({m}){return <article className="card center"><img className="arch" src={m.img} onError={onError} alt={m.name} loading="lazy"/><h3>{m.name}</h3><p className="price">{m.role}</p><p>{m.bio}</p></article>}
