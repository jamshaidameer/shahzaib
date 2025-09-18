export default function Contact() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Contact Me</h1>
      <p className="text-lg text-gray-700 mb-6">
        Get in touch for collaborations or questions!
      </p>
      <a
        href="mailto:jamshaid@example.com"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700"
      >
        Send Email
      </a>
    </section>
  );
}
