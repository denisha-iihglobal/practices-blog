const ChangesPassword = ({ data, setData }) => {
  const { currentPass, newPass, confirmPass } = data;
  const handleInput = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div>
      <div>
        <label>Current Password</label> <n />
        <n />
        <input
          name="currentPass"
          value={currentPass}
          placeholder="Enter current password"
          onChange={handleInput}
        />
      </div>
      <br />
      <div>
        <label>New Password</label> <n />
        <n />
        <input
          name="newPass"
          value={newPass}
          placeholder="Enter new password"
          onChange={handleInput}
        />
      </div>
      <br />
      <div>
        <label>Confirm Password</label> <n />
        <n />
        <input
          name="confirmPass"
          value={confirmPass}
          placeholder="Enter confirm password"
          onChange={handleInput}
        />
      </div>
      <br />
    </div>
  );
};
export default ChangesPassword;
