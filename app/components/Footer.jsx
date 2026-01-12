export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Gatherly. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a href="/about" className="text-slate-700 hover:text-slate-900 text-sm">About</a>
          <a href="/login" className="text-slate-700 hover:text-slate-900 text-sm">Login</a>
          <a href="/register" className="text-slate-700 hover:text-slate-900 text-sm">Register</a>
        </div>
      </div>
    </footer>
  );
}
