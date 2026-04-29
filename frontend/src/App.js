
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Create from './Compo/Create';
import GetData from './Compo/GetData';
import "bootstrap-icons/font/bootstrap-icons.css"
import Login from './Compo/Login';
import Forget_password from './Compo/Forget_password';
import Reset_password from './Compo/Reset_password';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route element={<Create/>} path="/cr"/>
        <Route element={<GetData/>} path="/ge"/>
        <Route element={<Login/>} path=""/>
        <Route element={<Forget_password/>} path="/fp"/>
        <Route element={<Reset_password/>} path="reset/:token"/>
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
