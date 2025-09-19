import Header from "./app/shared/components/Header";
import Home from "./app/modules/Home/Home";
import Nav, { List } from "./app/shared/components/nav";

import { GoHomeFill } from "react-icons/go";
import "./App.css";
import { BiReceipt } from "react-icons/bi";
import { TiPlus } from "react-icons/ti";
import { IoIosNotificationsOutline } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import Analize from "./app/modules/Analize/Analize";
import Productos from "./app/modules/Bank-Card/Productos";


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Vista from "./app/modules/Notificacion/Vista";
import Prueba from "./app/modules/Prueba/Prueba";
import Base from "./Base/Base";
import Formulario from "./app/modules/Formulario/Formulario";



function App() {
  const Conlist = [



    {
      icon: <GoHomeFill size={30} />,
      to: "/",
      class: "option-list",
    },
    {
      icon: <BiReceipt size={30} />,
      to: "/collect",
      class: "option-list",
    },
    {
      icon: <TiPlus size={30} />,
      to: "/plus",
      class: "option-list btn-plus",
    },
    {
      icon: <IoIosNotificationsOutline size={30} />,
      to: "/notificacion",
      class: "option-list",
    },
    {
      icon: <FaRegUser size={30} />,
      to: "/profile",
      class: "option-list",
    },
  ];

  return (
    <div className="container__app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collect" element={<Productos />} />
          <Route path="/analize" element={<Analize />} />
          <Route path="/calendar" element ={<Vista/>}/>
          <Route path="/prueba" element ={<Prueba/>}/>
          <Route path="/plus" element = {<Base/>}/>
          <Route path="/Formulario" element = {<Formulario/>}/>
            

        </Routes>
        <Nav>
          {Conlist.map((list) => (
            <List
              key={list.to}
              icon={list.icon}
              to={list.to}
              clase={list.class}
            />
          ))}
        </Nav>
      </BrowserRouter>
    </div>
  );
}

export default App;
