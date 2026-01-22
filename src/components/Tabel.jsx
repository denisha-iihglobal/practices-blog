const Table = ({ data }) => {
  const { id, name, email,address } = data


  return (
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>{email}</td>
      <td>{address.city}</td>
    </tr>
  )
}

export default Table
