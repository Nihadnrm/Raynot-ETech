import React, { useState } from "react";
import { addContactApi } from "../services/AllApi";

const Contact = () => {
  const [add, setAdd] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleAddContact = async () => {
    // Basic Validation
    if (!add.name || !add.email || !add.phone || !add.message) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const response = await addContactApi(add);

      if (response.status === 201 || response.status === 200) {
        alert("Message Sent Successfully ✔");
        setAdd({ name: "", email: "", phone: "", message: "" });
      } else {
        alert("Something went wrong ❌");
      }
    } catch (err) {
      alert("Server error! Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white text-black">

      {/* HERO SECTION */}
      <section className="bg-black text-white py-16 md:py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
          Get in Touch
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
          We’re here to help with your tech needs, product inquiries, or support requests.
          Raynott E-Tech is always ready to assist you.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section className="pt-10 pb-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <img
              src="https://us.123rf.com/450wm/mariiasimakova/mariiasimakova2409/mariiasimakova240900008/234957741-businessman-managing-a-network-of-people-connecting-together-in-a-company.jpg?ver=6"
              alt="Contact"
              className="rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-300 
              w-full max-w-md md:max-w-lg object-cover"
            />
          </div>

          {/* RIGHT FORM */}
          <div className="bg-white border border-black p-10 rounded-3xl shadow-xl mt-4 md:mt-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Send Us a Message</h2>

            <form className="grid gap-6">

              {/* NAME */}
              <div>
                <label className="block font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  className="w-full border border-black px-4 py-3 rounded-lg focus:outline-none"
                  placeholder="Enter your name"
                  value={add.name}
                  onChange={(e) => setAdd({ ...add, name: e.target.value })}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block font-medium mb-1">Email Address</label>
                <input
                  type="email"
                  className="w-full border border-black px-4 py-3 rounded-lg focus:outline-none"
                  placeholder="your@email.com"
                  value={add.email}
                  onChange={(e) => setAdd({ ...add, email: e.target.value })}
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block font-medium mb-1">Phone Number</label>
                <input
                  type="text"
                  className="w-full border border-black px-4 py-3 rounded-lg focus:outline-none"
                  placeholder="+91 00000 00000"
                  value={add.phone}
                  onChange={(e) => setAdd({ ...add, phone: e.target.value })}
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block font-medium mb-1">Your Message</label>
                <textarea
                  rows="5"
                  className="w-full border border-black px-4 py-3 rounded-lg focus:outline-none"
                  placeholder="Write your message here..."
                  value={add.message}
                  onChange={(e) => setAdd({ ...add, message: e.target.value })}
                ></textarea>
              </div>

              {/* BUTTON */}
              <button
                type="button"
                className={`bg-black text-white w-full py-3 rounded-full mt-4 font-semibold 
                hover:bg-gray-900 active:scale-95 transition-all duration-200
                ${loading && "opacity-50 pointer-events-none"}`}
                onClick={handleAddContact}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* CONTACT INFO BAR */}
      <section className="bg-black text-white py-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">

          <div>
            <h3 className="text-xl font-bold">📍 Location</h3>
            <p className="text-gray-300 mt-2">Bengaluru, Karnataka</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">📞 Phone</h3>
            <p className="text-gray-300 mt-2">+91 98765 43210</p>
          </div>

          <div>
            <h3 className="text-xl font-bold">✉️ Email</h3>
            <p className="text-gray-300 mt-2">support@raynotte.tech</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
