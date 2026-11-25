import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function UserRow({ user, changeRole }) {
  const [role, setRole] = useState(user.role);

  function toggleAdmin(role) {
    setRole(role);
  }

  return (
    <React.Fragment key={user._id}>
      <tr>
        <td>{user.username}</td>
        <td>{user.email}</td>
        <td>
          <Form.Select
            aria-label="Default select example"
            value={role}
            onChange={(e) => toggleAdmin(e.target.value)}
          >
            <option value={"USR"}>User</option>
            <option value={"HMNG"}>Hardware Manager</option>
            <option value={"SMNG"}>Software Manager</option>
          </Form.Select>
        </td>
        <td>
          <Button onClick={(e) => changeRole(user._id, role)}>Set Role</Button>
        </td>
      </tr>
    </React.Fragment>
  );
}

export default UserRow;
