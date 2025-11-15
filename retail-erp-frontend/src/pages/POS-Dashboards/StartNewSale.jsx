import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ 

export default function StartNewSale() {
  const { currentUser, logout } = useAuth(); // ✅ get user & logout from context
  const navigate = useNavigate();

  // ========== Background Dots ==========
  useEffect(() => {
    const dotsContainer = document.getElementById("dots");
    if (!dotsContainer) return;
    dotsContainer.innerHTML = ""; // prevent duplicates

    for (let i = 0; i < 40; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      const size = Math.random() * 6 + 2;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.bottom = `-${Math.random() * 100}px`;
      dot.style.animationDuration = `${5 + Math.random() * 10}s`;
      dot.style.opacity = `${Math.random()}`;
      dotsContainer.appendChild(dot);
    }
  }, []);

  // ========== Dynamic User Info ==========
  const username =
    currentUser?.name ||
    currentUser?.email?.split("@")[0] ||
    localStorage.getItem("username") ||
    "User";

  

  // ========== Handlers ==========
  const startSale = () => {
    window.open(
      "https://codepen.io/Bhakti-Shinde-the-builder/full/VYeVJor",
      "_blank"
    );
  };

  const handleLogout = () => {
  logout();
  setTimeout(() => navigate("/billing-pos"), 200);
};


  // ========== JSX ==========
  return (
    <div className="bg-[#0f172a] text-gray-100 font-sans relative overflow-hidden min-h-screen">
      {/* Background Dots */}
      <div id="dots"></div>

      {/* HEADER */}
      <header className="w-full flex justify-end items-center px-8 py-4 absolute top-0 right-0 bg-transparent z-50">
        <div className="relative group bg-gray-800/40 px-4 py-2 rounded-full backdrop-blur-md shadow-lg flex items-center space-x-4 cursor-pointer transition">
          {/* User Info */}
          <div className="text-right">
            <p className="text-sm text-gray-300 font-medium">Welcome</p>
            <p className="font-semibold text-white">{username}</p>

          </div>

          {/* Avatar */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
            alt="Profile"
            className="w-10 h-10 rounded-full border border-gray-500 shadow-md"
          />

          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-3 w-40 bg-gray-800/80 border border-gray-700 rounded-xl shadow-lg opacity-0 scale-95 
                          group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 origin-top-right backdrop-blur-lg">
            <button
              onClick={handleLogout}
              className="w-full text-left px-5 py-3 text-gray-200 hover:bg-gray-700/70 rounded-xl text-sm font-medium transition"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN SECTION */}
      <section className="flex flex-col items-center justify-center h-screen text-center fade-in px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
          Welcome to{" "}
          <span className="text-amber-400">Retail ERP Suite POS</span>
        </h1>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl">
          The all-in-one Retail ERP solution to streamline sales, inventory, and
          customer management — empowering modern retailers with smart automation
          and real-time insights.
        </p>

        {/* CARD */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8 max-w-md w-full backdrop-blur-md shadow-xl">
          <h3 className="text-2xl font-semibold text-amber-400 mb-3">
            💳 Start New Sale
          </h3>
          <p className="text-gray-300 mb-8">
            Begin a new customer transaction and manage real-time billing with
            ease. Optimized for fast checkouts and seamless in-store experiences.
          </p>

          <button
            onClick={startSale}
            className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-lg hover:scale-105 transition duration-300 w-full"
          >
            🚀 Start Sale
          </button>
        </div>
      </section>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeIn 1s ease-out forwards; }

        .dot {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          animation: move 10s linear infinite;
        }
        @keyframes move {
          from { transform: translateY(0) rotate(0deg); }
          to { transform: translateY(-100vh) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
