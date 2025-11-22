export default function Navbar(){
  return (
    <nav className="nav">
      <div className="row container">
        <div style={{fontWeight:800, fontSize:22}}>
          <span style={{color:"#f6b300"}}>My</span>Portfolio
        </div>
       <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}
