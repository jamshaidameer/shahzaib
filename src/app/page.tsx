export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <img
        src="/me.jpg"
        alt="My Image"
        className="w-40 h-40 rounded-full shadow-lg mb-6"
      />
      <h1 className="text-5xl font-extrabold text-blue-600 mb-4">
        Jamshaid Ameer
      </h1>
      <p className="text-lg text-gray-700">
        Welcome to my professional product website.
      </p>
    </section>
  );
}
