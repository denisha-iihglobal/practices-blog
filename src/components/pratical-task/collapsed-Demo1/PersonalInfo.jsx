const PersonalInfo = ({ data, setData }) => {
  const { name, email, message } = data;
  const handleInput = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div>
      <h2>Personal Information</h2>
      <div style={{ width: "300px" }}>
        <form style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            name="name"
            placeholder="Enter name"
            className="input"
            onChange={handleInput}
            value={name}
          />
          <input
            name="email"
            placeholder="Enter email"
            className="input"
            onChange={handleInput}
            value={email}
          />
          <textarea
            name="message"
            placeholder="Enter message"
            className="input"
            onChange={handleInput}
            value={message}
            rows={4}
          />
        </form>
      </div>
    </div>
  );
};

export default PersonalInfo;
