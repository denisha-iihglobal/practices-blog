import axios from "axios";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Table = lazy(() => import("./Tabel"));

const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

const Home = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState([]);
  const [rowPerPage, setRowPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchData = async () => {
    const API = "https://dummyjson.com/users";
    const res = await axios.get(API);
    setData(res.data.users);
    setFilter(res.data.users);
  };
  useEffect(() => {
    fetchData();
  }, []);

  const debouncedSearch = useRef(
    debounce((value) => {
      setSearch(value);
    }, 400),
  ).current;

  const handleSearch = (e) => {
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    const filtered = data.filter(
      (item) =>
        item.firstName.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase()),
    );

    setFilter(filtered);
    setCurrentPage(1);
  }, [search, data]);

  const totalPages = Math.ceil(filter.length) / rowPerPage;
  const startIndex = (currentPage - 1) * rowPerPage;
  const endIndex = startIndex + rowPerPage;
  const currentData = filter.slice(startIndex, endIndex);

  const handleRowPerPage = (e) => [
    setRowPerPage(Number(e.target.value)),
    setCurrentPage(1),
  ];

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  return (
    <>
      <h1>Welcome to the Home Page</h1>

      <input placeholder="Search by name and email" onChange={handleSearch} />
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
          setFilter(
            [...filter].sort((a, b) => a.firstName.localeCompare(b.firstName)),
          )
        }
      >
        Name A-B
      </button>
      <button
        onClick={() =>
          setFilter(
            [...filter].sort((a, b) =>
              a.firstName.slice(-1).localeCompare(b.firstName.slice(-1)),
            ),
          )
        }
      >
        firstName last latter wise sorting A - B
      </button>
      <div>
        <table border={1} cellPadding={10} cellSpacing={0}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Username</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            <Suspense
              fallback={
                <tr>
                  <td colSpan={4}>Loading rows...</td>
                </tr>
              }
            >
              {currentData.map((item) => (
                <Table key={item.id} data={item} />
              ))}
            </Suspense>
          </tbody>
        </table>
      </div>
      <div>
        <select value={rowPerPage} onChange={handleRowPerPage}>
          <option value={10}>Show 10</option>
          <option value={20}>Show 20</option>
          <option value={30}>Show 30</option>
        </select>
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </>
  );
};

export default Home;
