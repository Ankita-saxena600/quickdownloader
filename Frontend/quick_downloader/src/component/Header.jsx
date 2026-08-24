import { Link } from 'react-router-dom'
import '../css/header.css'
const Header =()=>{
    return(
        <>
        <nav class="navbar navbar-expand-lg  " style={{background: 'linear-gradient(to left, #189405ff, #2af69eff)',color: 'white'}}>
  <div class="container-fluid ">
    {/* <a class="navbar-brand" href="#">Navbar</a> */}
    
   
      <ul class="navbar-nav me-auto mb-2 mb-lg-0 ">
        <li class="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
       
        <li class="nav-item">
          {/* <a class="nav-link" href="#">ContactUs</a> */}
           <Link className="nav-link" to="/contactus">ContactUs </Link> 
        </li>
        <li class="nav-item"> 
            {/* <a class="nav-link" href="#">AboutUs</a>  */}
           <Link className="nav-link" to="/aboutus">AboutUs </Link> 
        </li>
        <li class="nav-item ">
          {/* <a class="nav-link" href="#">Link</a> */}
          <Link className="nav-link" to="/feedback">Feedback</Link>
        </li>
        
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
        {/* <li class="nav-item">
          <a class="nav-link disabled" aria-disabled="true">Disabled</a>
        </li> */}
      </ul>
      <form class="d-flex" role="search">
        {/* <input class="form-control me-2" type="search" placeholder="" aria-label="Search"/> */}
        <button class="header_lang-btn" fdprocessedid="cbc82">"en"</button>
        <ul class="header_lang-menu">
          <li>
            <a href="https://sssinstagram.com/bn/reels-downloader"> বাংলা </a>
          </li>
        </ul>
      </form>
    </div>
</nav>
        
        
        
        </>
    )}
    export default Header