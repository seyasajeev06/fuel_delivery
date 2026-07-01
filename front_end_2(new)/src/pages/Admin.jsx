import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {

  const navigate = useNavigate();
  const [agents, setAgents] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [selectedAgent, setSelectedAgent] = useState({});


  const loadData = async () => {

    const customerRes = await fetch(
      "http://localhost:3000/admin/customers"
    );

    const agentRes = await fetch(
      "http://localhost:3000/admin/agents"
    );

    const orderRes = await fetch(
      "http://localhost:3000/admin/orders"
    );


    setCustomers(await customerRes.json());
    setAgents(await agentRes.json());
    setOrders(await orderRes.json());

  };



  useEffect(() => {
    loadData();
  }, []);



  const assignAgent = async (orderId) => {


    if (!selectedAgent[orderId]) {
      alert("Select delivery agent");
      return;
    }


    await fetch(
      `http://localhost:3000/admin/assign/${orderId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          agentId: selectedAgent[orderId]

        })

      }
    );


    alert("Agent Assigned");

    loadData();

  };




  const updateStatus = async (id, status) => {


    await fetch(
      `http://localhost:3000/admin/status/${id}`,
      {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          status
        })

      }
    );


    loadData();

  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (

    <div className="min-h-screen bg-slate-100 p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Admin Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition shadow-md"
        >
          Log Out
        </button>
      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">


        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-gray-500">
            Customers
          </h3>

          <p className="text-3xl font-bold">
            {customers.length}
          </p>

        </div>



        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-gray-500">
            Orders
          </h3>

          <p className="text-3xl font-bold">
            {orders.length}
          </p>

        </div>



        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-gray-500">
            Agents
          </h3>

          <p className="text-3xl font-bold">
            {agents.length}
          </p>

        </div>



        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-gray-500">
            Pending
          </h3>

          <p className="text-3xl font-bold">
            {
              orders.filter(o => o.status === "Pending").length
            }
          </p>

        </div>



      </div>





      {/* Customer Details */}

      <div className="bg-white rounded-xl shadow p-6 mb-10">
        <h2 className="text-2xl font-bold mb-5">Customer Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map((customer) => (
                  <tr key={customer._id || customer.id || customer.email} className="border-b last:border-b-0">
                    <td className="p-3">
                      {customer.firstName || customer.name || customer.username || 'N/A'}
                      {customer.lastName ? ` ${customer.lastName}` : ''}
                    </td>
                    <td className="p-3">{customer.email || 'N/A'}</td>
                    <td className="p-3">{customer.phone || customer.mobile || 'N/A'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="p-3 text-center text-sm text-gray-500">
                    No customer records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Orders */}

      <div className="bg-white rounded-xl shadow p-6 mb-10">


        <h2 className="text-2xl font-bold mb-5">
          Orders
        </h2>


        <div className="overflow-x-auto">


          <table className="w-full">

            <thead className="bg-slate-200">

              <tr>

                <th className="p-3">Customer</th>
                <th>Fuel</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Agent</th>
                <th>Action</th>

              </tr>

            </thead>



            <tbody>


              {
                orders.map(order => (


                  <tr key={order._id}
                    className="border-b text-center">


                    <td className="p-3">

                      <div>{order.customer}</div>
                      <div className="text-sm text-gray-500">
                        {order.phone}
                      </div>

                    </td>



                    <td>
                      {order.fuelType}
                    </td>



                    <td>
                      {order.quantity} L
                    </td>




                    <td>

                      <select

                        value={order.status}

                        onChange={(e) =>
                          updateStatus(
                            order._id,
                            e.target.value
                          )
                        }

                        className="border p-2 rounded"


                      >

                        <option>Pending</option>
                        <option>Assigned</option>
                        <option>Out For Delivery</option>
                        <option>Delivered</option>


                      </select>

                    </td>




                    <td>

                      {
                        order.assignedTo
                          ?
                          order.assignedTo.username
                          :
                          "Not Assigned"
                      }

                    </td>




                    <td>


                      <select

                        onChange={(e) =>

                          setSelectedAgent({

                            ...selectedAgent,

                            [order._id]: e.target.value

                          })

                        }

                        className="border p-2 rounded"


                      >

                        <option>
                          Select Agent
                        </option>


                        {
                          agents.map(agent => (

                            <option

                              key={agent._id}

                              value={agent._id}

                            >

                              {agent.username}

                            </option>

                          ))

                        }


                      </select>



                      <button

                        onClick={() => assignAgent(order._id)}

                        className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"

                      >

                        Assign

                      </button>


                    </td>



                  </tr>


                ))

              }


            </tbody>


          </table>


        </div>

      </div>






      {/* Agents */}


      <div className="bg-white rounded-xl shadow p-6">


        <h2 className="text-2xl font-bold mb-5">
          Delivery Agents
        </h2>


        <div className="grid md:grid-cols-3 gap-5">


          {
            agents.map(agent => (


              <div

                key={agent._id}

                className="border rounded-xl p-5"

              >


                <h3 className="font-bold text-xl">

                  {agent.username}

                </h3>


                <p>
                  Status :
                  <span className="text-green-600">
                    {agent.status}
                  </span>
                </p>


              </div>


            ))

          }


        </div>


      </div>




    </div>

  );

}


export default Admin;