import './Home.scss'
import Banner from "../Banner/Banner.jsx"
import Card from "../Card/Card.jsx"
import logements from "../../../logements.json"
import photoAccueil from "../../assets/IMG.jpg"

function Affichage () {

//state

//comportements

//affichage

    return <section className="home">
        <Banner
            title={<>
                <span className="banner__line">Chez vous, </span>
                <span className="banner__line">partout et ailleurs</span>
            </>}
            description="crique avec des sapins sur les montagnes et de la brume" cover={photoAccueil}/>
        <div className="home__logements">
            {logements.map((logement) => (
                <Card
                    key={logement.id}
                    id={logement.id}
                    title={logement.title}
                    cover={logement.cover}
                />
            ))}
        </div>
    </section>
}

export default Affichage
