import React from "react";
import { Link } from "react-router-dom";
function Navbar(){
return(
<div>
<nav>
<ul>
<Link to="/"><li>Home</li></Link>
<Link to="/courses"><li>Courses</li></Link>
<Link to="/register"><li>Register</li></Link>
</ul>
</nav>
</div>
);
}
export default Navbar;