// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaCreditCard, FaLock } from "react-icons/fa";
// import toast from "react-hot-toast";
// import api from "../api/axiosInstance";

// const Payment = () => {
//   const navigate = useNavigate();
//   const { state } = useLocation();

//   const { Items, totalsum, address } = state || {};

//   const [payment, setPayment] = useState({
//     cardNumber: "",
//     name: "",
//     expiry: "",
//     cvv: "",
//   });

//   const handlePayment = async () => {
//     if (!payment.cardNumber || !payment.name || !payment.expiry || !payment.cvv) {
//       toast.error("Fill all payment details");
//       return;
//     }

//     try {
//       const payload = {
//         address: {
//           fullName: address.name,
//           phone: address.phone,
//           street: address.street,
//           city: address.city,
//           pincode: address.pincode,
//         },
//         Items,
//         totalsum,
//       };

//       const res = await api.post("/order/details", payload);

//       if (res.data.success) {
//         toast.success("Payment Successful 🎉");

//         // 🔥 GO BACK TO CHECKOUT WITH SUCCESS FLAG
//         navigate("/checkout", {
//           state: { paymentSuccess: true },
//         });
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Payment Failed ❌");
//     }
//   };

//   if (!state) {
//     return <div className="pt-32 text-center">No Payment Data</div>;
//   }

//   return (
//     <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
//       <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

//         <h2 className="text-2xl font-bold mb-6 text-center">
//           Payment Gateway 💳
//         </h2>

//         <div className="space-y-4">

//           <div className="flex items-center border rounded-lg p-3">
//             <FaCreditCard className="mr-2 text-gray-500"/>
//             <input
//               type="text"
//               placeholder="Card Number"
//               value={payment.cardNumber}
//               onChange={(e) => setPayment({...payment, cardNumber: e.target.value})}
//               className="w-full outline-none"
//             />
//           </div>

//           <input
//             type="text"
//             placeholder="Card Holder Name"
//             value={payment.name}
//             onChange={(e) => setPayment({...payment, name: e.target.value})}
//             className="w-full border p-3 rounded-lg"
//           />

//           <div className="flex gap-2">
//             <input
//               type="text"
//               placeholder="MM/YY"
//               value={payment.expiry}
//               onChange={(e) => setPayment({...payment, expiry: e.target.value})}
//               className="w-1/2 border p-3 rounded-lg"
//             />

//             <input
//               type="password"
//               placeholder="CVV"
//               value={payment.cvv}
//               onChange={(e) => setPayment({...payment, cvv: e.target.value})}
//               className="w-1/2 border p-3 rounded-lg"
//             />
//           </div>
//         </div>

//         <div className="flex justify-between mt-6 text-lg font-bold">
//           <span>Total</span>
//           <span className="text-green-600">₹{totalsum}</span>
//         </div>

//         <button
//           onClick={handlePayment}
//           className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
//         >
//           <FaLock /> Pay & Place Order
//         </button>

//         <p className="text-xs text-gray-400 text-center mt-4">
//           🔒 Demo Payment (No real transaction)
//         </p>

//       </div>
//     </section>
//   );
// };

