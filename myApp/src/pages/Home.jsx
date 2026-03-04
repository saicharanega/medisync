import { Link } from "react-router-dom";

function Home() {

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">

      <h1 className="text-5xl font-bold text-blue-600 mb-6">
        MediSync
      </h1>

      <p className="text-lg mb-6">
        Book Doctor Appointments Easily
      </p>

      <Link
        to="/doctors"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Find Doctors
      </Link>

    </div>
  );
}

export default Home;