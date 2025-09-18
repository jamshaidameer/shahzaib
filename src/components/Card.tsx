type CardProps = {
  title: string;
  description: string;
};

export default function Card({ title, description }: CardProps) {
  return (
    <div className="p-6 border rounded-lg shadow-md hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-blue-600">{title}</h2>
      <p className="mt-2 text-gray-700">{description}</p>
    </div>
  );
}
