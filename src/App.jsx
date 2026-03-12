import {Link, Routes, Route} from "react-router";

import Home from "./pages/Home";
import About from "./About";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Setting from "./pages/Setting";
import Navbar from "./pages/Navbar";
import ChangePassword from "./pages/ChangePassword";
import PageNotFound from "./pages/PageNotFound";
import User from "./pages/User";
import UserDetails from "./pages/UserDetails";
import Product from "./pages/Product";
import Cart from "./pages/cart";


const App = () => {
  return (
   <>
  
   <Routes>
    <Route element={<Navbar />} >
      <Route path={"/"} element={<Home/>} />
      <Route path={"/product"} element={<Product/>}/>
      <Route path={"/about"} element={<About/>} />
      <Route path={"/users"} element={<User/>} />
      <Route path={"/user/:id"} element={<UserDetails/>}/>
      <Route path={"/cart"} element={<Cart/>}/>
     </Route>
  

      <Route path={"/profile"} element={<Profile/>}>
      <Route index element={<EditProfile/>} />
      <Route path={"setting"} element={<Setting/>}/>
      <Route path={"changePassword"} element={<ChangePassword/>} />
      </Route>

      <Route path="*/" element={<PageNotFound/>} />
   </Routes>

   </>
  );
};

export default App;
