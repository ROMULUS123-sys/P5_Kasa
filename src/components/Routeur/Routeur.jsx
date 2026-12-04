import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PageError from "../Error404/Error404.jsx"
import Layout from "../Layout/Layout.jsx"
import Affichage from '../Home/Home.jsx'
import AffichageAPropos from '../APropos/APropos.jsx'
import AffichageLogement from '../FicheLogement/FicheLogement.jsx'

const router = createBrowserRouter([

    {
        path: "/",
        element: <Layout><Affichage/></Layout> 
    },
    {
      path: "/home",
      element: <Layout><Affichage/></Layout>
    },
    {
      path: "/apropos",
      element: <Layout><AffichageAPropos/></Layout>
    },
    {
      path: "/fichelogement/:id",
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