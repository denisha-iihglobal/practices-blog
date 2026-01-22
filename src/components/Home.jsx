import axios from "axios"
import { useEffect, useState } from "react"
import Table from "./Tabel"

const Home = () => {
    const API = "https://jsonplaceholder.typicode.com/users"
    const [data,setData] = useState([])
    const [search,setSearch] = useState("")
    const [filter,setFilter] = useState([])

    const fetchData = async() => {
      const result = await axios.get(API)
      setData(result.data)
      setFilter(result.data)
    }

    useEffect(() => {
      fetchData()
    },[])
   
    const handleSearch = (e) => {
      const value = e.target.value
      setSearch(value)
      const result = data.filter((item)=> item.name.toLowerCase().includes(value) || item.email.toLowerCase().includes(value))
      setFilter(result)
    }

    return (
        <>
       <input placeholder="search name and email" value={search} onChange={handleSearch}/>
       <button onClick={() => setFilter([...filter].sort((a,b) => a.id - b.id))}>A-B</button>
       <button onClick={() => setFilter([...filter].sort((a,b) => b.id - a.id))}>B-A</button>
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>

             {filter.slice(0,10).map((item) => (
          <Table key={item.id} data={item}/>
        ))

        }
          </tbody>
        </table>
       
        </>
    )
}

export default Home