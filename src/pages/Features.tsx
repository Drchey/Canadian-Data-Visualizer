const Features = () => {
    return (
        <section className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6 py-16">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Powerful Features for Data Exploration
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        Unlock insights from Canadian open datasets with tools designed for
                        clarity, speed, and usability.
                    </p>
                </div>

                {/* FEATURE GRID */}
                <div className="mt-16 grid md:grid-cols-3 gap-8">

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Interactive Visualizations</h3>
                        <p className="mt-3 text-gray-600">
                            Explore data through dynamic charts and graphs that update in
                            real-time.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Multi-Category Data</h3>
                        <p className="mt-3 text-gray-600">
                            Access datasets across infrastructure, economy, healthcare,
                            environment, and more.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Real-Time Insights</h3>
                        <p className="mt-3 text-gray-600">
                            Analyze up-to-date information with continuously refreshed data
                            sources.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Search & Filter</h3>
                        <p className="mt-3 text-gray-600">
                            Quickly find relevant datasets using advanced filtering and search
                            tools.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Clean Dashboard UI</h3>
                        <p className="mt-3 text-gray-600">
                            Navigate easily with a modern interface designed for efficiency
                            and clarity.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold">Scalable Architecture</h3>
                        <p className="mt-3 text-gray-600">
                            Built to handle large datasets and expand across multiple data
                            sources seamlessly.
                        </p>
                    </div>

                </div>

                {/* FEATURE SHOWCASE (HIGHLIGHT SECTION) */}
                <div className="mt-24 grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">
                            Visualize Data Like Never Before
                        </h2>
                        <p className="mt-4 text-gray-600">
                            Transform raw government data into interactive dashboards that
                            make complex information easy to understand and explore.
                        </p>

                        <ul className="mt-6 space-y-3 text-gray-600">
                            <li>✔ Interactive charts and graphs</li>
                            <li>✔ Smooth filtering and navigation</li>
                            <li>✔ Optimized for performance</li>
                        </ul>
                    </div>

                    <div className="bg-white shadow rounded-2xl p-6">
                        <div className="h-64 flex items-center justify-center text-gray-400">
                            Chart Preview
                        </div>
                    </div>

                </div>

                {/* CTA */}
                <div className="mt-24 text-center">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Start Exploring Data Today
                    </h2>
                    <p className="mt-4 text-gray-600">
                        Dive into Canadian open datasets and uncover valuable insights.
                    </p>

                    <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
                        Get Started
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Features;