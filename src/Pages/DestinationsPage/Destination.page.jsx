import { useEffect, useState } from "react"
import { Link } from "react-router";
import axios from "axios";
import style from './DestinationPage.module.css';

export default function DestinationPage () {

    const [destinations, setDestinations] = useState ([]); // Initialize state to hold destinations as an empty array

    useEffect(() => { // useEffect runs after the component mounts
        axios.get("http://localhost:8080/api/destination/") // Make a GET request to fetch all destinations
        .then (res => setDestinations(res.data)); // On success, update the state with the fetched data
    }, []); // Empty dependency array ensures this runs only once after initial render
    
    return (
        <>
            <div className={style['page-background']}>
                <h1 className={style['page-title']}>Destinations:</h1>
                <div className={style['destinations-container']}>
                    {destinations.map(dest => ( // Loop over each destination in state
                        <div key={dest.id} className={style['destination-card']}> {/* Unique key for each destination */}
                            <Link to={`/destinations/${dest.id}`} className={style['destination-link']}>{dest.name}</Link>{/* Link to individual destination page + Display the destination name */}
                        </div>
                    ))}
                </div>
            </div>
        
        
        
        </>

    )


}