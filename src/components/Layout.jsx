import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-green-50">
      <Header />
      <main className="flex-grow w-full px-4 py-8">{children}</main>
      <Footer />
    </div>
  );
}
