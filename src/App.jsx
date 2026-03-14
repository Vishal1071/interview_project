import './App.css'
import { Routes, Route } from "react-router-dom";
import UserRoute from './componenets/userRoute';


import Home from './componenets/Home/home.jsx';


function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<UserRoute />}>
        <Route index element={<Home />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
