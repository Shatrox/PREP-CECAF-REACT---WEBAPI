import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

// Component to display comments for a specific destination
export default function DestinationsComments(){
    
    // Extract the 'id' parameter from the URL (e.g., /destination/5 => id = 5)
    const{id} = useParams(); 
    
    // Local state to store the comments fetched from the backend
    const [comments, setComments] = useState(null);

      // useEffect runs side-effects after the component mounts or when 'id' changes
    useEffect(() => {
         // Make a GET request to fetch comments for the specific destination
        axios.get(`http://localhost:8080/api/destination/${id}/comments`)
        .then (res => setComments(res.data)); // Store the response data in 'comments' state
    },[id]); // Dependency array: re-run effect if 'id' changes


    
    if(!comments){
        return <p>No comments available...</p>
    }

    // Render the list of comments
    return(
        <div>

            <h2>Travellers Testmony:</h2>
            <ul>{comments.map(comment => (
                <li key={comment.id}>
                    <p>{comment.author}</p>
                    <p>{comment.message}</p>
                </li>
            ))}</ul>
          
        </div>
    )
}
