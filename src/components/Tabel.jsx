const Table = ({ data }) => {
  const { id, firstName, lastName, email, address } = data;
  return (
    <>
      <tr>
        <td>{id}</td>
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
