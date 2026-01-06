import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdHistoryEdu } from "react-icons/md";
import { GrOverview } from "react-icons/gr";
import { IoMdSettings } from "react-icons/io";

function Sidebar() {
  return (
    <aside className="bg-white shadow-md p-4 w-64 h-[calc(100vh-4.5rem)] hidden lg:block">
      <nav className="flex flex-col gap-4">
        {/* Overview */}
        <Link href="/" className="flex items-center gap-2 p-2 rounded hover:bg-gray-200">
          <GrOverview className="text-lg" />
          <span>Overview</span>
        </Link>

        {/* Map */}
        <Link href="/map" className="flex items-center gap-2 p-2 rounded hover:bg-gray-200">
          <FaMapMarkerAlt className="text-lg" />
          <span>Map</span>
        </Link>

        {/* History */}
        <Link href="/history" className="flex items-center gap-2 p-2 rounded hover:bg-gray-200">
          <MdHistoryEdu className="text-lg" />
          <span>History</span>
        </Link>

        {/* Settings */}
        <Link href="/settings" className="flex items-center gap-2 p-2 rounded hover:bg-gray-200">
          <IoMdSettings className="text-lg" />
          <span>Settings</span>
        </Link>
      </nav>
    </aside>
  );
}

export default Sidebar;
