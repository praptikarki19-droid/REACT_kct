import React from 'react'
import { Link, useParams } from 'react-router'

const UserDetails = () => {
    const data=useParams();
    console.log(data);
  return (
    <div>
        <h1>UserDetails</h1>
    <h1>User ID is:{data.id} </h1>
    <Link to={"/users"}>Back</Link>
      </div>
  );
};
export default UserDetails;