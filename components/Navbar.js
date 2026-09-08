import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 rounded-full h-16 md:h-20 px-6 md:px-8 flex items-center justify-between z-50 shadow-xl shadow-black/20">
      
      {/* Left Section: Logo & Nav Links */}
      <div className="flex items-center gap-8 md:gap-12">
        {/* Logo */}
        <Link href="/" className="logo text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-1">
          BitTree<span className="text-amber-400 text-3xl leading-none">.</span>
        </Link>

        {/* Navigation Items */}
        <div className="hidden lg:flex items-center gap-1">
          {["Products", "Templates", "Marketplace", "Learn", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/50 text-sm font-semibold transition-all"
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Right Section: Auth Action Buttons */}
      <div className="flex items-center gap-2 md:gap-3">
        <button 
          type="button" 
          className="px-4 md:px-5 py-2.5 rounded-xl text-slate-200 hover:text-white hover:bg-slate-700/60 font-semibold text-sm transition-all whitespace-nowrap"
        >
          Log in
        </button>

        <button 
          type="button" 
          className="px-5 md:px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm transition-all shadow-md shadow-amber-400/10 active:scale-95 whitespace-nowrap"
        >
          Sign up free
        </button>
      </div>

    </nav>
  );
};

export default Navbar;