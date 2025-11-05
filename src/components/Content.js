import { useState } from "react";

function Content()
{
    const x= 1;
    //const x= false;
    //const user="admin";
    const user="";
    const fruits=[
        {name:"Apple", colour:"Red"},
        {name:"Mango", colour:"Yellow"},
        {name:"Blueberry", colour:"Blue"},
    ];

    const mystyle={
        backgroundColor: "#000",
        color:"#fff",
        padding:"20px",

    }

    const [scooter, setScooter] =useState(
        {
            color: "Red",
            brand:"Honda",
            model:"Activa 6G",
            year:"2020"
        }
    )
    
    function updateColor()
    {
        setScooter(previousState=> {
            return {...previousState, color:"Blue"}
        })
    } 

    // console.log('Current State', scooter)

    return(
        <div style={mystyle}>

            {x && <h3>My name is  X.</h3>}

            {x ? <h3>The x value is assigned.</h3>: <h3>The x value is not assigned.</h3>}

            {user ==="admin" ? <h2>Welcome back to our website.</h2> : <h2>Undefined user</h2>}

            <ul>
                {fruits.map(fruits => <li key={fruits.name}>Hi I'm {fruits.name} and {fruits.colour} in colour.</li>)}
            </ul>


            <h1>My Scooter</h1>
            <p>Colour: {scooter.color}</p>
            <p>Brand: {scooter.brand}</p>
            <p>Model: {scooter.model}</p>
            <p>Year: {scooter.year}</p>
            <button onClick={updateColor}>Change color</button>

            </div>

    );
    

}

export default Content;