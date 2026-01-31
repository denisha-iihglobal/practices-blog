import { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import BillingAddress from "./BillingAddress";

const CollapsedDemo1 = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
    address1 : "",
    address2     : "",
    zipcode : "",
  });
  const [active, setActive] = useState(0);
  const collapsed = [
    { title: "Personal Information", component: PersonalInfo },
    { title: "Billing Address", component: BillingAddress },
  ];
  const handleToggle = (index) => {
    setActive(active === index ? null : index);
  };
 
  return (
    <div>
      {collapsed.map((item, index) => {
        const Components = item.component;
        return (
          <div key={index}>
            <div
              onClick={() => handleToggle(index)}
              style={{
                padding: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                background: "#f5f5f5",
                borderBottom: "1px solid #ddd",
                color: "black",
              }}
            >
              {item.title}
            </div>
            <div>
              {active === index && (
                <div style={{ padding: "10px" }}>
                  <Components data={data} setData={setData} />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default CollapsedDemo1;
