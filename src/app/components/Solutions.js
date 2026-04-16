"use client";

export default function Solutions() {
  return (
    <section className="bg-[#000000] text-white py-28 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
            Turning Data into Decisions for Extreme Risk
          </h2>

          <p
            className="mt-6 text-lg leading-relaxed"
            style={{ color: "#009DDC" }}
          >
            From predictive modeling to real-time intelligence, our solutions enable
            faster, smarter responses to the world's most complex challenges.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12">

          {[
            {
              title: "Advanced Models to Quantify Extreme Risks",
              desc: "Anticipate, assess, and plan for both historical and unprecedented climate and geopolitical risks with state-of-the-art modeling technologies.",
              img: "/solutions/modeling.jpg",
            },
            {
              title: "Tailored Consulting for Complex Extreme Events",
              desc: "Peril- and region-specific studies supporting insurers and financial institutions in strategic planning, regulatory reporting, and stakeholder communication.",
              img: "/solutions/consulting.jpg",
            },
            {
              title: "Intelligent Platforms for Extreme Event Planning",
              desc: "Integrated software platforms combining advanced models with scalable workflows for real-time decision-making.",
              img: "/solutions/platform.jpg",
            },
            {
              title: "Comprehensive Solutions for Natural Hazard Risks",
              desc: "Actionable insights and analytics to support hazard assessment, emergency response, and long-term risk mitigation.",
              img: "/solutions/hazard.jpg",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group rounded-2xl p-5 transition-colors duration-300 hover:bg-[#8AB0AB]/40"
              style={{ backgroundColor: "#26413C" }}
            >
              {/* IMAGE */}
              <div className="overflow-hidden rounded-xl mb-5">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* TEXT */}
              <h3 className="text-xl font-semibold mb-3 transition" style={{ color: "#94C5CC" }}>
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed" style={{ color: "#ffffff" }}>
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
