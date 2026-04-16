export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 text-sm py-10 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {/* BRAND */}
        <div>
          <p className="text-white font-medium mb-2">
            Pengbo Intelligence Lab
          </p>
          <p>AI-driven geospatial intelligence for extreme risk.</p>
        </div>

        {/* CONTACT */}
        <div>
          <p className="text-white mb-2">Contact</p>
          <p>info@pbintelligences.com</p>
          <p>+852 5348 2116</p>
        </div>

        {/* ADDRESS */}
        <div>
          <p className="text-white mb-2">Address</p>
          <p>
            Units 603–608, Level 6, Core C Cyberport 3,
            <br />
            100 Cyberport Road, Hong Kong
          </p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="mt-10 text-center text-gray-500">
        © {new Date().getFullYear()} Pengbo Intelligence Lab
      </div>
    </footer>
  );
}