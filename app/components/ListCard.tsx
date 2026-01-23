import Link from "next/link";
import Card from "./Card";

export default function ListCard({
  tickets,
  role,
}: {
  tickets: any[];
  role?: string;
}) {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="text-center p-8 border-2 border-black border-dashed bg-gray-50 text-gray-500 font-mono">
        NO_TICKETS_FOUND_IN_QUERY
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {tickets.map((t: any) => (
        <Card
          key={t._id.toString()}
          id={t._id.toString()}
          title={t.title}
          descripcion={t.description}
          prioridad={t.priority}
          status={t.status}
          fechaCreacion={new Date(t.createdAt).toLocaleDateString()}
          role={role}
        />
      ))}
    </section>
  );
}
