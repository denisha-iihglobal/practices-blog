import axios from "axios";
import { useEffect, useState } from "react";
import Table from "./Tabel";

const Home = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState([]);
  const fetchData = async () => {
    const API = "https://jsonplaceholder.typicode.com/users";
    const res = await axios.get(API);
    setData(res.data);
    setFilter(res.data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    const filterData = data.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.email.toLowerCase().includes(value),
    );
    setFilter(filterData);
  };
  return (
    <>
      <h1>Welcome to the Home Page</h1>

      <input
        placeholder="Search by name and email"
        value={search}
        onChange={handleSearch}
      />
      <button
        onClick={() => setFilter([...filter].sort((a, b) => a.id - b.id))}
      >
        A-B
      </button>
      <button
        onClick={() => setFilter([...filter].sort((a, b) => b.id - a.id))}
      >
        B-A
      </button>
      <button
        onClick={() =>
          setFilter([...filter].sort((a, b) => a.name.localeCompare(b.name)))
        }
      >
        Name A-B
      </button>
        <button onClick={() => setFilter([...filter].sort((a,b) => a.name.slice(-1).localeCompare(b.name.slice(-1))))}>name last latter wise sorting A - B</button>
      <div>
        <table border={1} cellPadding={10} cellSpacing={0}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {filter.map((item) => (
              <Table key={item.id} data={item} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Home;
