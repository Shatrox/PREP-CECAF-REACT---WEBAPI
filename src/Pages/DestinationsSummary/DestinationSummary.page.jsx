import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import DestinationsComments from "../../Components/DestinantionsComments";
import style from './DestinationsSummary.module.css'

export default function DestinationSummary (){

    const{id}= useParams(); // gets the id from the URL
    const [destination, setDestination] = useState(null); // Initialize state for a single destination

    useEffect(()=> { // useEffect runs after component mounts or when `id` changes
        axios.get(`http://localhost:8080/api/destination/${id}`) // Make a GET request to fetch destination by ID
        .then(res => setDestination(res.data));  // Update state with the fetched destination
    }, [id]); // Dependency array ensures effect runs whenever `id` changes

    if(!destination){ // Show loading message while destination data is being fetched
        return <p>Loading...</p>
    }

    return(
        <div className={style['page-background']}>
            <h2>{destination.name}</h2>
            <p>{destination.shortDescription}</p>
            <p>{destination.fullDescription}</p>
            <p>Country: {destination.country}</p>
            <img src={`http://localhost:8080${destination.imageUrl}`} alt={destination.name} style={{width:"400px"}}/> 
            <div className={style['header-style']}>
            <DestinationsComments/>
            </div>
        </div>
    )


}