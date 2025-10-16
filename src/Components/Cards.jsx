import React from 'react'
import  { useState, useEffect } from 'react';

// import { FaArrowAltCircleLeft, FaArrowAltCircleRight, FaArrowCircleLeft } from 'react-icons/fa';

const Card = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    if (loading) return <div className="text-center py-10 text-white">Loading names...</div>;
    if (error) return <div className="text-center py-10 text-red-500">Error: {error.message}</div>;
    if (!items.length) return <div className="text-center py-10 text-white">No names found.</div>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
                <div key={item.id} className="bg-gray-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-white">{item.name_en}</h3>
                    <p className="text-gray-400">{item.meaning_en}</p>
                    <h3 className="text-lg font-semibold text-white">{item.name_ur}</h3>
                    <p className="text-gray-400">{item.meaning_ur}</p>
                </div>
            ))}
        </div>
    );
};

export default Card;

//     React.useEffect(() => {
//         async function fetchData() {
//             try {
//                 const response = await fetch('https://names-api.vercel.app/api/names');
//                 if (!response.ok) throw new Error('Network response was not ok');
//                 const data = await response.json();
//                 console.log('API data ------------------->', data);
//                 setItems(data);
//             } catch (error) {
//                 setError(error);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         fetchData();
//     }, []);

//     const count = items.length;
//     const cardW = 300; // base px; CSS adjusts on smaller screens
//     const gap = 16; // px

//     const viewportRef = React.useRef(null);
//     const cardRef = React.useRef(null);
//     const closeBtnRef = React.useRef(null);
//     const [currentIndex, setCurrentIndex] = React.useState(0);
//     const [selected, setSelected] = React.useState(null); // selected item for "details page"

//     // measure step (card width + gap) dynamically
//     const [step, setStep] = React.useState(cardW + gap);
//     React.useEffect(() => {
//         function updateStep() {
//             const el = cardRef.current;
//             if (el) {
//                 const style = getComputedStyle(el);
//                 const width = el.getBoundingClientRect().width;
//                 const gapNum = parseFloat(style.marginRight || gap) || gap;
//                 setStep(width + gapNum);
//             } else {
//                 setStep(cardW + gap);
//             }
//         }
//         updateStep();
//         window.addEventListener('resize', updateStep);
//         return () => window.removeEventListener('resize', updateStep);
//     }, [cardRef]);

//     function goNext() {
//         setCurrentIndex((i) => (i + 1) % count);
//     }
//     function goPrev() {
//         setCurrentIndex((i) => (i - 1 + count) % count);
//     }

//     // Auto-scroll: advances every interval unless paused (hover/focus) or details overlay is open
//     const [isPaused, setIsPaused] = React.useState(false);
//     const AUTO_MS = 3500;

//     React.useEffect(() => {
//         if (selected || isPaused) return undefined; // don't auto-scroll when details open or paused
//         const id = setInterval(() => {
//             setCurrentIndex((i) => (i + 1) % count);
//         }, AUTO_MS);
//         return () => clearInterval(id);
//     }, [selected, isPaused, count]);

//     // pause on pointer interactions & keyboard focus for accessibility
//     function handlePointerDown() {
//         setIsPaused(true);
//     }
//     function handlePointerUp() {
//         // small delay so quick clicks don't re-enable immediately while other handlers run
//         setTimeout(() => setIsPaused(false), 150);
//     }

//     // focus management & Escape to close when details open
//     React.useEffect(() => {
//         if (!selected) return;
//         // focus close button so keyboard users land inside the dialog
//         closeBtnRef.current?.focus();
//         function onKey(e) {
//             if (e.key === 'Escape') setSelected(null);
//         }
//         window.addEventListener('keydown', onKey);
//         return () => window.removeEventListener('keydown', onKey);
//     }, [selected]);

//     return (
//         <div className="flex w-full justify-center  bg-yellow-600 py-7 px-4">
//             <div className="name-slider bg-yellow-600 mx-auto rounded-xl">
//             <h2 className='font-extrabold text-2xl text-white underline' >Explore Islamic Names</h2>
//                 <div
//                     className="max-w-[1200px] overflow-hidden rounded-[14px] p-10 relative"
//                     ref={viewportRef}
//                     onMouseEnter={() => setIsPaused(true)}
//                     onMouseLeave={() => setIsPaused(false)}
//                     onFocus={() => setIsPaused(true)}
//                     onBlur={() => setIsPaused(false)}
//                     onPointerDown={handlePointerDown}
//                     onPointerUp={handlePointerUp}
//                 >
//                     <button
//                         className="hidden lg:flex font-bold text-2xl pl-6 pr-4 absolute top-1/2 left-[-18px] -translate-y-1/2 bg-yellow-700 text-white rounded-lg w-11 h-12 items-center justify-center cursor-pointer active:scale-95 z-20"
//                         aria-label="Previous"
//                         onClick={() => { goPrev(); }}
//                         title="Previous"
//                         type="button"
//                     >
//                          ‹
//                     </button>

