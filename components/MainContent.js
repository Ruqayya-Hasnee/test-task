import React from "react";
import Image from "next/image";


function MainContent() {
    return (
        <main className="flex-1 p-4 md:p-6 md:pb-0 bg-gray-100 overflow-y-auto">
            {/* Top stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="flex items-center justify-center bg-white p-8 rounded shadow">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">1</div>
                    <div className="ml-4 text-center">
                        <p className="font-bold text-xl">7,645</p>
                        <p className="text-sm text-gray-500">Patients</p>
                    </div>
                </div>

                <div className="flex items-center justify-center bg-white p-4 rounded shadow">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">2</div>
                    <div className="ml-4 text-center">
                        <p className="font-bold text-xl">7,645</p>
                        <p className="text-sm text-gray-500">Patients</p>
                    </div>
                </div>

                <div className="flex items-center justify-center bg-white p-4 rounded shadow">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">3</div>
                    <div className="ml-4 text-center">
                        <p className="font-bold text-xl">7,645</p>
                        <p className="text-sm text-gray-500">Patients</p>
                    </div>
                </div>

                <div className="flex items-center justify-center bg-white p-4 rounded shadow">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">4</div>
                    <div className="ml-4 text-center">
                        <p className="font-bold text-xl">7,645</p>
                        <p className="text-sm text-gray-500">Patients</p>
                    </div>
                </div>
            </div>

            {/* Middle charts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="md:col-span-2 bg-white rounded shadow h-60 flex items-center justify-center text-gray-400">
                    <Image
                        src="/images.jfif"
                        alt="Logo"
                        width={300}
                        height={400}
                    />
                </div>
                <div className="bg-white rounded shadow h-60 flex items-center justify-center text-gray-400">
                    <Image
                        src="/circle.jpg"
                        alt="Logo"
                        width={100}
                        height={400}
                    />
                </div>
            </div>

            {/* Bottom row */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Left big card */}
                <div className="lg:col-span-2 bg-white rounded shadow h-50 flex items-center justify-center text-gray-400">
                    <Image
                        src="/chart.webp"
                        alt="Logo"
                        width={400}
                        height={400}
                    />
                </div>

                {/* Middle card */}
                <div className="bg-white rounded shadow p-4 flex flex-col items-center justify-center">
                    <p className="font-bold mb-2">Patients By Division</p>
                    <p>Cardiology: 247</p>
                    <p>Neurology: 164</p>
                    <p>Surgery: 86</p>
                </div>

                {/* Right card */}
                <div className="bg-purple-600 text-white rounded shadow p-4 flex flex-col items-center justify-center">
                    <p className="font-bold text-lg">3,240</p>
                    <p>Patients this month</p>
                    <div className="mt-2 h-12 w-full bg-purple-400 rounded flex items-center justify-center text-white text-sm">
                        Mini Line Chart
                    </div>
                </div>
            </div>
        </main>
    );
}

export default MainContent;
