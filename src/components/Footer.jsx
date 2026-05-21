export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 text-center border-t border-white/5">
      <p className="text-gray-500 text-sm">
        &copy; {currentYear} Built by <span className="text-gray-300 font-medium">Srimurthi Ashish</span>
      </p>
    </footer>
  );
}
