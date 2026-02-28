import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import SignUp from "./pages/SignUp";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BrowseList from "./pages/BrowseList";


export default function App() {
  return (
<>
<BrowserRouter>
<Routes>
  <Route path="/Signup" element={<SignUp/>}/>
   <Route path="/login" element={<Login/>}/>
    <Route path="/otp" element={<Otp/>}/>
    <Route path="/navbar" element={<Navbar/>}/>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/browseList" element={<BrowseList/>}/>


</Routes>
</BrowserRouter>

{/* <Login/> */}
{/* <Otp/> */}
{/* <SignUp/> */}
</>

  )
}