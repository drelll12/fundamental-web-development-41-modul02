import {Link} from "react-router";
function HomePage (){
  return(
    <>
 <h1>Darel</h1>
      <h2>Zuhayr</h2>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </>
  )
}
export default HomePage;