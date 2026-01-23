import { MockDB } from "../libs/mockData";
import Card from "./Card";

export default async function ListCard() {
  const data = await MockDB.getTickets();

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {data.map((t: any) => (
        <Card
          key={t._id.toString()}
          title={t.title}
          descripcion={t.description}
          prioridad={t.priority}
          status={t.status}
          fechaCreacion={t.createdAt.toLocaleDateString()}
        />
      ))}
    </section>
  );
}
