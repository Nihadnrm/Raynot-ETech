import React from "react";

const About = () => {
  return (
    <div className="w-full bg-white text-black">

      {/* HEADER */}
      <section className="bg-black text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          About Raynott E-Tech
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg">
          Bengaluru’s fast-growing premium electronics & tech solutions brand.
        </p>
      </section>

      {/* COMPANY INTRO */}
      <section className="py-20 px-8 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE */}
          <div>
            <img
              src="https://thumbs.dreamstime.com/b/modern-corporate-office-building-california-14649759.jpg"
              className="rounded-2xl shadow-xl grayscale hover:grayscale-0 transition"
              alt="company"
            />
          </div>

          {/* TEXT */}
          <div>
            <h2 className="text-3xl font-bold mb-4">Who We Are</h2>

            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              Raynott E-Tech is a Bengaluru-based technology company founded in **2021**
              with the vision of creating a trusted one-stop ecosystem for modern gadgets,
              device repairs, and tech-driven solutions.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4 text-lg">
              What started as a small repair and gadget retail unit has grown into a
              full-fledged electronics service brand known for **quality**, **transparency**
              and **customer-first service**. Today, Raynott E-Tech serves thousands of
              customers across India through products, repairs, accessories, and custom
              technology services.
            </p>

            <p className="text-gray-700 leading-relaxed text-lg">
              We are deeply rooted in Bengaluru—India’s Silicon Valley—which fuels our
              innovation mindset, our passion for electronics, and our mission to deliver
              reliable tech solutions with speed, precision, and trust.
            </p>
          </div>

        </div>
      </section>

      {/* HISTORY + TIMELINE */}
      <section className="py-20 px-8 md:px-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>

        <div className="max-w-4xl mx-auto space-y-10 border-l-2 border-black pl-10">

          <div>
            <h3 className="text-xl font-bold">2021 – The Beginning</h3>
            <p className="text-gray-700 mt-2">
              Raynott E-Tech started in a small workspace in Bengaluru with a team of two,
              offering device repair and gadget sales. Our goal was simple – deliver honest,
              reliable tech service.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold">2022 – Expansion</h3>
            <p className="text-gray-700 mt-2">
              We expanded into premium gadget sourcing, accessories, and chip-level repair,
              partnering with trusted suppliers and certified technicians.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold">2023 – Digital Footprint</h3>
            <p className="text-gray-700 mt-2">
              Launched our online presence and e-commerce module, enabling nationwide access
              to gadgets and support services.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold">2024 – Tech Solutions Division</h3>
            <p className="text-gray-700 mt-2">
              Introduced custom tech solutions for businesses including automation setups,
              networking, POS systems, and enterprise hardware support.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold">2025 & Beyond</h3>
            <p className="text-gray-700 mt-2">
              Raynott aims to become one of India’s leading consumer electronics brands,
              combining innovation, reliability, and next-gen customer experience.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 px-8 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

          <div className="p-8 border border-black rounded-2xl bg-white">
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To bridge technology with everyday life by offering premium gadgets, intelligent
              solutions, expert repairs, and seamless digital assistance. Our mission is to
              ensure every customer receives **trust, clarity, and value** with every service.
            </p>
          </div>

          <div className="p-8 border border-black rounded-2xl bg-white">
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be the most reliable, innovative, and customer-centric technology provider
              in India—empowering people through accessible, high-performance, and modern
              digital tools.
            </p>
          </div>

        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-20 px-8 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {[
            {
              title: "Integrity",
              desc: "Honest service, transparent pricing, and trusted repairs.",
            },
            {
              title: "Quality",
              desc: "Every product and service is checked with strict quality standards.",
            },
            {
              title: "Innovation",
              desc: "We embrace technology and constantly evolve with new trends.",
            },
            {
              title: "Customer Obsession",
              desc: "Your satisfaction and trust come before everything else.",
            },
            {
              title: "Reliability",
              desc: "We deliver consistent, dependable tech support every time.",
            },
            {
              title: "Growth Mindset",
              desc: "We learn, adapt, and improve continuously.",
            },
          ].map((v, i) => (
            <div
              key={i}
              className="p-8 border border-black rounded-2xl hover:bg-black hover:text-white transition"
            >
              <h3 className="text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-gray-700 hover:text-gray-300">{v.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-8 md:px-20 bg-black text-white">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Raynott E-Tech?</h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

          {[
            "Bengaluru-based tech brand with strong roots in innovation",
            "Premium & verified gadgets",
            "Professional chip-level repair experts",
            "Fast delivery & reliable tech support",
            "Transparent pricing and trustworthy service",
            "Quality assurance on every product",
            "Custom solutions for individuals & businesses",
            "Dedicated 24/7 customer support",
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3 text-lg">
              <span className="text-white text-2xl">✔</span>
              <p>{item}</p>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default About;
