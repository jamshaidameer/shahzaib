import { services } from "../../data/services";

export default function Services() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">My Services</h1>
      <ul className="space-y-4 text-lg text-gray-700">
        {services.map((service, index) => (
          <li key={index} className="p-4 border rounded-lg shadow-sm">
            {service}
          </li>
        ))}
      </ul>
    </section>
  );
}
