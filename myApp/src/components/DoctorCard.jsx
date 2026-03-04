import { useNavigate } from "react-router-dom";

function DoctorCard({ doctor }) {

  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">

      <h2 className="text-xl font-bold">
        {doctor.name}
      </h2>

      <p className="text-gray-500">
        {doctor.specialization}
      </p>

      <p className="mt-2">
        Experience: {doctor.experience} years
      </p>

      <p className="mb-3 text-green-600">
        ₹{doctor.fees}
      </p>

      <button
        onClick={() => navigate(`/doctor/${doctor._id}`)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Profile
      </button>

    </div>
  );
}

export default DoctorCard;