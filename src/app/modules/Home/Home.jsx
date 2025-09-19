import React, { useState } from "react";
import Card, {
  CardBalance,
  CardFooter,
  CardNfc,
} from "../../shared/hooks/Card";
import Btn, { Icon, TitleBtn } from "../../shared/hooks/btn";
import Table, { Datos } from "../../shared/hooks/Table";

import { BiReceipt } from "react-icons/bi";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import { MdDataSaverOff } from "react-icons/md";
import "../../shared/style/modules/home.css";
import Header, { Photo, Title } from "../../shared/components/Header";
import { useNavigate } from "react-router-dom";

function Home() {
  const Nav = useNavigate();

  // 🔹 Estado para manejar el balance
  const [balance, setBalance] = useState(12567);

  const handleIncrease = () => setBalance(balance + 100); // aumenta 100
  const handleDecrease = () => setBalance(balance - 100); // disminuye 100

  const Botones = [
    {
      title: "Analyze",
      icon: <MdDataSaverOff size={60} />,
      color: "linear-gradient(126deg, #1da3e3, #00804b)",
      navlink: () => Nav("/analize"),
    },
    {
      title: "Calendar",
      icon: <FaRegCalendarAlt size={60} />,
      color: "linear-gradient(90deg, #00804b, #b9ff4a)",
    },
    {
      title: "Document",
      icon: <IoDocumentTextOutline size={60} />,
      color: "linear-gradient(90deg, #b9ff4a, #f7f241)",
    },
    {
      title: "Collect",
      icon: <BiReceipt size={60} />,
      color: "linear-gradient(90deg, #f7f241, #fbb128)",
      navlink: () => Nav("/collect"),
    },
  ];

  const Transaction = [
    {
      icon: "https://st3.depositphotos.com/1001860/16375/i/450/depositphotos_163757632-stock-photo-amazon-logo-on-a-white.jpg",
      titulo: "Amazon",
      ingreso: "$125,02",
      dia: "23 Oct 2015",
      hora: "17:36 Hrs",
    },
    {
      icon: "https://images.icon-icons.com/70/PNG/512/youtube_14198.png",
      titulo: "Youtube",
      ingreso: "-$25,99",
      dia: "26 Oct 2015",
      hora: "11:36 Hrs",
    },
    {
      icon: "https://img.utdstc.com/icon/42e/057/42e057b8ecadb03cca9ffd60c4bdd3487d9a951b1ceef385f28b3a5b3a7a9d76:200",
      titulo: "Mercado Libre",
      ingreso: "-$45,92",
      dia: "31 Nov 2015",
      hora: "17:36 Hrs",
    },
  ];

  return (
    <>
      <Header>
        <Title title={"Hello,"} subtitle={"Pepem Geronino"} />
        <Photo
          foto={
            "https://c.pxhere.com/photos/f7/4c/smile_profile_face_male_portrait_young_person_glasses-451655.jpg!s2"
          }
        />
      </Header>

      {/* 🔹 Card con balance dinámico */}
      <Card>
        <CardBalance amount={balance} />
        <CardNfc>
          <div className="balance__ingrement">
            <button onClick={handleDecrease} className="btn-balance">
              - 
            </button>
            <button onClick={handleIncrease} className="btn-balance">
              + 
            </button>
          </div>
        </CardNfc>
        <CardFooter date={"07/24"} number={"6542 4565 8875 2315"} />
      </Card>
      <div className="btn__option">
        {Botones.map((btn, index) => (
          <Btn key={index} onClick={btn.navlink}>
            <Icon
              style={{
                background: `${btn.color}`,
              }}
            >
              {btn.icon}
            </Icon>
            <TitleBtn title={btn.title} />
          </Btn>
        ))}
      </div>

      <Table title={"Transaction details"} parrafo={"Ingresos Gastos"}>
        {Transaction.map((tx, index) => (
          <Datos
            key={index}
            icon={tx.icon}
            title={tx.titulo}
            fecha={tx.dia}
            ingreso={tx.ingreso}
            hora={tx.hora}
          />
        ))}
      </Table>
    </>
  );
}

export default Home;
