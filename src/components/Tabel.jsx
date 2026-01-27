const Table = ({ data }) => {
  const { id, name, username, email, address } = data;
  return (
    <>
      <tr>
        <td>{id}</td>
        <td>{name}</td>
        <td>{username}</td>
        <td>{email}</td>
        <td>
          {address.city}, {address.street}, {address.zipcode}
        </td>
      </tr>
    </>
  );
};

export default Table;
