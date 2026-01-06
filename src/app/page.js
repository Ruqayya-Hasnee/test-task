import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import MainContent from "../../components/MainContent";

export default function Home() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-1">
        <Sidebar />
        <MainContent />
      </div>
    </div>

  );
}
