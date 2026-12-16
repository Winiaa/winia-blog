function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-20 py-4 border-b border-gray-200">

      {/* Logo */}
      <h1 className="text-2xl font-bold">hh.</h1>

      {/* Button group */}
      <div className="flex items-center gap-2 md:gap-4">

        <button className="border border-gray-400 rounded-full px-4 md:px-6 py-2 text-sm">
          Log in
        </button>

        <button className="bg-neutral-900 text-white rounded-full px-4 md:px-6 py-2 text-sm">
          Sign up
        </button>

      </div>
    </nav>
  );
}

export default NavBar;