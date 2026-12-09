import { Plus, User, Users } from "lucide-react";
import StatsCards from "./components/StatsCards";
import SearchBar from "./components/SearchBar";
import UsersTable from "./components/UsersTable";
import UserModel from "./components/UserModel";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="bg-gray-900 shadow-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3 ">
            <div className="p-2 bg-green-500 rounded-lg">
              <Users size={28} className="text-gray-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">User Managment</h1>
              <p className="text-gray-400 mt-1">MERN Stack Appication</p>
            </div>
          </div>
          <button class="flex items-center gap-2 py-2.5 justify-center rounded-md bg-green-500 px-6 font-medium text-gray-900 shadow-lg  transition active:scale-95 cursor-pointer hover:bg-green-400">
            <Plus size={20} /> Add User
          </button>
        </div>
      </header>
      {/* Main */}
      <main className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCards />
        </div>
        <SearchBar />
        <UsersTable />
        <UserModel />
      </main>
    </div>
  );
};

export default App;
