
import { useState } from "react"

function App() {
  const [form, setForm] = useState({
    date: "",
    
    user: { firstname: "", lastname: "", uemail: "" },
    product: { pid: 1 }
    
  })

  const handleSubmit = async () => {
    const response = await fetch("http://localhost:8080/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
    if (response.ok) {
      alert("Booking confirmed!")
    }
  }

  return (
    <div style={{display: "flex", flexDirection: "column", width: "400px", gap: "10px", padding: "20px"}}>
<h1 style={{textAlign: "center"}}>Book Appointment</h1>    
    <div style={{display: "flex", gap: "10px"}}>
      <input placeholder="First Name" onChange={e => setForm({...form, user: {...form.user, firstname: e.target.value}})} />
      <input placeholder="Last Name" onChange={e => setForm({...form, user: {...form.user, lastname: e.target.value}})} />
    </div>
    
    <input placeholder="Email" onChange={e => setForm({...form, user: {...form.user, uemail: e.target.value}})} />
    <input type="date" onChange={e => setForm({...form, date: e.target.value})} />
    <select onChange={e => setForm({...form, product: {pid: parseInt(e.target.value)}})}>
      <option value={1}>Haircut</option>
      <option value={2}>Shave</option>
      <option value={3}>Haircut + Shave</option>
    </select>
    <button onClick={handleSubmit}>Book</button>
  </div>
  )
}

export default App