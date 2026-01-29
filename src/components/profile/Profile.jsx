const Profile = ({ data, setData }) => {
  const { name, age, gender } = data;

  const handleInput = (e) => {
    const {name,value} = e.target;
    setData(prev => ({
        ...prev,
        [name]:value
    }))
  };
  return (
    <div>
      <div>
        <label>Name</label> <n />
        <n />
        <input
          name="name"
          placeholder="Enter name"
          value={name}
          onChange={handleInput}
        />
      </div>{" "}
      <br />
      <div>
        <label>Age</label> <n />
        <n />
        <input
          name="age"
          placeholder="Enter age"
          value={age}
          onChange={handleInput}
        />
      </div><br/>
      <div>
        <select name="gender" value={gender} onChange={handleInput}>
            <option value=''>Select Gender</option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
        </select>
      </div>
    </div>
  );
};

export default Profile;
