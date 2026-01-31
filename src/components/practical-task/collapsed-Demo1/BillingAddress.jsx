import axios from "axios";
import { useState } from "react";

const BillingAddress = ({ data, setData }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const { address1, address2, zipcode } = data;
  const handleInput = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !data.name ||
      !data.email ||
      !data.message ||
      !data.address1 ||
      !data.address2 ||
      !data.zipcode
    ) {
      alert("fill all data input filed");
      return;
    }
    const API =
      "https://questions.greatfrontend.com/api/questions/contact-form";
    const payload = {
      name: data.name,
      email: data.email,
      message: data.message,
      address1: data.address1,
      address2: data.address2,
      zipcode: data.zipcode,
    };
    const response = await axios.post(API, payload, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    setOpenDialog(true);
    alert(response.data || "Data successfully saved");
  };

  return (
    <div>
      <h2>Billing Address</h2>
      <div style={{ width: "300px" }}>
        <form
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          onSubmit={handleSubmit}
        >
          <input
            name="address1"
            placeholder="enter address 1"
            onChange={handleInput}
            value={address1}
            className="input"
          />
          <input
            name="address2"
            placeholder="enter address 2"
            onChange={handleInput}
            value={address2}
            className="input"
          />
          <input
            name="zipcode"
            placeholder="enter zipcode"
            onChange={handleInput}
            value={zipcode}
            className="input"
          />
          <button type="submit" className="btn">Submit</button>
        </form>
      </div>
      {openDialog && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setOpenDialog(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
              zIndex: 999,
            }}
          />

          {/* Modal */}
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              width: "350px",
              zIndex: 1000,
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
              color: "black",
            }}
          >
            <h2>Submitted Data</h2>

            <p>
              <b>Name:</b> {data.name}
            </p>
            <p>
              <b>Email:</b> {data.email}
            </p>
            <p>
              <b>Message:</b> {data.message}
            </p>
            <p>
              <b>Address 1:</b> {data.address1}
            </p>
            <p>
              <b>Address 2:</b> {data.address2}
            </p>
            <p>
              <b>Zipcode:</b> {data.zipcode}
            </p>

            <button
              onClick={() => setOpenDialog(false)}
              style={{ marginTop: "10px" }}
              className="btn"
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BillingAddress;
