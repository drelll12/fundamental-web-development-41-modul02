import style from './../login/login.module.css';
import { Link } from "react-router";
export default function RegisterPage(){
    return(
        <>
        <h1 className={`${style.first} ${style.second}`}>Muhammad Darel</h1>
         <Link to="/">Home Page</Link>
                </>
    )
}
