
import './App.css'
import Navbar from './Components/Navbar'
import Body from './Components/Body'
import Footer from './Components/Footer'
import Notification from './Components/Notification'
import FormSubmitting from './Components/Formsubmitting'
import Student from './Components/Student'

function App() {
  return (
    <>
      <Navbar />
      <Body />
      <Notification />
      <FormSubmitting />
      <Student name="Saksham" age={20} course="Computer Science" />
      <Footer />
    </>
  )
}

export default App
