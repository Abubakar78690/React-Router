import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom';
export default function Github() {
    const data=useLoaderData();
    // const [data,setdata]=useState([]);
    // useEffect(()=>{
    // fetch('https://api.github.com/users/Abubakar78690')
    // .then(Response => Response.json())
    // .then(data=>{
    //    console.log(data);
    //     setdata(data);
    // })
    // },[])

    
    

    return (
        <>
            <div className='bg-gray-500 text-white text-center p-5 m-3 text-3xl'>Github Follwers: {data.followers}
                <img width={300} src={data.avatar_url} alt="github img"  />
            </div>
        </>
    )
}

export const githubInfoLoader=async()=>{
    const res=await fetch('https://api.github.com/users/Abubakar78690');
    return res.json();
} 
