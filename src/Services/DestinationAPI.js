
const URL = "http://localhost:8080/api/destinations" 
export async function createDestination(destination) { // -- Defines a function that will send a destination to the API.
    const response = await fetch(URL, { // --Sends an HTTP request to your API.
        method: "POST", // -- POST = create a new destination.
        headers: {
            "Content-Type": "application/json" // --- Tells the server we are sending JSON.
        },
        body:JSON.stringify(destination), // -- Converts the JavaScript object into JSON.
    });

    if(!response.ok){ // -- If the API responds with an error, we throw one.
        throw new Error("Unable to create the required destination. Please try again later.")
    }

    return response.json(); // -- Returns the created destination.
    
}
