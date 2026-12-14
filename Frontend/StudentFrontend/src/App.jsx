import { useState } from "react";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState([]);

  // Add student
  const addStudent = (e) => {

    e.preventDefault();

    const student = {
      name: name,
      email: email,
      course: course
    };

    fetch("http://localhost:8080/api/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })
    .then(response => response.json())
    .then((data)=> {

      alert("Student Added Successfully!");

      setName("");
      setEmail("");
      setCourse("");

      getStudents();

    })
    .catch(error => console.log(error));
  };

  // Get all students
  const getStudents = () => {

    fetch("http://localhost:8080/api/students")
      .then(response => response.json())
      .then(data => setStudents(data))
      .catch(error => console.log(error));

  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Add Student</button>

      </form>

      <br />

      <button onClick={getStudents}>View Students</button>

      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student.id}>
          <p>
            {student.id} - {student.name} - {student.email} - {student.course}
          </p>
        </div>
      ))}

    </div>
  );
}

export default App;