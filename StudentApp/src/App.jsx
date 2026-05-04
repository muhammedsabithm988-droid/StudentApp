import { useEffect,useState } from 'react'
import './App.css'
import axios from 'axios'


function App() {
 
  const [students,setStudents]= useState([]);
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState(""); 
  const [updateMode, setUpdateMode] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  
  useEffect(()=>{
    axios
      .get("http://localhost:8080/api/students")
      .then((res) => setStudents(res.data));
      console.log(students);
  },[students])

  const addStudent = () => {
    axios
      .post("http://localhost:8080/api/students", {
        studentName,
        email,
        phone,
        course,
        age,
        address
      }).then((res) => {
        console.log(res);
        setStudentName('');
        setEmail('');
        setPhone('');
        setCourse('');
        setAge('');
        setAddress('');
        alert("Student added successfully!");
      }).catch((err) => {
        console.log(err);
        alert("Error adding student.");
      });
  }

  const deleteStudent = (id) => {
    axios
      .delete(`http://localhost:8080/api/students/${id}`)
      .then((res) => {
        console.log(res);
        alert("Student deleted successfully!");
      }).catch((err) => {
        console.log(err);
        alert("Error deleting student.");
      });
    }

    const updateBtn = (id) => {
      setUpdateMode(true);
      let currentStudent = students.find(student => student.id === id);
      setStudentName(currentStudent.studentName);
      setEmail(currentStudent.email);
      setPhone(currentStudent.phone);
      setCourse(currentStudent.course);
      setAge(currentStudent.age);
      setAddress(currentStudent.address);
      setSelectedId(id);
    }

    const updateStudent = () => {
      axios
        .put(`http://localhost:8080/api/students/${selectedId}`, {
          studentName,
          email,
          phone,
          course,
          age,
          address
        }).then((res) => {
          console.log(res);
          alert("Student updated successfully!");
          setUpdateMode(false);
          setSelectedId(null);
          setStudentName('');
          setEmail('');
          setPhone('');
          setCourse('');
          setAge('');
          setAddress('');
        }).catch((err) => {
          console.log(err);
          alert("Error updating student.");
        });
    }

  return (
    <>
    <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Student Name: </label>
    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={studentName} onChange={(e) => setStudentName(e.target.value)}/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Email</label>
    <input type="email" class="form-control" id="exampleInputPassword1" value={email} onChange={(e) => setEmail(e.target.value)}/>
  </div>
   <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Phone: </label>
    <input type="number" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={phone} onChange={(e) => setPhone(e.target.value)}/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
   <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Course </label>
    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={course} onChange={(e) => setCourse(e.target.value)}/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
   <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Age </label>
    <input type="number" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={age} onChange={(e) => setAge(e.target.value)}/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Address  </label>
    <input type="text" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={address} onChange={(e) => setAddress(e.target.value)}/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1"/>
    <label class="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  {updateMode ? (<button type="button" className="btn btn-warning" onClick={updateStudent}>Update student</button>):
  (<button type="button" class="btn btn-primary" onClick={addStudent}>Add student</button>)}

</form>


<h1 className='bg-light text-center'>Student Application</h1>
<button type="button" class="btn btn-success">Base class</button>
<table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Student Name</th>
      <th scope="col">Email</th>
      <th scope="col">Phone</th>
      <th scope="col">Course</th>
      <th scope="col">Age</th>
      <th scope="col">Address</th>
    </tr>
  </thead>
  <tbody>
   {students.map((student, index) => (
            <tr key={index}>
              <th scope="row">{index+1}</th>
              <td>{student.studentName}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>{student.course}</td>
              <td>{student.age}</td>
              <td>{student.address}</td>
              <td><button type="button" class="btn btn-danger" onClick={() => deleteStudent(student.id)}>Delete</button>
              <button type="button" class="btn btn-warning" onClick={() => updateBtn(student.id)}>Update</button>
              </td>
            </tr>
          ))}
  
  </tbody>
</table>


    </>
  )
}

export default App

  