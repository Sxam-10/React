
import './App.css'
import Navbar from './Components/Navbar'
import Body from './Components/Body'
import Footer from './Components/Footer'
import Student from './Components/Student'
import FormSubmitting from './Components/Formsubmitting'

function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Body />
        <section className="student-section" id="students">
          <h2>Our students</h2>
          <div className="student-grid">
            <Student name="Tram" age={20} course="React JS" />
            <Student name="Ram" age={22} course="CSIT" />
          </div>
        </section>
      </main>
      <FormSubmitting/>
      
      <Footer />
    </>
  )
}

export default App
