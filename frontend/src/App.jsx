import Signup from "./components/Signup/Signup";
import Login from "./components/Login/Login";

import { BrowserRouter as Router,Routes, Route, Link} from "react-router-dom";
import { useEffect, useState } from "react";

const App = () => {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);

  useEffect(() => {
    //const token = localStorage.getItem("token");
    //setIsUserLoggedIn(!!token);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setIsUserLoggedIn(false);
  }

  return (
    <Router>
      <nav className="bg-red-600 text-white px-6 py-4 shadow-md flex justify-between items-center">
        <div className="text-2xl font-extrabold tracking-wide">Movie Booking Site</div>
        <div className="space-x-6">
          {!isUserLoggedIn ? (
            <>
              <Link className="hover:text-red-200 transition-colors font-medium" to="/login">
                Login
              </Link>
              <Link className="hover:text-red-200 transition-colors font-medium" to="/signup">
                Signup
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="hover:text-red-200 transition-colors font-medium"
            >
              Logout
            </button>
          )}
          <Link className="hover:text-red-200 transition-colors font-medium" to="/">
            Home
          </Link>
          <Link className="hover:text-red-200 transition-colors font-medium" to="/cart">
            Cart
          </Link>
        </div>
      </nav>

      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
