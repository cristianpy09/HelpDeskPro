import { ITicket } from "../models/tickets";
import Card from "./Card";

export default async function ListCard() {
  const response = await fetch("http://localhost:3000/api/tickets", {
    cache: "no-store",
  });

  const data: ITicket[] = await response.json();

  return (
    <section className="grid grid-cols-4 gap-5">
      {data.map((t) => (
        <Card
          key={t.title}
          title={t.title}
          descripcion={t.description}
          prioridad={t.priority}
          status={t.status}
        />
      ))}
    </section>
  );
}
