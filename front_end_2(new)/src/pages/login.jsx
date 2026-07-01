import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();
    setError("");

    try {

      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username: email,
          password: password,
        }),
      });


      const data = await response.json();


      if (response.ok) {

        // Save token and role
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);


        alert("Login successful!");


        // Redirect based on role
        if (data.role === "admin") {

          navigate("/admin");

        } else if (data.role === "agent") {

    navigate("/agent-dashboard");

} else {

          navigate("/home");

        }


      } else {

        setError(data.message || "Wrong email or password.");

      }


    } catch (err) {

      console.log(err);
      setError("Cannot connect to server.");

    }

  };


  return (

    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12 dark:bg-slate-900">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl dark:bg-slate-800">


        <div className="text-center">

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome Back
          </h2>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Please sign in to your account
          </p>

        </div>



        <form className="mt-8 space-y-6" onSubmit={handleLogin}>


          {error && (
            <p className="text-red-500 text-center">
              {error}
            </p>
          )}



          <div>

            <label className="block text-sm font-medium">
              Email Address
            </label>


            <input

              type="email"
              required
              value={email}
              placeholder="name@email.com"

              onChange={(e)=>setEmail(e.target.value)}

              className="mt-1 block w-full rounded-lg border px-3 py-2"

            />

          </div>




          <div>

            <label className="block text-sm font-medium">
              Password
            </label>


            <input

              type="password"
              required
              value={password}
              placeholder="*******"

              onChange={(e)=>setPassword(e.target.value)}

              className="mt-1 block w-full rounded-lg border px-3 py-2"

            />

          </div>




          <button

            type="submit"

            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white"

          >

            Sign In

          </button>



        </form>


      </div>


    </div>

  );

}


export default Login;