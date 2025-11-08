import React from "react";
import { useNavigate } from 'react-router-dom';


export default function Home() {

    const navigate = useNavigate();

    function onSubmit()
    {
        navigate('/user/1');
    }

    return(
        <>
        <h1>Welcome to Home Page</h1>

            <button onClick={onSubmit}>View My Page</button>

        </>
    )
}