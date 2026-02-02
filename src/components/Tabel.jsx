const Table = ({ data }) => {
  const { id, name, firstName, lastName, email, address } = data;
  return (
    <>
      <tr>
        <td>{id}</td>
        <td>{name}</td>
        <td>
          {firstName} {lastName}
        </td>
        <td>{email}</td>
        <td>
          {address.address}, {address.city}, {address.postalCode}
        </td>
      </tr>
    </>
  );
};

export default Table;
