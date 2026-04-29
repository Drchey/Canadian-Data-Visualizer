const About = () => {
    return (
        <section className="bg-gray-50 min-h-screen">
            <div className="max-w-6xl mx-auto px-6 py-16">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                        About This Project
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        A modern platform for exploring and visualizing Canadian government
                        open datasets across multiple sectors.
                    </p>
                </div>

                {/* SECTION 1 */}
                <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900">
                            What is this platform?
                        </h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            This project is a data visualization platform that transforms raw
                            government datasets into meaningful insights. Users can explore
                            information across various domains including infrastructure,
                            healthcare, economy, and environmental data.
                        </p>
                    </div>

                    <div className="bg-white shadow rounded-2xl p-6">
                        <div className="h-56 flex items-center justify-center text-gray-400">
                            Visualization Preview
                        </div>
                    </div>
                </div>

                {/* SECTION 2 */}
                <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">
                    <div className="bg-white shadow rounded-2xl p-6 order-2 md:order-1">
                        <div className="h-56 flex items-center justify-center text-gray-400">
                            Dataset / API Flow
                        </div>
                    </div>

                    <div className="order-1 md:order-2">
                        <h2 className="text-2xl font-semibold text-gray-900">
                            Data Sources
                        </h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            The platform uses publicly available datasets from official
                            Canadian government open data portals. These datasets are processed
                            and visualized to provide a more intuitive understanding of large
                            volumes of information.
                        </p>
                    </div>
                </div>

                {/* SECTION 3 (FEATURES) */}
                <div className="mt-20">
                    <h2 className="text-2xl font-semibold text-gray-900 text-center">
                        Key Features
                    </h2>

                    <div className="mt-10 grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h3 className="font-semibold text-lg">Interactive Charts</h3>
                            <p className="text-gray-600 mt-2">
                                Dynamic visualizations for better data understanding.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h3 className="font-semibold text-lg">Multi-Category Data</h3>
                            <p className="text-gray-600 mt-2">
                                Explore datasets across different sectors in one place.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h3 className="font-semibold text-lg">User-Friendly UI</h3>
                            <p className="text-gray-600 mt-2">
                                Clean and intuitive interface for easy navigation.
                            </p>
                        </div>
                    </div>
                </div>

                {/* SECTION 4 (YOUR ROLE) */}
                <div className="mt-20 text-center max-w-3xl mx-auto">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        Built By
                    </h2>
                    <p className="mt-4 text-gray-600">
                        This project was designed and developed as a full-stack application,
                        focusing on data visualization, user experience, and scalable
                        architecture using modern web technologies.
                    </p>
                </div>

            </div>
        </section>
    );
};

export default About;