// export default Payment;

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCreditCard, FaLock, FaArrowLeft, FaMapMarkerAlt, FaUser, FaPhone } from "react-icons/fa";
import toast from "react-hot-toast";
import api from "../api/axiosInstance";

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const { Items, totalsum, address } = state || {};

  const [payment, setPayment] = useState({
    cardNumber: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const validatePayment = () => {
    const newErrors = {};
    if (!payment.cardNumber || payment.cardNumber.replace(/\s/g, "").length < 16) {
      newErrors.cardNumber = "Enter valid 16-digit card number";
    }
    if (!payment.name.trim()) {
      newErrors.name = "Card holder name is required";
    }
    if (!payment.expiry || payment.expiry.length < 5) {
      newErrors.expiry = "Enter valid expiry (MM/YY)";
    }
    if (!payment.cvv || payment.cvv.length < 3) {
      newErrors.cvv = "Enter valid CVV";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!validatePayment()) {
      toast.error("Please fill all payment details correctly");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        address: {
          fullName: address.name,
          phone: address.phone,
          street: address.street,
          city: address.city,
          pincode: address.pincode,
        },
        Items,
        totalsum,
      };

      const res = await api.post("/order/details", payload);

      if (res.data.success) {
        toast.success("Payment Successful! 🎉");
        navigate("/checkout", {
          state: { 
            paymentSuccess: true,
            user: res.data.user 
          },
        });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Payment Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  if (!state || !Items || !address) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <p className="text-xl font-semibold text-gray-600 mb-4">No Payment Data Found</p>
        <button 
          onClick={() => navigate("/checkout")} 
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Go to Checkout
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-100 pt-24 pb-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <FaArrowLeft /> Back to Checkout
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left: Order Summary & Address */}
          <div className="space-y-4">
            
            {/* Shipping Address Card */}
            <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500" /> Shipping Address
              </h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p className="flex items-center gap-2">
                  <FaUser className="text-gray-400" /> 
                  <span className="font-medium text-gray-800">{address.name}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FaPhone className="text-gray-400" /> 
                  {address.phone}
                </p>
                <p className="mt-2 text-gray-700">
                  {address.street}, {address.city} - {address.pincode}
                </p>
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-lg font-bold mb-3">Order Summary</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {Items.map((item) => (
                  <div key={item._id} className="flex justify-between items-center text-sm border-b pb-2">
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-500">Size: {item.size} × {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-700">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-3 border-t text-lg font-bold">
                <span>Total</span>
                <span className="text-green-600">₹{totalsum}</span>
              </div>
            </div>
          </div>

          {/* Right: Payment Form */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <h2 className="text-xl font-bold mb-6 text-center flex items-center justify-center gap-2">
              <FaCreditCard className="text-blue-500" /> Payment Details
            </h2>

            <div className="space-y-4">
              
              {/* Card Number */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Card Number</label>
                <div className={`flex items-center border rounded-lg p-3 ${errors.cardNumber ? "border-red-500" : "border-gray-200"}`}>
                  <FaCreditCard className="mr-2 text-gray-400"/>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={payment.cardNumber}
                    onChange={(e) => setPayment({...payment, cardNumber: formatCardNumber(e.target.value)})}
                    maxLength={19}
                    className="w-full outline-none text-sm"
                  />
                </div>
                {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
              </div>

              {/* Card Holder Name */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Card Holder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={payment.name}
                  onChange={(e) => setPayment({...payment, name: e.target.value})}
                  className={`w-full border p-3 rounded-lg text-sm outline-none ${errors.name ? "border-red-500" : "border-gray-200"}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Expiry & CVV */}
              <div className="flex gap-3">
                <div className="w-1/2">
                  <label className="text-xs text-gray-500 mb-1 block">Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={payment.expiry}
                    onChange={(e) => setPayment({...payment, expiry: formatExpiry(e.target.value)})}
                    maxLength={5}
                    className={`w-full border p-3 rounded-lg text-sm outline-none ${errors.expiry ? "border-red-500" : "border-gray-200"}`}
                  />
                  {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                </div>

                <div className="w-1/2">
                  <label className="text-xs text-gray-500 mb-1 block">CVV</label>
                  <input
                    type="password"
                    placeholder="•••"
                    value={payment.cvv}
                    onChange={(e) => setPayment({...payment, cvv: e.target.value.replace(/\D/g, "")})}
                    maxLength={4}
                    className={`w-full border p-3 rounded-lg text-sm outline-none ${errors.cvv ? "border-red-500" : "border-gray-200"}`}
                  />
                  {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                </div>
              </div>
            </div>

            {/* Pay Button */}
            <button
              onClick={handlePayment}
              disabled={loading}
              className={`w-full mt-6 bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${loading ? "opacity-70 cursor-not-allowed" : "hover:shadow-lg active:scale-95"}`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  <FaLock /> Pay ₹{totalsum}
                </>
              )}
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              🔒 This is a demo payment gateway. No real transaction will occur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
