import { Link } from "react-router";
import style from './NavBar.module.css'

export default function NavBar(){

    // Creates 2 clickable links --> needs to be passed to the App.jsx and above the Routes
    // Link 1 - Redirects to default home page represented by "/"
    //Link 2 - Redirects to the pages Destinations represent by "/destinations"
    return(
        <nav className={style['nav-style']}>
            <ul>
                <ol>
                    <Link to="/">Home Page</Link>
                </ol>
                <ol>
                    <Link to="/destinations">Destinations</Link> 
                </ol>
            </ul>
        </nav>
    ) // Link = <a> but you can only use <a> to styling in css!!
}