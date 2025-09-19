import React from 'react'
import Header, { Title } from '../../shared/components/Header'
import { FaAngleLeft } from 'react-icons/fa'
import Table, { Datos } from '../../shared/hooks/Table'
import GraficoConFiltro from '../../shared/components/GraficoConFiltro';
import { CardBalance } from '../../shared/hooks/Card';

function Analize() {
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
        <FaAngleLeft size={40} />
        <Title title={"Analize"} />
        <div />
      </Header>
      <GraficoConFiltro/>
      <div className="analize__balance-data">
          <Title subtitle={"Balance"} />
          <CardBalance amount={12567} />
      </div>
      <Table title={"Transaction details"} parrafo={"Ingresos Gastos"}>
        {Transaction.map((tx) => (
          <Datos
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

export default Analize