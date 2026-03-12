import { Link, Outlet } from "react-router";

const Profile = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Profile Page</h1>
      
<Link to={"/"}>Back to Home</Link>
      <div style={{marginBottom:'20px'}}>

        <Link to={""} style={{ margin: "20px", fontSize: "20px" }} >
          EditProfile</Link>

        <Link to={"setting"} style={{ margin: "20px", fontSize: "20px" }}
        >
          Setting</Link>


        <Link to={"changePassword"} style={{ margin: "20px", forntsize: "20px" }}
        >
          ChangePassword </Link>
      </div>

      <Outlet />
    </div>
  );
};
export default Profile;
