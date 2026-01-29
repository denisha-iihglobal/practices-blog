import { useState } from "react";
import ChangesPassword from "./ChangesPassword";
import Profile from "./Profile";
import "./profile.css";

const Page = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    name: "",
    age: "",
    gender: "",
    currentPass: "",
    newPass: "",
    confirmPass: "",
  });
  const tabs = [
    {
      name: "profile",
      components: Profile,
    },
    {
      name: "Change Password",
      components: ChangesPassword,
    },
  ];
  const ActiveTabComponents = tabs[activeTab].components;
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(data);
  };
  const handlePrevious = () => {
    setActiveTab((prev) => prev - 1);
  };
  const handleNext = () => {
    setActiveTab((prev) => prev + 1);
  };
  return (
    <div>
      <h1>User Profile</h1>
      <p>This is the user profile page.</p>
      <div>
        <form onSubmit={handleSubmit}>
          <div className="tab-container">
            {tabs.map((item, index) => (
              <div
                key={index}
                className="tab-title"
                onClick={() => setActiveTab(index)}
              >
                {item.name}
              </div>
            ))}
          </div>
          <div className="body-data">
            <ActiveTabComponents data={data} setData={setData} />
          </div>
          {activeTab > 0 && (
            <button onClick={handlePrevious}>Previous</button>
          )}
          {activeTab < tabs.length - 1 && (
            <button onClick={handleNext}>Next</button>
          )}
          {activeTab === tabs.length - 1 && (
            <button type="submit">Submit</button>
          )}
        </form>
      </div>
    </div>
  );
};

export default Page;
