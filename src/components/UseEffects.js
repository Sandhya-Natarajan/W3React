import { useEffect, useState } from "react";

function Counter()
{
    const[count, setCount]=useState(0);
    const[name, setName]=useState("");

    useEffect(() => {
        console.log("component Rendered or updated")
    });

    useEffect(() => {
        console.log("Component mounted");

       
        return () => {
        console.log("Component unmounted");
        };
  }, []);

   useEffect(() => {
        console.log(`Count changed to: ${count}`);
        document.title = `Count: ${count}`; 
  }, [count]);


    return(
        <>
        <h1>USe Effects functionalities</h1>

        <h3>Count: {count}</h3>
        <button onClick={() => setCount(count + 1)}>Increase</button>

        <br /> <br />

        <input type="text" placeholder="Type your name" onChange={(e) => setName(e.target.value)}/>
        <p>Your name: {name}</p>

        </>

    )

    
}

export default Counter;