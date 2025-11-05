import { useState } from "react";

function MyForm()
{
    const [inputs, setInputs]=useState({phone:"+91", email:"@gmail.com"});

    function handleSubmit(e)
    {
        e.preventDefault();
        console.log('Form Submitted!');
        console.log('current state',inputs); 

    }

    function handleChange(e)
    {
        const name= e.target.name;
        const value=e.target.value; 
        setInputs((previousState)=> { return {...previousState,[name]: value}});
    }

    return(
        <>
        <form onSubmit={handleSubmit}>
            <label>Name:</label> <input type="text" name="name" onChange={handleChange} /><br/>
            <label>Phone:</label> <input type="text" name="phone" onChange={handleChange} value={inputs.phone} /><br/>
            <label>Email:</label> <input type="text" name="email" onChange={handleChange} value={inputs.email} /><br/>
            <label>Country</label> <select name="country" onChange={handleChange} value={inputs.country} >
                <option value="">Select</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="India">India</option>
                <option value="Australia">Australia</option>
                <option value="Dubai">Dubai</option>

                </select><br/>
            <label>Address</label> <textarea name="address" onChange={handleChange} value={inputs.address}></textarea><br/>
            <input type="submit" value="Submit"/>
        </form>
        </>

    )
}

export default MyForm;