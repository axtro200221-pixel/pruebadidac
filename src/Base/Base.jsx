import React from 'react'
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

function Base() {
  const [usuarios, setusuarios] = useState([]);

  useEffect(() => {
    getUser();
  }, []);


 async function getUser() { const { data, error } = await supabase.from('PRODUCTO')
  .select()
  .eq('categoria', 'tecnologia'); } 


  return (
    <ul>
      {usuarios.map((i) => (
        <li key={i.id}> {i.imagen}  {i.categoria}  </li>
      ))}
    </ul>
  );
}

export default Base;
