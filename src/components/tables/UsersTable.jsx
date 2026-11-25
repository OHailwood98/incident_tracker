import React from "react";
import Table from "react-bootstrap/Table";
import { useSelector, useDispatch } from "react-redux";

import { MakeAdmin } from "../../redux/actions/usersActions";
import UserRow from "./userRow";

function UsersTable() {
  const dispatch = useDispatch();
  let users = useSelector((state) => state.users);

  users = FixList(users);

  function changeRole(id, role) {
    dispatch(MakeAdmin(id, role));
  }

  let tableData = users.map((user) => {
    return <UserRow user={user} changeRole={changeRole} />;
  });

  return (
    <Table striped bordered size="sm">
      <thead>
        <tr>
          <th>UserName</th>
          <th>Email</th>
          <th>Role</th>
          <th>change</th>
        </tr>
      </thead>
      <tbody>{tableData}</tbody>
    </Table>
  );
}

function FixList(list) {
  let newList = [];
  let username = useSelector((state) => state.user.username);
  list.forEach((item) => {
    if (item.username !== username) {
      newList.push(item);
    }
  });
  return newList;
}

export default UsersTable;
