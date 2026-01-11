import React,{useContext} from "react";
import { Fname } from "../App.tsx";
const compC=()=>{
    const { name, count } = useContext(Fname);
    return <div>MY name is {name} and count is {count}</div>
}
export default compC;