import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function DoctorDetails(){

  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor,setDoctor] = useState(null);

  useEffect(()=>{

    API.get(`/doctors/${id}`)
      .then(res=>setDoctor(res.data))
      .catch(err=>console.log(err));

  },[id]);

  if(!doctor) return <p>Loading...</p>;

  return(

    <div className="p-10">

      <h1 className="text-3xl font-bold">
        {doctor.name}
      </h1>

      <p>{doctor.specialization}</p>
      <p>{doctor.experience} years experience</p>
      <p>Fees ₹{doctor.fees}</p>

      <button
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        onClick={()=>navigate(`/book/${doctor._id}`)}
      >
        Book Appointment
      </button>

    </div>

  );
}

export default DoctorDetails;