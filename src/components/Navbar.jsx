import { Home, FolderGit2, BookOpen, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="font-bold text-xl text-white">
          Mohamed<span className="text-blue-500">.dev</span>
        </h1>

        {/* Links */}
        <ul className="flex gap-8 text-gray-300">
          <li className="flex items-center gap-2 hover:text-white transition">
            <Home size={18} />
            <a href="/">Home</a>
          </li>

          <li className="flex items-center gap-2 hover:text-white transition">
            <FolderGit2 size={18} />
            <a href="/projects">Projects</a>
          </li>

         
        </ul>
      </div>
    </nav>
  );
}
