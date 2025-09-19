import React, { useState } from "react";
import Header, { Photo, Title } from "../../shared/components/Header";
import Card, {
  CardBalance,
  CardFooter,
  CardNfc,
} from "../../shared/hooks/Card";
import "../../shared/style/modules/productos.css";
import Table, { Datos } from "../../shared/hooks/Table";
import { IoIosRadioButtonOff } from "react-icons/io";

function Productos() {
  const tarjeta = [
    {
      date: "07/24",
      cuenta: "6542 4565 8875 2315",
    },
    {
      date: "01/25",
      cuenta: "6542 4565 8875 1115",
    },
    {
      date: "12/24",
      cuenta: "6542 4565 8875 1515",
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <>
      <Header>
        <Title title={"Bank Card"} />
        <Photo
          foto={
            "https://c.pxhere.com/photos/f7/4c/smile_profile_face_male_portrait_young_person_glasses-451655.jpg!s2"
          }
        />
      </Header>

      <div className="product__balance-data">
        <Title subtitle={"Balance"} />
        <CardBalance amount={"12.567,78"} />
      </div>
      <div className="slider__card">
        <div className="contenedor__slider-card">
          <Card
          style={{
            transform: "rotate(270deg)",
            width: "370px",
            margin: "0px",
            maxHeight: "280px",
            height: "95%",
          }}>
            <CardNfc>
              <div/>
            </CardNfc>
            <CardFooter
              date={tarjeta[currentIndex].date}
              number={tarjeta[currentIndex].cuenta}
            />
          </Card>
        </div>
      </div>
      <div className="slider__buttons">
        {tarjeta.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={currentIndex === index ? "active-btn" : ""}
          >
          <IoIosRadioButtonOff size={20}  />
          </button>
        ))}
      </div>
    </>
  );
}

export default Productos;
