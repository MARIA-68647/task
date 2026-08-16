import { useState } from "react";

function Agent() {
  const [activeTab, setActiveTab] = useState("Minimal Fees");

  const tabs = [
    "Minimal Fees",
    "Competitive Pay",
    "Marketing & Tech",
    "Community",
    "Contract",
    "Exclusive Benefits",
  ];

  const tabContent = {
    "Minimal Fees": {
      title: "Minimal Fees",
      text: "Our fees are among the most competitive in the industry, covering your start-up costs, access to Travel Best Bets and supplier systems, a personal web page and more.",
      image:
        "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1000&q=80",
    },

    "Competitive Pay": {
      title: "Competitive Pay",
      text: "Enjoy competitive commission opportunities and the support you need to build a successful travel business.",
      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80",
    },

    "Marketing & Tech": {
      title: "Marketing & Tech",
      text: "Get access to powerful marketing tools, technology and resources designed to help you grow your travel business.",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80",
    },

    Community: {
      title: "Community",
      text: "Join a supportive community of travel professionals and connect with experienced agents.",
      image:
        "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80",
    },

    Contract: {
      title: "Contract",
      text: "Work with a flexible contract structure designed to give you the freedom to grow your travel career.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80",
    },

    "Exclusive Benefits": {
      title: "Exclusive Benefits",
      text: "Access exclusive benefits, travel resources and opportunities available to our connected agents.",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    },
  };

  const activeContent = tabContent[activeTab];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your application has been submitted.");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#17202b]">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-[#f5f7fa]">
        <div className="mx-auto flex h-[65px] max-w-[1500px] items-center justify-between px-8">

          {/* Logo */}
         <div className="leading-none">
            <div
              className="
                text-[23px]
                md:text-[25px]
                font-bold
                tracking-wide
                text-[#00866a]
              "
            >
              TRAVEL
            </div>

            <div
              className="
                mt-[3px]
                text-[16px]
                md:text-[18px]
                tracking-[2px]
                text-gray-600
              "
            >
              BEST BETS
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden items-center lg:flex">

            <a
              href="#"
              className="border-r border-gray-300 px-7 text-[16px] hover:text-[#08775f]"
            >
              Destinations
            </a>

            <a
              href="#"
              className="border-r border-gray-300 px-7 text-[16px] hover:text-[#08775f]"
            >
              Travel Style
            </a>

            <a
              href="#"
              className="border-r border-gray-300 px-7 text-[16px] hover:text-[#08775f]"
            >
              Search & Book
            </a>

            <a
              href="#"
              className="border-r border-gray-300 px-7 text-[16px] hover:text-[#08775f]"
            >
              Connected Agents
            </a>

            {/* Search */}
            <button className="border-r border-gray-300 px-7 text-2xl">
              ⌕
            </button>

            {/* Phone */}
            <button className="px-7 text-2xl">
              ☎
            </button>
          </nav>

          {/* Become Agent */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="
              hidden
              lg:block
              border
              border-[#08775f]
              px-5
              py-1.5
              text-[16px]
              text-[#08775f]
              transition
              duration-300
              hover:bg-[#08775f]
              hover:text-white
            "
          >
            Become an Agent
          </button>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="px-6 pb-12 pt-16">

        {/* Logo */}
        <div className="mb-5 text-center">
          <div className="text-[30px] font-bold leading-none text-[#08775f]">
            TRAVEL
          </div>

          <div className="text-[25px] font-light leading-none text-[#08775f]">
            BEST BETS
          </div>

          <div className="mt-1 text-[12px] font-semibold tracking-wide text-[#8b7647]">
            CONNECTED AGENTS
          </div>
        </div>

        <h1 className="mx-auto max-w-[1400px] text-center text-[30px] font-medium leading-tight">
          Ready to Turn Your Passion for Travel Into a Career? JOIN US!
        </h1>
      </section>

      {/* ================= FORM + TEXT ================= */}
      <section className="mx-auto grid max-w-[1650px] gap-14 px-8 pb-20 lg:grid-cols-2">

        {/* Form */}
        <div className="rounded-md bg-[#f5f2eb] p-12">

          <p className="mb-12 text-[16px] leading-relaxed text-[#927943]">
            Welcome! Please fill out the required (*) fields. After you submit
            this information, you will be able to watch the 10-min
            informational video.
          </p>

          <form onSubmit={handleSubmit}>

            {/* First + Last Name */}
            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-[16px]">
                  First Name *
                </label>

                <input
                  type="text"
                  required
                  className="
                    h-[40px]
                    w-full
                    border
                    border-gray-400
                    bg-white
                    px-2
                    text-lg
                    outline-none
                    focus:border-[#08775f]
                  "
                />
              </div>

              <div>
                <label className="mb-2 block text-[16px]">
                  Last Name *
                </label>

                <input
                  type="text"
                  required
                  className="
                    h-[40px]
                    w-full
                    border
                    border-gray-400
                    bg-white
                    px-2
                    text-lg
                    outline-none
                    focus:border-[#08775f]
                  "
                />
              </div>

            </div>

            {/* Phone */}
            <div className="mt-7">
              <label className="mb-2 block text-[16px]">
                Phone *
              </label>

              <input
                type="tel"
                required
                className="
                  h-[40px]
                  w-full
                  border
                  border-gray-400
                  bg-white
                  px-2
                  text-lg
                  outline-none
                  focus:border-[#08775f]
                "
              />
            </div>

            {/* Email */}
            <div className="mt-7">
              <label className="mb-2 block text-[16px]">
                Email Address *
              </label>

              <input
                type="email"
                required
                className="
                  h-[40px]
                  w-full
                  border
                  border-gray-400
                  bg-white
                  px-2
                  text-lg
                  outline-none
                  focus:border-[#08775f]
                "
              />
            </div>

            {/* Are you */}
            <div className="mt-7">
              <label className="mb-2 block text-[16px]">
                Are you *
              </label>

              <select
                required
                className="
                  h-[40px]
                  w-full
                  border
                  border-gray-400
                  bg-white
                  px-2
                  text-lg
                  outline-none
                  focus:border-[#08775f]
                "
              >
                <option value="">Select one</option>
                <option value="new-agent">New Travel Agent</option>
                <option value="experienced-agent">
                  Experienced Travel Agent
                </option>
                <option value="travel-professional">
                  Travel Professional
                </option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="
                mt-6
                h-[50px]
                w-full
                bg-[#947943]
                text-[18px]
                text-white
                transition
                duration-300
                hover:bg-[#08775f]
              "
            >
              Get Started
            </button>

          </form>
        </div>

        {/* Right Content */}
        <div className="pt-2">

          <p className="text-[20px] leading-relaxed">
            Love what you hear? Schedule a chat with one of our team members
            and take the next step:
          </p>

          <button
            onClick={() =>
              alert("Discovery Chat booking will open here.")
            }
            className="
              mt-8
              bg-[#08775f]
              px-5
              py-2.5
              text-[17px]
              text-white
              transition
              duration-300
              hover:bg-[#065b49]
            "
          >
            Book a Discovery Chat
          </button>

          <h2 className="mt-12 text-[20px] font-semibold leading-relaxed">
            This is your chance to build a career you’re excited about
            <br />
            —we can’t wait to meet you and help you get started!
          </h2>

        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="bg-[#f6f3ed] px-8 py-20">

        {/* Tabs */}
        <div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-8">

          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                relative
                pb-4
                text-[20px]
                transition
                duration-300
                ${
                  activeTab === tab
                    ? "text-[#202631]"
                    : "text-[#202631] hover:text-[#08775f]"
                }
              `}
            >
              {tab}

              {activeTab === tab && (
                <span className="absolute bottom-0 left-1/2 h-[3px] w-[56px] -translate-x-1/2 bg-[#303641]" />
              )}
            </button>
          ))}

        </div>

        {/* Tab Content */}
        <div className="mx-auto mt-20 grid max-w-[1650px] items-center gap-16 lg:grid-cols-2">

          {/* Text */}
          <div>
            <h2 className="text-[42px] font-semibold">
              {activeContent.title}
            </h2>

            <p className="mt-10 max-w-[800px] text-[28px] leading-relaxed">
              {activeContent.text}
            </p>
          </div>

          {/* Image */}
          <div className="overflow-hidden">
            <img
              src={activeContent.image}
              alt={activeContent.title}
              className="
                h-[430px]
                w-full
                object-cover
                transition
                duration-500
                hover:scale-105
              "
            />
          </div>

        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="px-8 py-24 text-center">

        <h2 className="text-[40px] font-semibold">
          Ready to Become a Connected Agent?
        </h2>

        <p className="mx-auto mt-6 max-w-[800px] text-[21px] leading-relaxed">
          Take the next step toward building a rewarding career in travel.
        </p>

        <button
          onClick={() =>
            window.scrollTo({
              top: 250,
              behavior: "smooth",
            })
          }
          className="
            mt-8
            bg-[#08775f]
            px-10
            py-4
            text-[20px]
            text-white
            transition
            hover:bg-[#065b49]
          "
        >
          Get Started
        </button>

      </section>

      {/* ================= BACK TO TOP ================= */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className="
          fixed
          bottom-4
          right-4
          z-40
          flex
          h-[50px]
          w-[50px]
          items-center
          justify-center
          rounded-full
          bg-[#08775f]
          text-[35px]
          text-white
          shadow-lg
          transition
          duration-300
          hover:bg-[#065b49]
        "
      >
        ↑
      </button>

    </div>
  );
}

export default Agent;