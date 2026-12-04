import './ListTags.scss'

function ListTags({ tags }) {

//state

//comportements

//affichage
    return (
        <ul className="list-tags">
            {tags.map((tag) => (
                <li key={tag} className="list-tags__tag">{tag}</li>
            ))}
        </ul>
    )
}

export default ListTags
