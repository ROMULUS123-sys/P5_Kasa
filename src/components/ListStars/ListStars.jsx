import './ListStars.scss'
import starActive from '../../assets/star-active.svg'
import starInactive from '../../assets/star-inactive.svg'

function ListStars({ rating }) {

//state
const positions = [1, 2, 3, 4, 5]
const note = Number(rating)

//comportements

//affichage
    return (
        <div className="list-stars" aria-label={`Note : ${note} sur 5`}>
            {positions.map((position) => (
                <img
                    key={position}
                    className="list-stars__star"
                    src={position > note ? starInactive : starActive}
                    alt=""
                />
            ))}
        </div>
    )
}

export default ListStars