//                     <div
//                         className="flex gap-4 items-stretch w-full transition-transform duration-500 ease-in-out will-change-transform "
//                         style={{ transform: `translateX(-${currentIndex * step}px)` }}
//                         aria-hidden={!!selected}
//                     >
//                         {items.map((it, idx) => (
//                             <div
//                                 className="w-[220px] min-w-[220px] sm:w-[260px] sm:min-w-[260px] md:w-[300px] md:min-w-[300px] bg-white rounded-xl p-4 shadow-md border border-gray-100 transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl flex flex-col  h-60"
//                                 key={idx}
//                                 ref={idx === 0 ? cardRef : null}
//                                 role="group"
//                                 aria-roledescription="card"
//                                 aria-label={`${it.name} card`}
//                             >
//                                 <div className="flex justify-between items-baseline gap-3">
//                                     <div>
//                                         <div className="text-lg font-extrabold text-slate-900 mb-1.5">{it.name}</div>
//                                         <div className="text-sm text-slate-600 mb-3">{it.meaning}</div>
//                                     </div>
//                                     <div className="text-xs text-slate-400 font-extrabold">{idx + 1}/{count}</div>
//                                 </div>

//                                 <div className="text-sm text-slate-700 mt-2.5 leading-tight">{it.details.slice(0, 110)}{it.details.length > 110 ? '…' : ''}</div>

//                                 <div className="flex gap-2.5 items-center mt-auto">
//                                     <button
//                                         className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-3 py-2 rounded-md font-semibold text-sm shadow-md border-0 cursor-pointer"
//                                         onClick={() => { setSelected({ ...it, idx }); setCurrentIndex(idx); }}
//                                         aria-label={`More details about ${it.name}`}
//                                         type="button"
//                                     >
//                                         More details
//                                     </button>
//                                     <button
//                                         className="bg-transparent text-slate-700 border border-gray-100 px-3 py-2 rounded-md font-semibold text-sm cursor-pointer"
//                                         onClick={(e) => { e.preventDefault(); window.alert(`${it.name}: ${it.meaning}`); }}
//                                         type="button"
//                                     >
//                                         Quick
//                                     </button>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     <button
//                         className="hidden lg:flex font-bold text-2xl pl-4 pr-6 absolute top-1/2 right-[-18px] -translate-y-1/2 rounded-lg  bg-yellow-700 text-white w-11 h-12 items-center justify-center cursor-pointer active:scale-95"
//                         aria-label="Next"
//                         onClick={() => { goNext(); }}
//                         title="Next"
//                         type="button"
//                     >
//                         ›
//                     </button>
//                 </div>
//             </div>

//             {/* Details "page" shown as overlay; clicking back closes it */}
//             {selected && (
//                 <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50 p-6" role="dialog" aria-modal="true" aria-label={`Details for ${selected.name}`}>
//                     <div className="w-full max-w-[720px] bg-white rounded-xl p-5 shadow-2xl">
//                         <div className="flex justify-between items-center mb-2">
//                             <h3 className="m-0 text-lg font-semibold">{selected.name}</h3>
//                             <div>
//                                 <button
//                                     ref={closeBtnRef}
//                                     className="bg-transparent border-0 text-slate-700 font-bold px-2 py-2 rounded-md cursor-pointer"
//                                     onClick={() => setSelected(null)}
//                                     type="button"
//                                     aria-label="Close details"
//                                 >
//                                     Close
//                                 </button>
//                             </div>
//                         </div>

//                         <div className="text-slate-600 mb-2 font-bold">{selected.meaning}</div>
//                         <div className="text-slate-700 leading-relaxed">{selected.details}</div>

//                         <div className="mt-4 flex gap-2">
//                             <button className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-3 py-2 rounded-md font-semibold text-sm shadow-md border-0 cursor-pointer" onClick={() => {
//                                 const nextIdx = (selected.idx + 1) % count;
//                                 setSelected({ ...items[nextIdx], idx: nextIdx });
//                                 setCurrentIndex(nextIdx);
//                             }} type="button">Next</button>
//                             <button className="bg-transparent text-slate-700 border border-gray-100 px-3 py-2 rounded-md font-semibold text-sm cursor-pointer" onClick={() => {
//                                 const prevIdx = (selected.idx - 1 + count) % count;
//                                 setSelected({ ...items[prevIdx], idx: prevIdx });
//                                 setCurrentIndex(prevIdx);
//                             }} type="button">Previous</button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Card;


// // import React from 'react';

