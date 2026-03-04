import { useEffect, useState } from "react";
import API from "../services/api";
import DoctorCard from "../components/DoctorCard";

function Doctors() {

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    API.get("/doctors")
      .then(res => setDoctors(res.data))
      .catch(err => console.log(err));

  }, []);

  const filtered = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="p-10 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Find Doctors
      </h1>

      <input
        placeholder="Search doctors..."
        className="border p-2 mb-6 rounded w-80"
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-6">

        {filtered.map(doc => (
          <DoctorCard key={doc._id} doctor={doc} />
        ))}

      </div>

    </div>
  );
}

export default Doctors;