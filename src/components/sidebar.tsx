import { FaBuilding, FaChartBar, FaPlus, FaShieldAlt } from "react-icons/fa";

const Sidebar = () => {

    const dataMap: { id: number, label: React.ReactNode }[] = [
        { id: 1, label: <FaBuilding /> },
        { id: 2, label: <FaPlus /> },
        { id: 3, label: <FaShieldAlt /> },
    ];
    return (
        <aside className="min-h-screen w-25 bg-white border-r border-slate-100 shadaw-lg flex flex-col justify-between py-6">

            {/* TOP */}
            <div className="flex justify-center">
                <div className="text-xl font-bold text-blue-900">
                    <div className="bg-white rounded-full shadow-lg p-4 ">
                        <FaChartBar />

                    </div>
                </div>
            </div>

            {/* MIDDLE */}
            <nav className="flex flex-col items-center space-y-4">

                {dataMap.map((data) => (
                    <div key={data.id} className="px-4 py-2 rounded-lg cursor-pointer ">
                        <div className="bg-white rounded-full shadow-lg p-4 hover:bg-gray-100 hover:text-blue-900">
                            {data.label}

                        </div>
                    </div>
                ))}


            </nav>

            {/* BOTTOM */}
            <div className="flex justify-center">
                <div className="text-sm text-gray-500">
                    © 2026
                </div>
            </div>

        </aside>
    );
};

export default Sidebar;