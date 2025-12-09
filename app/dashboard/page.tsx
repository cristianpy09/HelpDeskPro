import React from "react";
import ListCard from "../components/ListCard";

export default async function Home() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="mb-50">Gestion de tickets</h1>

      <ListCard />
    </div>
  );
}
