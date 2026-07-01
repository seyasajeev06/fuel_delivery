import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const LOCATION_DATA = {
  "India": {
    code: "+91",
    states: {
      "Kerala": ["Palakkad", "Thrissur", "Ernakulam", "Malappuram", "Thiruvananthapuram"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
      "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubli"]
    }
  },
  "United States": {
    code: "+1",
    states: {
      "California": ["Los Angeles", "San Francisco", "San Diego"],
      "Texas": ["Houston", "Austin", "Dallas"],
      "New York": ["New York City", "Buffalo", "Rochester"]
    }
  },
  "United Kingdom": {
    code: "+44",
    states: {
      "England": ["London", "Manchester", "Birmingham"],
      "Scotland": ["Edinburgh", "Glasgow", "Aberdeen"],
      "Wales": ["Cardiff", "Swansea"]
    }
  }
};

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (country && LOCATION_DATA[country]) {
      setCountryCode(LOCATION_DATA[country].code);
    }
    setState('');
    setDistrict('');
  }, [country]);

  useEffect(() => {
    setDistrict('');
  }, [state]);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    const registrationPayload = {
      firstName,
      lastName,
      country,
      state,
      district,
      phoneNumber: `${countryCode} ${phoneNumber}`,
      email,
      password
    };

    try {
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registrationPayload)
      });

      if (response.ok) {
        alert("Registration Successful!");
        navigate('/login');
      } else {
        alert("Registration failed. Please check your details.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to registration services.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Create Customer Account</h2>
        
        <form onSubmit={handleRegisterSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">First Name *</label>
              <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Name</label>
              <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"/>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4">
            <span className="text-sm font-semibold text-gray-600 block">Location Details</span>
            
            <div>
              <label className="block text-xs font-medium text-gray-500">Country *</label>
              <select required value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white">
                <option value="">Select Country</option>
                {Object.keys(LOCATION_DATA).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500">State *</label>
                <select required value={state} onChange={(e) => setState(e.target.value)} disabled={!country} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white disabled:bg-gray-100">
                  <option value="">Select State</option>
                  {country && Object.keys(LOCATION_DATA[country].states).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500">District *</label>
                <select required value={district} onChange={(e) => setDistrict(e.target.value)} disabled={!state} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white disabled:bg-gray-100">
                  <option value="">Select District</option>
                  {country && state && LOCATION_DATA[country].states[state].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number *</label>
            <div className="mt-1 flex rounded-xl shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-300 bg-gray-100 text-gray-600 sm:text-sm font-semibold">
                {countryCode}
              </span>
              <input type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="block w-full flex-1 rounded-r-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address *</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password *</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"/>
          </div>

          <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow transition duration-150 mt-4 text-center">
            Sign Up
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account? <Link to="/login" className="text-amber-600 font-semibold hover:underline">Log In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;