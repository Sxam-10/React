function Student({ name, age, course }) {
  return (
    <article className="student-card">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </article>
  )
}

export default Student