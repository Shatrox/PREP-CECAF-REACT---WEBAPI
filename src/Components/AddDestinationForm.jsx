import { useActionState } from "react";
import { createDestination } from "../Services/DestinationAPI";
import style from './AddDestinationForm.module.css'

const initialState = {

    success: false,
    error: null,

};

async function addDestinationAction(prevState, formData){
    try{

        const destination = {
            
            name: formData.get("name"),
            shortDescription: formData.get("shortDescription"),
            fullDescription: formData.get("fullDescription"),
            country: formData.get("country"),
            imageUrl: formData.get("imageUrl"),
            estimatedBudget: {
                
                min: Number(formData.get("minBudget")),
                max: formData.get("maxBudget")=== "" 
                ? null
                : Number(formData.get("maxBudget")),
                
            },
            travelPeriod: formData.getAll("travelStart").map((start, i) =>({
                start,
                end: formData.getAll("travelEnd")[i],
            })),
        };
        
        await createDestination(destination);
        return{success: true, error: null};

    }catch (error){
        return { success: false, error: error.message };
    }
                
}

export default function AddDestinationForm(){
    const [state, action, isPending] = useActionState(
        addDestinationAction,
        initialState 
    );

      const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        await action(formData);
    };

    return(
        <form className={`${style['form-style']}`} onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" required/>
            <input name="country" placeholder="Country" required/>
            <input name="imageUrl" placeholder="ImageUrl"/>

            <textarea name="shortDescription" placeholder="Short Description" required/>
            <textarea name="fullDescription" placeholder="Full Description" required/>

            <input type="number" name="minBudget" placeholder="Min Budget" required/>
            <input type="number" name="maxBudget" placeholder="Max Budget" required/>

            <input type="date" name="travelStart" placeholder="Beginning" required/>
            <input type="date" name="travelEnd" placeholder="End" required/>

            <button disabled = {isPending}>
                {isPending ? "Saving..." : "Add destination"}
            </button>

            {state.success && <p>✅ Destination created</p>}
            {state.error && < p style={{ color: "red" }} > {state.error}</p>}

        </form>
    )
}