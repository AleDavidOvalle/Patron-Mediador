import React from 'react';

const DiagramBox = ({ title, style }: { title: string, style: React.CSSProperties }) => (
    <div 
        className="absolute w-24 h-12 bg-white rounded-lg shadow-md flex items-center justify-center text-center text-sm font-semibold text-slate-700 border-2 border-slate-300"
        style={style}
    >
        {title}
    </div>
);

const MediatorBox = ({ title, style }: { title: string, style: React.CSSProperties }) => (
    <div 
        className="absolute w-28 h-14 bg-sky-500 rounded-lg shadow-lg flex items-center justify-center text-center text-sm font-bold text-white"
        style={style}
    >
        {title}
    </div>
);

const AnimatedLine = ({ delay, ...props }: { delay: string, [key: string]: any }) => (
    <line 
        className={'animated-line'} 
        style={{ animationDelay: delay }}
        {...props} 
    />
);

const CommunicationDiagrams = () => {
    const withoutMediatorLines = [
        { x1: "25%", y1: "20%", x2: "75%", y2: "20%", delay: "0s" },
        { x1: "25%", y1: "20%", x2: "25%", y2: "80%", delay: "0.1s" },
        { x1: "25%", y1: "20%", x2: "75%", y2: "80%", delay: "0.2s" },
        { x1: "75%", y1: "20%", x2: "75%", y2: "80%", delay: "0.3s" },
        { x1: "75%", y1: "20%", x2: "25%", y2: "80%", delay: "0.4s" },
        { x1: "25%", y1: "80%", x2: "75%", y2: "80%", delay: "0.5s" },
    ];

    const withMediatorLines = [
        { x1: "25%", y1: "20%", x2: "50%", y2: "50%", delay: "0s" },
        { x1: "75%", y1: "20%", x2: "50%", y2: "50%", delay: "0.2s" },
        { x1: "25%", y1: "80%", x2: "50%", y2: "50%", delay: "0.4s" },
        { x1: "75%", y1: "80%", x2: "50%", y2: "50%", delay: "0.6s" },
    ];


    return (
        <section className="mt-16 no-print">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-center mb-10">
                El Problema vs. La Solución
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Diagrama Sin Mediador */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="p-5 flex items-center space-x-4 bg-rose-600">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                        <h3 className="text-2xl font-bold text-white">Sin Mediador: Acoplamiento Fuerte</h3>
                    </div>
                    <div className="p-6 relative h-80 bg-rose-50">
                        <svg className="absolute top-0 left-0 w-full h-full" aria-hidden="true">
                            {withoutMediatorLines.map((line, index) => (
                                <AnimatedLine 
                                    key={index}
                                    delay={line.delay}
                                    x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} 
                                    stroke="#e11d48" strokeWidth="1.5" strokeDasharray="4" 
                                />
                            ))}
                        </svg>
                        <DiagramBox title="Componente A" style={{ top: '10%', left: '15%' }} />
                        <DiagramBox title="Componente B" style={{ top: '10%', left: '65%' }} />
                        <DiagramBox title="Componente C" style={{ top: '70%', left: '15%' }} />
                        <DiagramBox title="Componente D" style={{ top: '70%', left: '65%' }} />
                    </div>
                    <div className="p-4 bg-white text-center text-sm text-rose-800">
                        <p>Los componentes se comunican directamente, creando una red de dependencias compleja y difícil de mantener.</p>
                    </div>
                </div>

                {/* Diagrama Con Mediador */}
                 <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="p-5 flex items-center space-x-4 bg-sky-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                        <h3 className="text-2xl font-bold text-white">Con Mediador: Acoplamiento Débil</h3>
                    </div>
                    <div className="p-6 relative h-80 bg-sky-50">
                         <svg className="absolute top-0 left-0 w-full h-full" aria-hidden="true">
                            {withMediatorLines.map((line, index) => (
                                <AnimatedLine 
                                    key={index}
                                    delay={line.delay}
                                    x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} 
                                    stroke="#0284c7" strokeWidth="2"
                                />
                            ))}
                        </svg>
                        <DiagramBox title="Componente A" style={{ top: '10%', left: '15%' }} />
                        <DiagramBox title="Componente B" style={{ top: '10%', left: '65%' }} />
                        <MediatorBox title="Mediador" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                        <DiagramBox title="Componente C" style={{ top: '70%', left: '15%' }} />
                        <DiagramBox title="Componente D" style={{ top: '70%', left: '65%' }} />
                    </div>
                    <div className="p-4 bg-white text-center text-sm text-sky-800">
                        <p>Toda la comunicación pasa a través del Mediador, desacoplando los componentes entre sí.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommunicationDiagrams;