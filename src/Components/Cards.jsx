import React, { useState, useEffect } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Card = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [paused, setPaused] = useState(false);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        fetch('https://names-api.vercel.app/api/names')
            .then((response) => response.json())
            .then((data) => {
                setItems(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (paused || items.length === 0) return;

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % items.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [paused, items.length]);

    // Optional: index bounds check
    useEffect(() => {
        if (index >= items.length) {
            setIndex(0);
        }
    }, [items, index]);

    const goNext = () => setIndex((prev) => (prev + 1) % items.length);
    const goPrev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);

    if (loading)
        return <div className="text-center py-10 text-white">Loading names...</div>;
    if (error)
        return <div className="text-center py-10 text-red-500">Error: {error.message}</div>;
    if (!items.length)
        return <div className="text-center py-10 text-white">No names found.</div>;

    return (
        <div className="bg-yellow-600 min-h-screen py-10 px-4 flex flex-col items-center">
            <h2 className="text-3xl font-extrabold text-center text-white underline mb-8">
                Explore Islamic Names
            </h2>

            <div
                className="relative w-full max-w-5xl overflow-hidden"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
            >
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {items.map((item, idx) => (
                        <div
                            key={idx}
                            className="min-w-full px-6 sm:px-10 flex justify-center"
                        >
                            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full sm:w-[400px] p-6 sm:p-8 text-center hover:scale-105 transition-transform duration-300">
                                <div className="mb-4">
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        {item.name_en}
                                    </h3>
                                    <p className="text-gray-600">{item.meaning_en}</p>
                                </div>
                                <div className="border-t border-gray-200 pt-3">
                                    <h3
                                        className="text-2xl font-bold text-yellow-700 mb-1"
                                        style={{
                                            fontFamily: "'Noto Nastaliq Urdu', serif",
                                            direction: "rtl",
                                            textAlign: "right",
                                        }}
                                    >
                                        {item.name_ur}
                                    </h3>
                                    <p
                                        className="text-gray-800 leading-relaxed"
                                        style={{
                                            fontFamily: "'Noto Nastaliq Urdu', serif",
                                            direction: "rtl",
                                            textAlign: "right",
                                        }}
                                    >
                                        {item.meaning_ur}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={goPrev}
                    className="absolute top-1/2 left-3 sm:left-6 -translate-y-1/2 bg-yellow-700 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-200"
                >
                    <FaArrowLeft />
                </button>

                <button
                    onClick={goNext}
                    className="absolute top-1/2 right-3 sm:right-6 -translate-y-1/2 bg-yellow-700 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-200"
                >
                    <FaArrowRight />
                </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 gap-2">
                {items.map((_, i) => (
                    <div
                        key={i}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? "bg-white scale-125" : "bg-yellow-800"}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Card;
