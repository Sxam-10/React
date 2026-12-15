import { useState } from 'react'

function FormSubmitting() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedName(name.trim())
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
      {submittedName && <p>Submitted: {submittedName}</p>}
    </section>
  )
}

export default FormSubmitting
