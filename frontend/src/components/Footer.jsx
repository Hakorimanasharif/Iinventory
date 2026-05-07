export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-4 px-8 mt-auto print:hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© 2026 InventoryPro System. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
}
