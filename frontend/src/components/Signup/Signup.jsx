import { useState } from 'react';


export default function Signup(){
  const [name, setName] = useState('');
  const [mobileno, setmobileno] = useState('');
  const [password, setPassword] = useState('');
   async function handleSubmit(e) {
    e.preventDefault();
    const formData = { name, mobileno, password };
    try {
      const res = await fetch('http://localhost:3000/api/register', {
        method: "POST",
        headers: {
          "Content-type": "application/json"
        },
        body: JSON.stringify({ formData })
      });

      const data = await res.json();
      if (data.msg) {
        alert("Signup successful");
        //redirect navigate to login page
        //navigate("/login");
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Signup failed");
    }
  }
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-lg font-semibold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded" />
        <input value={mobileno} onChange={e=>setmobileno(e.target.value)} placeholder="Enter Your Mobile No" className="w-full p-2 border rounded" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-2 border rounded" />
        <button className="w-full bg-red-500 text-white py-2 rounded">Sign up</button>
      </form>
    </div>
  )
}
