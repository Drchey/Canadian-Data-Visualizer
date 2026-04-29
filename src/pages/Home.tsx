const Home = () => {
    return (
        <section className="min-h-screen bg-gray-50 flex items-center">
            <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT CONTENT */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Explore Canadian{" "}
                        <span className="text-blue-600">Open Data</span>
                    </h1>

                    <p className="mt-6 text-lg text-gray-600">
                        Discover insights from government datasets across infrastructure,
                        healthcare, economy, transportation, and more — all in one powerful
                        visualization platform.
                    </p>

                    {/* CTA */}
                    <div className="mt-8 flex gap-4">
                        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                            Explore Data
                        </button>

                        {/* <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                            View Categories
                        </button> */}
                    </div>

                    {/* QUICK STATS */}
                    {/* <div className="mt-10 grid grid-cols-3 gap-6 text-sm text-gray-600">
                        <div>
                            <p className="text-2xl font-bold text-gray-900">100+</p>
                            <p>Datasets</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900">10+</p>
                            <p>Categories</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900">Real-time</p>
                            <p>Insights</p>
                        </div>
                    </div> */}
                </div>

                {/* RIGHT CONTENT */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="h-64 flex items-center justify-center text-gray-400">
                        Data Visualization Preview
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Home;