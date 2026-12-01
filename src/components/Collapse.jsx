import '../styles/Collapse.scss'
import { useState } from "react";

function Collapse({ title, text, img}) {

//state
const [close, setClose] = useState(true)

//comportements

const handleChange = () => {
    setClose(!close)
}

//affichage
    return (
    <div className={close ? "collapse" : "collapse collapse--open"}>
        <div className="collapse__visible">
            <h2 className="collapse__title">{title}</h2>
            <button className="collapse__button" onClick={handleChange} aria-expanded={!close}><img src={img} alt={close ? `Ouvrir ${title}` : `Fermer ${title}`} /></button>
        </div>
        <div className="collapse__paragraphe">{text}</div>
    </div>
)
}

export default Collapse