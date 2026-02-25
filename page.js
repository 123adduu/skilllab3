'use cliaent';
import {useState} from 'react';
export default function Home() {
    const[color , setcolor]=useState("red");
    const changetext=()=>{
        settext("hello 2.0");
    return(
        <>
            <div style={{backgroundColor:color}}>
                ssss
            </div>
        </>
    )
}
}