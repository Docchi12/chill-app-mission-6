import Navbar from "../components/Navbar";
import MyList from "../components/MyList";
import Footer from "../components/Footer";

function DaftarSayaPage({ myList, onUpdate, onDelete }) {
  return (
    <div className="flex min-h-screen flex-col bg-header text-white">
      <Navbar />
      <main className="flex-1 py-8">
        <MyList movies={myList} onUpdate={onUpdate} onDelete={onDelete} />
      </main>
      <Footer />
    </div>
  );
}

export default DaftarSayaPage;
