import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PageError from "./Error404.jsx"
import Layout from "./Layout.jsx"
import Affichage from './Home.jsx'
import AffichageAPropos from './APropos.jsx'
import AffichageLogement from './FicheLogement.jsx'

const router = createBrowserRouter([

    {
        path: "/",
        element: <Layout><Affichage/></Layout> 
    },
    {
      path: "/Home",
      element: <Layout><Affichage/></Layout>
    },
    {
      path: "/APropos",
      element: <Layout><AffichageAPropos/></Layout>
    },
    {
      path: "/FicheLogement/:id",
      element: <Layout><AffichageLogement/></Layout>
    },
    {
        path: "*",
        element: <Layout><PageError/></Layout>
    }

])

function Chemin (){
return <RouterProvider router={router} />;
}


export default Chemin