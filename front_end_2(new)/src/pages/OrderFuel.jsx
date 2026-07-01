import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Hierarchical location data structure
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

function OrderFuel() {
  const navigate = useNavigate();

  // Form Field States
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fuelType, setFuelType] = useState('');
  const [liters, setLiters] = useState('');
  
  // Pricing States
  const [fuelPrice, setFuelPrice] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const FUEL_RATES = {
    Petrol: 114.51,
    Diesel: 93.53,
    Premium: 121.27
  };

  // Automatically update the country code prefix when the country changes
  useEffect(() => {
    if (country && LOCATION_DATA[country]) {
      setCountryCode(LOCATION_DATA[country].code);
    }
    setState('');
    setDistrict('');
  }, [country]);

  // Reset district if state changes
  useEffect(() => {
    setDistrict('');
  }, [state]);

  // Dynamic live pricing computation
  useEffect(() => {
    if (fuelType && liters) {
      const perLiterRate = FUEL_RATES[fuelType] || 0;
      const fuelTotal = perLiterRate * parseFloat(liters);
      
      const deliveryShipping = 40;

      setFuelPrice(fuelTotal);
      setShippingCost(deliveryShipping);
      setTotalPrice(fuelTotal + deliveryShipping);
    } else {
      setFuelPrice(0);
      setShippingCost(0);
      setTotalPrice(0);
    }
  }, [fuelType, liters]);

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    const orderSummary = {
      customerName: `${firstName} ${lastName}`,
      address: `${landmark}, ${city}, ${district}, ${state}, ${country} - ${pincode}`,
      phone: `${countryCode} ${phoneNumber}`,
      fuelType,
      liters,
      totalAmount: totalPrice
    };

    navigate('/payment', { state: orderSummary });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">Fuel Delivery Details</h2>
        
        <form onSubmit={handleSubmitOrder} className="space-y-6">
          
          {/* Name Row */}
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

          {/* Contact Row with Country Code Prefix */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number *</label>
            <div className="mt-1 flex rounded-xl shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-300 bg-gray-100 text-gray-600 sm:text-sm font-semibold">
                {countryCode}
              </span>
              <input 
                type="tel" 
                required 
                pattern="[0-9]{10}" 
                placeholder="10-digit mobile number" 
                value={phoneNumber} 
                onChange={(e) => setPhoneNumber(e.target.value)} 
                className="block w-full flex-1 rounded-r-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"
              />
            </div>
          </div>

          {/* Dynamic Address Selector Cascade */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4">
            <span className="text-sm font-semibold text-gray-600 block">Delivery Destination</span>
            
            {/* Country Selector */}
            <div>
              <label className="block text-xs font-medium text-gray-500">Country *</label>
              <select required value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white">
                <option value="">Select Country</option>
                {Object.keys(LOCATION_DATA).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* State and District Options layout */}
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-500">Town / City *</label>
                <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white"/>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500">Pincode *</label>
                <input type="text" required value={pincode} onChange={(e) => setPincode(e.target.value)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white"/>
              </div>
            </div>

            {/* Replaced Map Location input with Landmark */}
            <div>
              <label className="block text-xs font-medium text-gray-500">Landmark *</label>
              <input type="text" required placeholder="e.g. Near Government School, Opposite Petrol Pump" value={landmark} onChange={(e) => setLandmark(e.target.value)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 bg-white"/>
            </div>
          </div>

          {/* Fuel Customization */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Type of Fuel *</label>
              <select required value={fuelType} onChange={(e) => setFuelType(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50">
                <option value="">Select Fuel</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Premium">Premium</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Quantity (Liters) *</label>
              <input type="number" min="1" required value={liters} onChange={(e) => setLiters(e.target.value)} className="mt-1 block w-full rounded-xl border border-gray-300 p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-gray-50"/>
            </div>
          </div>

          {/* Price Preview break-up */}
          {/* Price Preview break-up */}
{fuelType && liters && (
  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-4 space-y-2">
    <div className="flex justify-between text-sm text-gray-700">
      <span>Fuel Cost ({liters}L x ₹{FUEL_RATES[fuelType]}/L):</span>
      <span className="font-semibold">₹{fuelPrice}</span>
    </div>
    <div className="flex justify-between text-sm text-gray-700">
      {/* Label changed from per km to standard flat delivery charge */}
      <span>Shipping Fee (Standard Flat Charge):</span>
      <span className="font-semibold">₹{shippingCost}</span>
    </div>
    <hr className="border-amber-200" />
    <div className="flex justify-between text-base font-bold text-gray-900">
      <span>Total Amount Payable:</span>
      <span>₹{totalPrice}</span>
    </div>
  </div>
)}


          <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow transition duration-150 mt-4 text-center">
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
}

export default OrderFuel;