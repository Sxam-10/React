import './Navbar.css'

function Navbar() {
  return (
    <header className="site-header">
      <a className="site-title" href="#home">My First React App</a>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          <li><a href="#home">Home</a></li>
          <li><a href="#students">Students</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar