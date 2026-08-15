import profile from "../assets/Monkey.jpg";

export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-sky-500/20 blur-[140px] rounded-full top-10 left-1/2 -translate-x-1/2"></div>
      <div className="absolute w-72 h-72 bg-indigo-500/20 blur-[140px] rounded-full bottom-10 left-1/2 -translate-x-1/2"></div>

      <div className="text-center px-6 max-w-3xl">

        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <img
            src={profile}
            alt="Profile"
            className="w-40 h-40 sm:w-52 sm:h-52 object-cover rounded-full border-4 border-sky-500 shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

        {/* Intro */}
        <p className="text-sky-400 text-lg mb-3">
          👋 Hello, I'm
        </p>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight">
          Rafael <span className="text-sky-400">Millanes</span>
        </h1>

        {/* Role */}
        <h2 className="text-xl sm:text-2xl text-slate-300 mt-4">
          Frontend React Developer
        </h2>

        {/* Description */}
        <p className="text-slate-400 mt-6 leading-7">
          I build modern, responsive, and user-friendly web applications using
          React and Tailwind CSS. I focus on clean design, smooth user
          experience, and writing simple maintainable code.
        </p>
        <br></br>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

          <button className="bg-sky-500 hover:bg-sky-400 px-8 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-sky-500/40 hover:scale-105">
            View Projects
          </button>

          <button className="border border-slate-700 hover:border-sky-400 px-8 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105">
            Download CV
          </button>

        </div>

      </div>
    </section>
  );
}