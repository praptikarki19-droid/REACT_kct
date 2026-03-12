import {useSelector} from "react-redux";
import {Link, Outlet} from "react-router";

const Navbar=() => {
    const cartItem =useSelector((state)=> state.cart.items);

    console.log(cartItem);
    return(
        <>
    <div style={{
        backgroundColor:"pink",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        padding:"20px",
    }}
    >
        <div>
            <Link to="" style={{
                textDecoration:"none",
                color:"white",
                fontSize:"22px",
                fontWeight:"bold",
            }}
            >
                Logo</Link>
        </div>

                   <div>
        <ul
          style={{
            listStyle: "none",   
            display: "flex",    
            gap: "30px",       
            margin: 0,
            padding: 0,
          }}
        >

           <li>
                    <Link to="/" style={{
                        textDecoration:"none",
                        display: "flex", 
                        color: "light-blue", 
                       fontSize:"20px",
                       fontWeight:"bold",
                    }}
                    >
                        Home</Link> 
        </li>

        <li>
                    <Link to="/about" style={{
                        textDecoration:"none",
                        color:"light-blue",
                        fontSize:"20px",
                        fontWeight:"bold",
                    }}
                    >
                        About</Link>
                        </li>

                <li>
                    <Link to="/profile" style={{
                        textDecoration:"none",
                        color:"light-blue",
                        fontSize:"20px",
                        fontWeight:"bold",
                    }}
                    >
                        Profile</Link>
                        </li>
                <li>
                    <Link to="/users" style={{
                        textDecoration:"none",
                        color:"light-blue",
                        fontSize:"20px",
                        fontWeight:"bold",
                    }}
                    >
                        Users</Link>
                        </li>

                            <li>
                    <Link to="/product" style={{
                        textDecoration:"none",
                        display: "flex", 
                        color: "light-blue", 
                       fontSize:"20px",
                       fontWeight:"bold",
                    }}
                    >
                        Product</Link> 
        </li>

                   <li>
            <Link to="/cart" style={{
                position: "relative",
    fontSize: "22px",
    textDecoration: "none",
    color: "black",
    padding: "6px",
            }}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/1413/1413908.png"
                style={{ height: "20px", width: "20px" }}
              />
              <span style={{
                 position: "absolute",
    top: "-4px",
    right: "-6px",
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    fontSize: "12px",
    padding: "2px 6px",
    fontWeight: "bold",
              }}>{cartItem.length}
               
              </span>
            </Link>
          </li>


            </ul>
        </div>

    </div>
        <Outlet />
        </>

);
};

export default Navbar;

