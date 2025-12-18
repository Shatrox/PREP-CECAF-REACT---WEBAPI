import AddDestinationForm from "../../Components/AddDestinationForm"
import style from './HomePage.module.css';

export default function HomePage (){

    return(

        <div className={style['hp-style']}>
            <h1>Travel Tycoon</h1>
            <h2>"Where Every Traveler Becomes a Tycoon"</h2>
            <p>Travel Tycoon is your all-in-one gateway to unforgettable adventures.We empower travelers to plan smarter, explore further, and experience the world like true tycoons—without the stress. From insider guides and curated itineraries to expert tips and exclusive deals, Travel Tycoon turns every journey into a first-class experience. Whether you're chasing hidden gems or iconic landmarks, we help you take control of your travels and elevate every moment.</p>


            <AddDestinationForm/>
        </div>


    )


}

