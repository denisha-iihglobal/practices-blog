import axios from "axios";

const BillingAddress = ({ data, setData }) => {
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
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default BillingAddress;
