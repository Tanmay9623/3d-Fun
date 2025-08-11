import React, { useState, useEffect } from "react";
import Loading from "./components/Loading/Loading";
import Nav from "./components/Nav/Nav.jsx";
import Home from "./Components/Home/Home.jsx"
import '@fortawesome/fontawesome-free/css/all.min.css';
import Logo from "./Components/Logo/Logo.jsx"





export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  return <>{loading ? <Loading /> :<> 
  <Logo/>
  <Nav />
  <Home/>
  
  </>
  
  }</>;
}
