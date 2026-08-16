import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Phone,
  Palmtree,
  Ship,
  Map,
  Tv,
  Sparkles,
  Mountain,
  Castle,
  Globe,
  Utensils,
  Camera,
  CircleAlert,
  Plane,
  Hotel,
  Bus,
  UserRound,
  FileCheck,
  Flower2,
  HandHeart,
  Quote,
  Star,
  Users,
  ArrowRight,
} from "lucide-react";

// =================================================
// HERO IMAGES
// =================================================
import a from "./assets/a.png";
import b from "./assets/B.png";
import d from "./assets/d.png";

// =================================================
// CARD IMAGES
// =================================================
import first from "./assets/fist.webp";
import second from "./assets/sec.jpg";
import third from "./assets/third.jpg";
import fourth from "./assets/four.jpg";
import fifth from "./assets/five.jpg";
import sixth from "./assets/six.jpg";

// =================================================
// HOME COMPONENT
// =================================================

function Home() {
const navigate = useNavigate();
  // =================================================
  // IMAGE SLIDER
  // =================================================

  const images = [a, b, d];

  const [current, setCurrent] = useState(0);

  // =================================================
  // BUTTON / FORM STATE
  // =================================================

  const [selectedTrip, setSelectedTrip] = useState(null);
  const [showQuote, setShowQuote] = useState(false);
  const [showAgent, setShowAgent] = useState(false);
  const [showNewsletter, setShowNewsletter] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchMessage, setSearchMessage] = useState("");

  const [subscribe, setSubscribe] = useState({
    destination: "Top deals from Vancouver",
    name: "",
    email: "",
  });

  const [quoteForm, setQuoteForm] = useState({
    name: "",
    email: "",
    destination: "",
    message: "",
  });

  const [agentForm, setAgentForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleSearch = () => {
    const value = searchText.trim();

    if (!value) {
      setSearchMessage("Please enter a destination.");
      return;
    }

    setSearchMessage(`Searching for trips to "${value}"...`);

    setTimeout(() => {
      const match = bestBets.find((trip) =>
        String(trip.title).toLowerCase().includes(value.toLowerCase())
      );

      if (match) {
        setSelectedTrip(match);
        setSearchMessage("");
      } else {
        setSearchMessage(
          `No exact match found for "${value}". Please explore our Best Bets below.`
        );
      }
    }, 300);
  };

  const handleSubscribe = () => {
    if (!subscribe.name.trim() || !subscribe.email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscribe.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    alert(
      `Thank you, ${subscribe.name}! You are subscribed to ${subscribe.destination}.`
    );

    setSubscribe({
      destination: "Top deals from Vancouver",
      name: "",
      email: "",
    });
  };

  const handleQuoteSubmit = (event) => {
    event.preventDefault();

    if (!quoteForm.name.trim() || !quoteForm.email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    alert(`Thank you ${quoteForm.name}! Your quote request has been submitted.`);

    setQuoteForm({
      name: "",
      email: "",
      destination: "",
      message: "",
    });

    setShowQuote(false);
  };

  const handleAgentSubmit = (event) => {
    event.preventDefault();

    if (!agentForm.name.trim() || !agentForm.email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    alert(`Thank you ${agentForm.name}! Your agent application has been submitted.`);

    setAgentForm({
      name: "",
      email: "",
      phone: "",
    });

    setShowAgent(false);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // =================================================
  // TOP BEST BETS DATA
  // =================================================

  const bestBets = [
    {
      image: first,
      alt: "Luxury Cruise",
      price: "$9029",
      title: (
        <>
          Luxury Cruise: Komodo
          <br />
          and the Australian Coast
        </>
      ),
      description:
        "16 nights cruise Bali to Sydney aboard Viking Orion, meals & beverage, Wi-Fi & shore...",
      date: "Nov 25, 2026",
      icons: [Ship, Utensils, Camera, CircleAlert, Sparkles],
      badge: "Reduced Deposit",
      button2: null,
    },

    {
      image: second,
      alt: "Riviera Maya Mexico",
      price: "$799",
      tax: "+$674 tax",
      title: "Riviera Maya, Mexico",
      description:
        "Air, 7 or 14 nights all-inclusive hotel and transfers",
      date: "May 28 - Dec 16, 2026",
      icons: [Plane, Hotel, CircleAlert, Bus],
      button2: "Book Now",
    },

    {
      image: third,
      alt: "Sicily Beach Charm Italy",
      price: "$1999",
      tax: "+$875 tax",
      title: "Sicily Beach Charm, Italy",
      description:
        "Air, 7 nights hotel, breakfast daily & transfers",
      date: "Jun 11 - Oct 15, 2026",
      icons: [Plane, Hotel, Utensils, Bus],
    },

    {
      image: fourth,
      alt: "Tropical Beach Escape",
      price: "$1299",
      title: "Tropical Beach Escape",
      description:
        "7 nights luxury hotel with flights and transfers",
      date: "Jul 10 - Sep 30, 2026",
      icons: [Plane, Hotel, Bus, Palmtree],
    },

    {
      image: fifth,
      alt: "Italian Coastal Adventure",
      price: "$1599",
      tax: "+$600 tax",
      title: "Italian Coastal Adventure",
      description:
        "8 nights hotel, breakfast, guided tours & transfers",
      date: "Aug 05 - Oct 20, 2026",
      icons: [Plane, Hotel, Map, Camera],
    },

    {
      image: sixth,
      alt: "Luxury Asia Journey",
      price: "$2299",
      tax: "+$780 tax",
      title: "Luxury Asia Journey",
      description:
        "10 nights luxury hotels, meals, tours & transfers",
      date: "Sep 12 - Nov 30, 2026",
      icons: [Plane, Hotel, Utensils, Globe],
    },
  ];

  // =================================================
  // CATEGORIES
  // =================================================

  const categories = [
    { icon: Palmtree, title: "Packages" },
    { icon: Ship, title: "Cruises" },
    { icon: Map, title: "Guided Trip" },
    { icon: Tv, title: "Best Bets" },
    { icon: Sparkles, title: "Luxury" },
    { icon: Mountain, title: "Adventure" },
    { icon: Castle, title: "Disney" },
    { icon: Globe, title: "Group Travel" },
    { icon: Search, title: "Search & Book" },
  ];

  return (
    <>
      {/* ================================================= */}
      {/* TOP NAVIGATION */}
      {/* ================================================= */}

      <nav
        className="
          relative
          z-50
          w-full
          min-h-[70px]
          bg-white
          flex
          items-center
          px-5
          md:px-[30px]
          shadow-sm
          flex-wrap
        "
      >
        {/* LOGO */}

        <div
          className="
            flex
            items-center
            w-[220px]
            md:w-[260px]
            h-[70px]
            flex-shrink-0
            cursor-pointer
          "
        >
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
        </div>

        {/* NAVIGATION */}

        <div
          className="
            flex
            items-center
            justify-center
            h-[70px]
            flex-1
            overflow-x-auto
          "
        >
          {[
            "Destinations",
            "Travel Style",
            "Search & Book",
            "Connected Agents",
          ].map((item) => (
            <button
              key={item}
              onClick={() => {
                if (item === "Search & Book") {
                  document
                    .getElementById("search-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                } else if (item === "Connected Agents") {
                  document
                    .getElementById("agents-section")
                    ?.scrollIntoView({ behavior: "smooth" });
                } else {
                  document
                    .getElementById("best-bets")
                    ?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="
                h-full
                whitespace-nowrap
                border-none
                bg-transparent
                px-3
                md:px-5
                text-[15px]
                md:text-[17px]
                text-[#444]
                cursor-pointer
                hover:text-[#00866a]
                transition
              "
            >
              {item}
            </button>
          ))}
        </div>

        {/* RIGHT SIDE */}

        <div
          className="
            flex
            items-center
            gap-1
            md:gap-2
            flex-shrink-0
          "
        >
          <button
            onClick={() =>
              document
                .getElementById("search-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            aria-label="Search"
            className="
              flex
              items-center
              justify-center
              w-[40px]
              md:w-[55px]
              h-[39px]
              bg-transparent
              border-none
              cursor-pointer
              text-black
              hover:text-[#00866a]
            "
          >
            <Search size={18} />
          </button>

          <a
            href="tel:+1234567890"
            aria-label="Call us"
            className="
              flex
              items-center
              justify-center
              w-[40px]
              md:w-[55px]
              h-[39px]
              bg-transparent
              border-none
              cursor-pointer
              text-black
              hover:text-[#00866a]
            "
          >
            <Phone size={18} />
          </a>

   <button
        onClick={() => navigate("/Agent")}
        className="
          hidden
          lg:block
          h-[35px]
          px-5
          bg-white
          border
          border-[#00866a]
          text-[#00866a]
          text-[15px]
          cursor-pointer
          whitespace-nowrap
          hover:bg-[#00866a]
          hover:text-white
          transition
        "
      >
        Become an Agent
      </button>
        </div>
      </nav>

      {/* ================================================= */}
      {/* HERO SECTION */}
      {/* ================================================= */}

      <section
        className="
          relative
          w-full
          h-[480px]
          md:h-[580px]
          overflow-hidden
        "
      >
        {/* SLIDER */}

        <div className="absolute inset-0 w-full h-full">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Travel ${index + 1}`}
              className={`
                absolute
                inset-0
                w-full
                h-full
                object-cover
                transition-opacity
                duration-[1500ms]
                ease-in-out
                ${
                  index === current
                    ? "opacity-100"
                    : "opacity-0"
                }
              `}
            />
          ))}
        </div>

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/20 z-[1]" />

        {/* HERO CONTENT */}

        <div
          className="
            absolute
            z-[5]
            left-[6%]
            top-[38%]
            -translate-y-1/2
            text-white
            max-w-[900px]
          "
        >
          <h1
            className="
              m-0
              text-[30px]
              md:text-[42px]
              leading-tight
              font-semibold
              tracking-[-1px]
              drop-shadow-[0_2px_5px_rgba(0,0,0,0.4)]
            "
          >
            Book Your Next Dream Vacation
          </h1>

          <p
            className="
              mt-2
              mb-0
              text-[17px]
              md:text-[23px]
              leading-[1.3]
              drop-shadow
            "
          >
            Vacation packages, airfare, luxury cruise &
            custom vacations
          </p>

          {/* SEARCH AREA */}

          <div
            className="
              flex
              flex-col
              md:flex-row
              items-stretch
              mt-6
              gap-3
            "
          >
            <div
              className="
                flex
                w-full
                md:w-[450px]
                h-[55px]
                bg-white
              "
            >
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setSearchMessage("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder="Where do you want to go ?"
                className="
                  flex-1
                  min-w-0
                  px-5
                  text-[14px]
                  text-gray-700
                  placeholder:text-gray-400
                  outline-none
                  border-none
                  bg-white
                "
              />

              <button
                onClick={handleSearch}
                aria-label="Search destinations"
                className="
                  flex
                  items-center
                  justify-center
                  w-[65px]
                  h-[55px]
                  bg-[#e6f0ee]
                  border-none
                  cursor-pointer
                  hover:bg-[#d5e7e3]
                "
              >
                <Search size={23} color="#000" />
              </button>
            </div>

            <button
              onClick={() => setShowNewsletter(true)}
              className="
                w-full
                md:w-[250px]
                h-[55px]
                bg-[#007a61]
                border-none
                text-white
                text-[16px]
                cursor-pointer
                hover:bg-[#006650]
              "
            >
              Join our e-newsletter
            </button>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* CATEGORIES */}
      {/* ================================================= */}

      <section className="bg-white py-10 px-5">
        <h2
          className="
            text-center
            text-[28px]
            md:text-[40px]
            font-semibold
            text-gray-900
            mb-8
          "
        >
          Categories
        </h2>

        <div
          className="
            max-w-[1250px]
            mx-auto
            flex
            justify-center
            items-center
            gap-10
            md:gap-16
            text-center
            flex-wrap
          "
        >
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="cursor-pointer group min-w-[80px]"
              >
                <Icon
                  size={38}
                  strokeWidth={1.5}
                  className="
                    mx-auto
                    text-gray-900
                    group-hover:text-[#00866a]
                    transition
                  "
                />

                <p
                  className="
                    text-xs
                    mt-3
                    text-gray-900
                    group-hover:text-[#00866a]
                  "
                >
                  {category.title}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================= */}
      {/* OUR TOP BEST BETS */}
      {/* ================================================= */}

      <section id="best-bets" className="bg-white px-5 md:px-10 py-12">
        <h2
          className="
            text-center
            text-[28px]
            md:text-[40px]
            font-medium
            text-black
            mb-10
          "
        >
          Our Top Best Bets
        </h2>

        <div
          className="
            max-w-[1450px]
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-7
          "
        >
          {bestBets.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#f4f7f5]
                p-4
                group
                flex
                flex-col
                min-h-[560px]
              "
            >
              {/* IMAGE */}

              <div
                className="
                  relative
                  w-full
                  h-[220px]
                  overflow-hidden
                "
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                {/* PRICE */}

                <div
                  className="
                    absolute
                    top-0
                    right-0
                    bg-[#967b45]
                    text-white
                    min-w-[110px]
                    px-4
                    py-3
                  "
                >
                  <p className="text-[13px]">From</p>

                  <p className="text-[27px] leading-none">
                    {item.price}
                  </p>

                  {item.tax && (
                    <p className="text-[12px] mt-2">
                      {item.tax}
                    </p>
                  )}
                </div>
              </div>

              {/* CONTENT */}

              <div className="pt-5 flex flex-col flex-1">
                <h3
                  className="
                    text-[24px]
                    leading-[1.15]
                    font-medium
                    text-[#007d68]
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-4
                    text-[14px]
                    text-gray-800
                    leading-relaxed
                  "
                >
                  {item.description}
                </p>

                {item.badge && (
                  <button
                    onClick={() => setSelectedTrip(item)}
                    className="
                      mt-4
                      w-fit
                      border
                      border-[#967b45]
                      text-[#967b45]
                      px-4
                      py-2
                      text-[14px]
                      hover:bg-[#967b45]
                      hover:text-white
                      transition
                    "
                  >
                    {item.badge}
                  </button>
                )}

                {/* ICONS */}

                <div className="flex items-center gap-3 mt-7 text-gray-500">
                  {item.icons.map((Icon, iconIndex) => (
                    <Icon
                      key={iconIndex}
                      size={23}
                      strokeWidth={1}
                    />
                  ))}
                </div>

                <div className="mt-auto">
                  <p className="mt-5 text-[16px] text-[#967b45]">
                    {item.date}
                  </p>

                  <div
                    className={
                      item.button2
                        ? "flex gap-3 mt-4"
                        : "mt-4"
                    }
                  >
                    <button
                      onClick={() => setSelectedTrip(item)}
                      className="
                        flex-1
                        w-full
                        h-[40px]
                        bg-[#00745f]
                        text-white
                        text-[16px]
                        hover:bg-[#005f4e]
                        transition
                      "
                    >
                      Explore
                    </button>

                    {item.button2 && (
                      <button
                        onClick={() => setSelectedTrip(item)}
                        className="
                          flex-1
                          h-[40px]
                          bg-[#00745f]
                          text-white
                          text-[16px]
                          hover:bg-[#005f4e]
                          transition
                        "
                      >
                        {item.button2}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================================================= */}
        {/* CUSTOMIZED PLAN */}
        {/* ================================================= */}

        <div
          className="
            mt-10
            w-full
            bg-[#967b45]
            min-h-[180px]
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-6
          "
        >
          <h2
            className="
              text-white
              text-[24px]
              md:text-[30px]
              font-semibold
              mb-6
            "
          >
            Need a Customized Plan?
          </h2>

          <button
            onClick={() => setShowQuote(true)}
            className="
              border
              border-white
              text-white
              px-10
              py-3
              text-[16px]
              hover:bg-white
              hover:text-[#967b45]
              transition
            "
          >
            REQUEST A QUOTE
            <span className="ml-4 text-[20px]">
              →
            </span>
          </button>
        </div>
      </section>

      {/* ================================================= */}
      {/* TRAVEL WITH CONFIDENCE */}
      {/* ================================================= */}

      <section
        className="
          w-full
          bg-[#00674F]
          text-white
          py-14
          px-6
        "
      >
        <div className="text-center">
          <h2
            className="
              text-[25px]
              md:text-[35px]
              font-semibold
            "
          >
            Travel with Confidence
          </h2>

          <p
            className="
              mt-2
              text-[13px]
              md:text-[17px]
            "
          >
            Your Journey, Our Commitment to Peace of Mind
          </p>
        </div>

        {/* FEATURES */}

        <div
          className="
            max-w-[1100px]
            mx-auto
            mt-10
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-10
            text-center
          "
        >
          <div className="flex flex-col items-center">
            <UserRound size={38} strokeWidth={1.5} />

            <h3 className="text-[18px] font-medium mt-2">
              Guidance
            </h3>

            <p className="mt-2 text-[14px] leading-relaxed">
              Expert insight & travel
              <br />
              knowledge
            </p>
          </div>

          <div className="flex flex-col items-center">
            <FileCheck size={38} strokeWidth={1.5} />

            <h3 className="text-[18px] font-medium mt-2">
              Value
            </h3>

            <p className="mt-2 text-[14px] leading-relaxed">
              Irresistible rates, offers
              <br />
              & benefits
            </p>
          </div>

          <div className="flex flex-col items-center">
            <Flower2 size={38} strokeWidth={1.5} />

            <h3 className="text-[18px] font-medium mt-2">
              Peace of Mind
            </h3>

            <p className="mt-2 text-[14px] leading-relaxed">
              Reassurance to book
              <br />
              with confidence
            </p>
          </div>

          <div className="flex flex-col items-center">
            <HandHeart size={38} strokeWidth={1.5} />

            <h3 className="text-[18px] font-medium mt-2">
              Service
            </h3>

            <p className="mt-2 text-[14px] leading-relaxed">
              Beside you every step
              <br />
              of the way
            </p>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* NEW SECTION - WHAT OUR CLIENTS SAY */}
      {/* ================================================= */}

      <section className="bg-[#f5f3ee] py-12 px-6">
        <div className="max-w-[1100px] mx-auto">
          <h2
            className="
              text-center
              text-[24px]
              md:text-[30px]
              font-semibold
              text-gray-900
              mb-8
            "
          >
            What Our Clients Say
          </h2>

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              gap-5
            "
          >
            {/* REVIEW 1 */}

            <div
              className="
                bg-white
                p-6
                border
                border-gray-200
              "
            >
              <div className="flex items-center gap-3">
                <Quote
                  size={25}
                  className="text-[#967b45]"
                />

                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill="currentColor"
                      className="text-[#967b45]"
                    />
                  ))}
                </div>
              </div>

              <p
                className="
                  mt-4
                  text-[14px]
                  leading-relaxed
                  text-gray-700
                "
              >
                We had an amazing experience from start
                to finish. Everything was organized
                perfectly and our travel advisor was
                extremely helpful.
              </p>

              <p
                className="
                  mt-4
                  text-[13px]
                  font-semibold
                  text-[#007d68]
                "
              >
                Happy Traveler
              </p>
            </div>

            {/* REVIEW 2 */}

            <div
              className="
                bg-white
                p-6
                border
                border-gray-200
              "
            >
              <div className="flex items-center gap-3">
                <Quote
                  size={25}
                  className="text-[#967b45]"
                />

                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill="currentColor"
                      className="text-[#967b45]"
                    />
                  ))}
                </div>
              </div>

              <p
                className="
                  mt-4
                  text-[14px]
                  leading-relaxed
                  text-gray-700
                "
              >
                Our agent found us an incredible vacation
                at a great price. The service was personal,
                professional and stress-free.
              </p>

              <p
                className="
                  mt-4
                  text-[13px]
                  font-semibold
                  text-[#007d68]
                "
              >
                Satisfied Client
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FEATURED IN */}
      {/* ================================================= */}

      <section className="bg-white py-8 px-6">
        <h2
          className="
            text-center
            text-[20px]
            font-semibold
            text-gray-900
            mb-7
          "
        >
          Featured In
        </h2>

        <div
          className="
            max-w-[1000px]
            mx-auto
            flex
            flex-wrap
            justify-center
            items-center
            gap-8
            md:gap-14
          "
        >
          <div className="font-bold text-[18px]">
            Global
            <br />
            <span className="text-[12px]">
              NEWS
            </span>
          </div>

          <div className="font-serif text-[17px]">
            Travel
            <br />
            <span className="text-[11px]">
              TODAY
            </span>
          </div>

          <div className="font-bold text-[20px]">
            NEWS
          </div>

          <div className="font-bold text-[18px]">
            CNN
          </div>

          <div className="font-serif text-[17px]">
            TRAVEL
          </div>

          <div className="font-bold text-[19px]">
            NBC
          </div>

          <div className="font-bold text-[15px]">
            TODAY
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* CLIENT FEATURE / TESTIMONIAL */}
      {/* ================================================= */}

      <section className="bg-[#f5f3ee] py-12 px-6">
        <div
          className="
            max-w-[1100px]
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            items-center
          "
        >
          {/* TEXT */}

          <div>
            <p
              className="
                text-[13px]
                uppercase
                tracking-[2px]
                text-[#967b45]
                font-semibold
              "
            >
              Client Review
            </p>

            <h2
              className="
                mt-2
                text-[25px]
                md:text-[32px]
                font-semibold
                text-gray-900
              "
            >
              President, Travel Best Bets
            </h2>

            <p
              className="
                mt-5
                text-[14px]
                leading-[1.8]
                text-gray-700
              "
            >
              Our goal is to make every journey memorable.
              We believe great travel starts with great
              advice, personal service and attention to
              every detail.
            </p>

            <p
              className="
                mt-4
                text-[14px]
                leading-[1.8]
                text-gray-700
              "
            >
              Whether you're planning a relaxing beach
              vacation, a luxury cruise or an adventure
              around the world, our team is here to help
              you travel with confidence.
            </p>

            <button
              onClick={() =>
                alert(
                  "Travel Best Bets helps travelers plan vacations with expert advice, personal service and great travel opportunities."
                )
              }
              className="
                mt-5
                border
                border-[#967b45]
                text-[#967b45]
                px-5
                py-2
                text-[14px]
                hover:bg-[#967b45]
                hover:text-white
                transition
              "
            >
              READ MORE
            </button>
          </div>

          {/* IMAGE */}

          <div className="h-[300px] overflow-hidden">
            <img
              src={fifth}
              alt="Travel Best Bets client"
              className="
                w-full
                h-full
                object-cover
              "
            />
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* JOIN CONNECTED AGENT TEAM */}
      {/* ================================================= */}

      <section id="agents-section" className="bg-white py-12 px-6">
        <div
          className="
            max-w-[1100px]
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            items-center
          "
        >
          {/* IMAGE */}

          <div className="h-[300px] overflow-hidden order-2 md:order-1">
            <img
              src={sixth}
              alt="Connected Travel Agent Team"
              className="
                w-full
                h-full
                object-cover
              "
            />
          </div>

          {/* TEXT */}

          <div className="order-1 md:order-2">
            <div className="flex items-center gap-3">
              <Users
                size={30}
                className="text-[#007d68]"
              />

              <h2
                className="
                  text-[25px]
                  md:text-[30px]
                  font-semibold
                  text-gray-900
                "
              >
                Join Our Connected Agent Team
              </h2>
            </div>

            <p
              className="
                mt-5
                text-[14px]
                leading-[1.8]
                text-gray-700
              "
            >
              Are you passionate about travel? Join our
              connected agent community and become part of
              a team that helps travelers create incredible
              memories around the world.
            </p>

            <p
              className="
                mt-4
                text-[14px]
                leading-[1.8]
                text-gray-700
              "
            >
              Get access to travel opportunities, support,
              resources and a community of professionals
              who love helping people travel.
            </p>

            <button
              onClick={() => setShowAgent(true)}
              className="
                mt-5
                border
                border-[#967b45]
                text-[#967b45]
                px-5
                py-2
                text-[14px]
                hover:bg-[#967b45]
                hover:text-white
                transition
                flex
                items-center
                gap-2
              "
            >
              JOIN OUR TEAM
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* WHAT OUR AGENTS HAVE TO SAY */}
      {/* ================================================= */}

      <section className="bg-[#f5f3ee] py-12 px-6">
        <div
          className="
            max-w-[1100px]
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            items-center
          "
        >
          {/* TEXT */}

          <div>
            <p
              className="
                text-[13px]
                uppercase
                tracking-[2px]
                text-[#967b45]
                font-semibold
              "
            >
              Agent Stories
            </p>

            <h2
              className="
                mt-2
                text-[25px]
                md:text-[30px]
                font-semibold
                text-gray-900
              "
            >
              What Our Agents Have to Say
            </h2>

            <p
              className="
                mt-5
                text-[14px]
                leading-[1.8]
                text-gray-700
              "
            >
              “Being part of the Travel Best Bets team
              gives me the freedom to help my clients
              discover amazing destinations while having
              the support I need behind me.”
            </p>

            <p
              className="
                mt-4
                text-[14px]
                font-semibold
                text-[#007d68]
              "
            >
              — Connected Travel Agent
            </p>

            <button
              onClick={() => setShowAgent(true)}
              className="
                mt-5
                border
                border-[#967b45]
                text-[#967b45]
                px-5
                py-2
                text-[14px]
                hover:bg-[#967b45]
                hover:text-white
                transition
              "
            >
              BECOME AN AGENT
            </button>
          </div>

          {/* IMAGE */}

          <div className="h-[300px] overflow-hidden">
            <img
              src={fourth}
              alt="Travel Agent"
              className="
                w-full
                h-full
                object-cover
              "
            />
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* WEEKLY BEST BETS */}
      {/* ================================================= */}

      <section
        id="search-section"
        className="
          w-full
          bg-[#967B45]
          text-white
          py-12
          md:py-16
          px-6
        "
      >
        <h2
          className="
            text-center
            text-[26px]
            md:text-[40px]
            font-semibold
            mb-8
          "
        >
          Sign Up for Weekly Best Bets
        </h2>

        {/* FORM */}

        <div
          className="
            max-w-[1100px]
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-3
            gap-4
          "
        >
          {/* DESTINATION */}

          <div className="relative">
            <select
              value={subscribe.destination}
              onChange={(e) =>
                setSubscribe({
                  ...subscribe,
                  destination: e.target.value,
                })
              }
              className="
                w-full
                h-[60px]
                bg-white
                text-gray-500
                px-5
                text-[15px]
                outline-none
                appearance-none
              "
            >
              <option>
                Top deals from Vancouver
              </option>

              <option>
                Top deals from Toronto
              </option>

              <option>
                Top deals from Calgary
              </option>

              <option>
                Top deals from Montreal
              </option>
            </select>

            <span
              className="
                absolute
                right-5
                top-1/2
                -translate-y-1/2
                text-gray-400
                text-xl
                pointer-events-none
              "
            >
              ⌄
            </span>
          </div>

          {/* NAME */}

          <input
            type="text"
            placeholder="Name"
            value={subscribe.name}
            onChange={(e) =>
              setSubscribe({
                ...subscribe,
                name: e.target.value,
              })
            }
            className="
              w-full
              h-[60px]
              bg-white
              text-gray-700
              px-5
              text-[15px]
              placeholder:text-gray-400
              outline-none
            "
          />

          {/* EMAIL */}

          <input
            type="email"
            placeholder="Email"
            value={subscribe.email}
            onChange={(e) =>
              setSubscribe({
                ...subscribe,
                email: e.target.value,
              })
            }
            className="
              w-full
              h-[60px]
              bg-white
              text-gray-700
              px-5
              text-[15px]
              placeholder:text-gray-400
              outline-none
            "
          />
        </div>

        {/* SUBSCRIBE */}

        <div className="flex justify-center mt-7">
          <button
            onClick={handleSubscribe}
            className="
              bg-white
              text-[#967B45]
              w-[250px]
              h-[50px]
              text-[16px]
              font-medium
              hover:bg-gray-100
              transition
            "
          >
            SUBSCRIBE
          </button>
        </div>
      </section>

      {/* ================================================= */}
      {/* FUNCTIONAL POPUPS */}
      {/* ================================================= */}

      {selectedTrip && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedTrip(null)}
        >
          <div
            className="bg-white w-full max-w-[520px] max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedTrip.image}
                alt={selectedTrip.alt}
                className="w-full h-[250px] object-cover"
              />

              <button
                onClick={() => setSelectedTrip(null)}
                aria-label="Close"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white text-gray-800 text-2xl flex items-center justify-center hover:bg-gray-100"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm text-[#967b45]">
                {selectedTrip.date}
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-[#007d68]">
                {selectedTrip.title}
              </h2>

              <p className="mt-4 text-gray-700 leading-relaxed">
                {selectedTrip.description}
              </p>

              <p className="mt-4 text-xl font-semibold text-[#967b45]">
                From {selectedTrip.price}
              </p>

              {selectedTrip.tax && (
                <p className="mt-1 text-sm text-gray-500">
                  {selectedTrip.tax}
                </p>
              )}

              <button
                onClick={() => {
                  setSelectedTrip(null);
                  setShowQuote(true);
                }}
                className="w-full mt-6 h-[48px] bg-[#00745f] text-white hover:bg-[#005f4e] transition"
              >
                Book This Trip
              </button>
            </div>
          </div>
        </div>
      )}

      {showQuote && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowQuote(false)}
        >
          <form
            onSubmit={handleQuoteSubmit}
            className="relative bg-white w-full max-w-[480px] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowQuote(false)}
              aria-label="Close"
              className="absolute top-3 right-4 text-2xl text-gray-600 hover:text-black"
            >
              ×
            </button>

            <h2 className="text-2xl font-semibold text-[#007d68]">
              Request a Quote
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Tell us what kind of trip you are planning.
            </p>

            <input
              type="text"
              placeholder="Your Name"
              value={quoteForm.name}
              onChange={(e) =>
                setQuoteForm({
                  ...quoteForm,
                  name: e.target.value,
                })
              }
              className="w-full mt-5 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={quoteForm.email}
              onChange={(e) =>
                setQuoteForm({
                  ...quoteForm,
                  email: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
              required
            />

            <input
              type="text"
              placeholder="Destination"
              value={quoteForm.destination}
              onChange={(e) =>
                setQuoteForm({
                  ...quoteForm,
                  destination: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
            />

            <textarea
              placeholder="Tell us about your trip..."
              value={quoteForm.message}
              onChange={(e) =>
                setQuoteForm({
                  ...quoteForm,
                  message: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 h-28 outline-none focus:border-[#007d68]"
            />

            <button
              type="submit"
              className="w-full mt-4 h-[46px] bg-[#967b45] text-white hover:bg-[#80683b] transition"
            >
              SEND REQUEST
            </button>
          </form>
        </div>
      )}

      {showAgent && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowAgent(false)}
        >
          <form
            onSubmit={handleAgentSubmit}
            className="relative bg-white w-full max-w-[460px] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowAgent(false)}
              aria-label="Close"
              className="absolute top-3 right-4 text-2xl text-gray-600 hover:text-black"
            >
              ×
            </button>

            <h2 className="text-2xl font-semibold text-[#007d68]">
              Become an Agent
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Join our connected travel agent team.
            </p>

            <input
              type="text"
              placeholder="Full Name"
              value={agentForm.name}
              onChange={(e) =>
                setAgentForm({
                  ...agentForm,
                  name: e.target.value,
                })
              }
              className="w-full mt-5 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={agentForm.email}
              onChange={(e) =>
                setAgentForm({
                  ...agentForm,
                  email: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
              required
            />

            <input
              type="tel"
              placeholder="Phone"
              value={agentForm.phone}
              onChange={(e) =>
                setAgentForm({
                  ...agentForm,
                  phone: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
            />

            <button
              type="submit"
              className="w-full mt-4 h-[46px] bg-[#00745f] text-white hover:bg-[#005f4e] transition"
            >
              APPLY NOW
            </button>
          </form>
        </div>
      )}

      {showNewsletter && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setShowNewsletter(false)}
        >
          <div
            className="relative bg-white w-full max-w-[460px] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowNewsletter(false)}
              aria-label="Close"
              className="absolute top-3 right-4 text-2xl text-gray-600 hover:text-black"
            >
              ×
            </button>

            <h2 className="text-2xl font-semibold text-[#007d68]">
              Join Our E-Newsletter
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Get the latest travel deals and Best Bets.
            </p>

            <input
              type="text"
              placeholder="Name"
              value={subscribe.name}
              onChange={(e) =>
                setSubscribe({
                  ...subscribe,
                  name: e.target.value,
                })
              }
              className="w-full mt-5 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
            />

            <input
              type="email"
              placeholder="Email"
              value={subscribe.email}
              onChange={(e) =>
                setSubscribe({
                  ...subscribe,
                  email: e.target.value,
                })
              }
              className="w-full mt-3 border border-gray-300 p-3 outline-none focus:border-[#007d68]"
            />

            <button
              onClick={() => {
                handleSubscribe();
                if (
                  subscribe.name.trim() &&
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscribe.email)
                ) {
                  setShowNewsletter(false);
                }
              }}
              className="w-full mt-4 h-[46px] bg-[#00745f] text-white hover:bg-[#005f4e] transition"
            >
              SUBSCRIBE
            </button>
          </div>
        </div>
      )}

      {searchMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] bg-white shadow-xl border border-gray-200 px-5 py-3 text-sm text-gray-700">
          {searchMessage}
          <button
            onClick={() => setSearchMessage("")}
            className="ml-4 font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="w-full bg-[#00674F] text-white">
        <div
          className="
            max-w-[1300px]
            mx-auto
            px-8
            md:px-12
            py-12
            grid
            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-5
            gap-8
          "
        >
          {/* COLUMN 1 */}

          <div>
            <h3 className="text-[14px] font-semibold mb-5">
              TRAVEL BEST BETS
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  About Us
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Our Story
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Why Travel Best Bets?
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 2 */}

          <div>
            <h3 className="text-[14px] font-semibold mb-5">
              DESTINATIONS
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Canada
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Caribbean
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Europe
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Mexico
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  United States
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Asia
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 */}

          <div>
            <h3 className="text-[14px] font-semibold mb-5">
              TRAVEL STYLE
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Cruises
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Luxury
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Family Travel
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Adventure
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Group Travel
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 4 */}

          <div>
            <h3 className="text-[14px] font-semibold mb-5">
              CONNECTED AGENTS
            </h3>

            <ul className="space-y-3 text-[12px]">
              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Find an Agent
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Join Our Team
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Agent Benefits
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Agent Resources
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 5 */}

          <div>
            <h3 className="text-[14px] font-semibold mb-5">
              CUSTOMER SUPPORT
            </h3>

            <ul className="space-y-3 text-[14px]">
              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  FAQ
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a href="#!" onClick={(e) => e.preventDefault()} className="hover:underline">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}

        <div className="border-t border-white/30" />

        {/* BOTTOM */}

        <div
          className="
            max-w-[1300px]
            mx-auto
            px-8
            md:px-12
            py-5
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-4
          "
        >
          <div className="flex items-center gap-3">
            {["f", "X", "in", "◎"].map((icon) => (
              <a
                key={icon}
                href="#"
                className="
                  w-7
                  h-7
                  rounded-full
                  border
                  border-white
                  flex
                  items-center
                  justify-center
                  text-[11px]
                  hover:bg-white
                  hover:text-[#00674F]
                  transition
                "
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;