// // const Card = () => {
// //     const [items, setItems] = React.useState([]);
// //     const [loading, setLoading] = React.useState(true);
// //     const [error, setError] = React.useState(null);

// //     // const [currentIndex, setCurrentIndex] = React.useState(0);
// //     const [selected, setSelected] = React.useState(null);

// //     const viewportRef = React.useRef(null);
// //     const cardRef = React.useRef(null);
// //     const closeBtnRef = React.useRef(null);

// //     const cardW = 300;
// //     const gap = 16;
// //     const [step, setStep] = React.useState(cardW + gap);

// //     // Fetch data from API
// //     React.useEffect(() => {
// //         const fetchData = async () => {
// //             try {
// //                 const res = await fetch('https://names-api.vercel.app/api/names');
// //                 if (!res.ok) throw new Error('Failed to fetch names');
// //                 const data = await res.json();
// //                 setItems(data);
// //             } catch (err) {
// //                 setError(err.message);
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchData();
// //     }, []);

// //     // Update step size on resize
// //     React.useEffect(() => {
// //         function updateStep() {
// //             const el = cardRef.current;
// //             if (el) {
// //                 const style = getComputedStyle(el);
// //                 const width = el.getBoundingClientRect().width;
// //                 const gapNum = parseFloat(style.marginRight || gap) || gap;
// //                 setStep(width + gapNum);
// //             } else {
// //                 setStep(cardW + gap);
// //             }
// //         }

// //         updateStep();
// //         window.addEventListener('resize', updateStep);
// //         return () => window.removeEventListener('resize', updateStep);
// //     }, [cardRef]);

// //     const count = Array.isArray(items) ? items.length : 0;


// //     function goNext() {
// //         setCurrentIndex((i) => (i + 1) % count);
// //     }

// //     function goPrev() {
// //         setCurrentIndex((i) => (i - 1 + count) % count);
// //     }

// //     // Auto-scroll
// //     const [isPaused, setIsPaused] = React.useState(false);
// //     const AUTO_MS = 3500;

// //     React.useEffect(() => {
// //         if (selected || isPaused) return;

// //         const id = setInterval(() => {
// //             setCurrentIndex((i) => (i + 1) % count);
// //         }, AUTO_MS);

// //         return () => clearInterval(id);
// //     }, [selected, isPaused, count]);

// //     function handlePointerDown() {
// //         setIsPaused(true);
// //     }

// //     function handlePointerUp() {
// //         setTimeout(() => setIsPaused(false), 150);
// //     }

// //     // Escape to close modal
// //     React.useEffect(() => {
// //         if (!selected) return;

// //         closeBtnRef.current?.focus();

// //         function onKey(e) {
// //             if (e.key === 'Escape') setSelected(null);
// //         }

// //         window.addEventListener('keydown', onKey);
// //         return () => window.removeEventListener('keydown', onKey);
// //     }, [selected]);

// //     // Loading & error states
// //     if (loading) return <div className="text-center py-10 text-white">Loading names...</div>;
// //     if (error) return <div className="text-center py-10 text-red-500">Error: {error}</div>;
// //     if (!items.length) return <div className="text-center py-10 text-white">No names found.</div>;

// //     return (
// //         <div className="flex w-full justify-center bg-yellow-600 py-7 px-4">
// //             <div className="name-slider bg-yellow-600 mx-auto rounded-xl">
// //                 <h2 className="font-extrabold text-2xl text-white underline mb-6">Explore Islamic Names</h2>

// //                 <div
// //                     className="max-w-[1200px] overflow-hidden rounded-[14px] p-10 relative"
// //                     ref={viewportRef}
// //                     onMouseEnter={() => setIsPaused(true)}
// //                     onMouseLeave={() => setIsPaused(false)}
// //                     onFocus={() => setIsPaused(true)}
// //                     onBlur={() => setIsPaused(false)}
// //                     onPointerDown={handlePointerDown}
// //                     onPointerUp={handlePointerUp}
// //                 >
// //                     {/* Previous Button */}
// //                     <button
// //                         className="hidden lg:flex font-bold text-2xl pl-6 pr-4 absolute top-1/2 left-[-18px] -translate-y-1/2 bg-yellow-700 text-white rounded-lg w-11 h-12 items-center justify-center cursor-pointer active:scale-95 z-20"
// //                         aria-label="Previous"
// //                         onClick={goPrev}
// //                         title="Previous"
// //                         type="button"
// //                     >
// //                         ‹
// //                     </button>

