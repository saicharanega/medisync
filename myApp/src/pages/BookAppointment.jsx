import { useParams } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function BookAppointment(){

  const { id } = useParams();

  const [form,setForm] = useState({
    patientName:"",
    date:"",
    reason:""
  });

  const handleSubmit = async (e) => {

    e.preventDefault();

    await API.post("/appointments",{
      doctorId:id,
      ...form
    });

    alert("Appointment Booked!");

  };

  return(

    <div className="p-10">

      <h1 className="text-2xl mb-6">
        Book Appointment
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-96"
      >

        <input
          placeholder="Patient Name"
          onChange={(e)=>setForm({...form,patientName:e.target.value})}
        />

        <input
          type="date"
          onChange={(e)=>setForm({...form,date:e.target.value})}
        />

        <textarea
          placeholder="Reason"
          onChange={(e)=>setForm({...form,reason:e.target.value})}
        />

        <button className="bg-blue-600 text-white p-2 rounded">
          Confirm Appointment
        </button>

      </form>

    </div>

  );
}

export default BookAppointment;