// //                     {/* Cards Carousel */}
// //                     <div
// //                         className="flex gap-4 items-stretch w-full transition-transform duration-500 ease-in-out will-change-transform"
// //                         style={{ transform: `translateX(-${currentIndex * step}px)` }}
// //                         aria-hidden={!!selected}
// //                     >
// //                         {items.map((it, idx) => (
// //                             <div
// //                                 className="w-[220px] min-w-[220px] sm:w-[260px] sm:min-w-[260px] md:w-[300px] md:min-w-[300px] bg-white rounded-xl p-4 shadow-md border border-gray-100 transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl flex flex-col h-60"
// //                                 key={idx}
// //                                 ref={idx === 0 ? cardRef : null}
// //                                 role="group"
// //                                 aria-roledescription="card"
// //                                 aria-label={`${it.name} card`}
// //                             >
// //                                 <div className="flex justify-between items-baseline gap-3">
// //                                     <div>
// //                                         <div className="text-lg font-extrabold text-slate-900 mb-1.5">{it.name}</div>
// //                                         <div className="text-sm text-slate-600 mb-3">{it.meaning}</div>
// //                                     </div>
// //                                     <div className="text-xs text-slate-400 font-extrabold">{idx + 1}/{count}</div>
// //                                 </div>

// //                                 <div className="text-sm text-slate-700 mt-2.5 leading-tight">
// //                                     {it.details.slice(0, 110)}{it.details.length > 110 ? '…' : ''}
// //                                 </div>

// //                                 <div className="flex gap-2.5 items-center mt-auto">
// //                                     <button
// //                                         className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-3 py-2 rounded-md font-semibold text-sm shadow-md border-0 cursor-pointer"
// //                                         onClick={() => {
// //                                             setSelected({ ...it, idx });
// //                                             setCurrentIndex(idx);
// //                                         }}
// //                                         aria-label={`More details about ${it.name}`}
// //                                         type="button"
// //                                     >
// //                                         More details
// //                                     </button>
// //                                     <button
// //                                         className="bg-transparent text-slate-700 border border-gray-100 px-3 py-2 rounded-md font-semibold text-sm cursor-pointer"
// //                                         onClick={(e) => {
// //                                             e.preventDefault();
// //                                             window.alert(`${it.name}: ${it.meaning}`);
// //                                         }}
// //                                         type="button"
// //                                     >
// //                                         Quick
// //                                     </button>
// //                                 </div>
// //                             </div>
// //                         ))}
// //                     </div>

// //                     {/* Next Button */}
// //                     <button
// //                         className="hidden lg:flex font-bold text-2xl pl-4 pr-6 absolute top-1/2 right-[-18px] -translate-y-1/2 rounded-lg bg-yellow-700 text-white w-11 h-12 items-center justify-center cursor-pointer active:scale-95"
// //                         aria-label="Next"
// //                         onClick={goNext}
// //                         title="Next"
// //                         type="button"
// //                     >
// //                         ›
// //                     </button>
// //                 </div>
// //             </div>

// //             {/* Details Overlay */}
// //             {selected && (
// //                 <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50 p-6" role="dialog" aria-modal="true" aria-label={`Details for ${selected.name}`}>
// //                     <div className="w-full max-w-[720px] bg-white rounded-xl p-5 shadow-2xl">
// //                         <div className="flex justify-between items-center mb-2">
// //                             <h3 className="m-0 text-lg font-semibold">{selected.name}</h3>
// //                             <div>
// //                                 <button
// //                                     ref={closeBtnRef}
// //                                     className="bg-transparent border-0 text-slate-700 font-bold px-2 py-2 rounded-md cursor-pointer"
// //                                     onClick={() => setSelected(null)}
// //                                     type="button"
// //                                     aria-label="Close details"
// //                                 >
// //                                     Close
// //                                 </button>
// //                             </div>
// //                         </div>

// //                         <div className="text-slate-600 mb-2 font-bold">{selected.meaning}</div>
// //                         <div className="text-slate-700 leading-relaxed">{selected.details}</div>

// //                         <div className="mt-4 flex gap-2">
// //                             <button
// //                                 className="bg-gradient-to-r from-blue-600 to-purple-700 text-white px-3 py-2 rounded-md font-semibold text-sm shadow-md border-0 cursor-pointer"
// //                                 onClick={() => {
// //                                     const nextIdx = (selected.idx + 1) % count;
// //                                     setSelected({ ...items[nextIdx], idx: nextIdx });
// //                                     setCurrentIndex(nextIdx);
// //                                 }}
// //                                 type="button"
// //                             >
// //                                 Next
// //                             </button>
// //                             <button
// //                                 className="bg-transparent text-slate-700 border border-gray-100 px-3 py-2 rounded-md font-semibold text-sm cursor-pointer"
// //                                 onClick={() => {
// //                                     const prevIdx = (selected.idx - 1 + count) % count;
// //                                     setSelected({ ...items[prevIdx], idx: prevIdx });
// //                                     setCurrentIndex(prevIdx);
// //                                 }}
// //                                 type="button"
// //                             >
// //                                 Previous
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default Card;

