import React from 'react';

const AnalogyCard = () => (
     <div className="mt-12 bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-5 flex items-center space-x-4 bg-indigo-600">
            <div className="flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
            </div>
            <h3 className="text-2xl font-bold text-white">Analogía: Torre de Control Aéreo</h3>
        </div>
        <div className="p-6 text-slate-700 space-y-4">
            <p>Imagina un aeropuerto concurrido. Sin una torre de control (Mediador), los pilotos (Componentes) tendrían que comunicarse directamente entre sí para coordinar despegues y aterrizajes. Sería un caos absoluto, con un alto riesgo de colisiones.</p>
            <p>La <strong>torre de control</strong> actúa como un mediador. Cada piloto solo necesita comunicarse con la torre. La torre centraliza la información y da instrucciones claras a cada avión, asegurando que operen de forma segura y eficiente sin necesidad de que se conozcan entre ellos.</p>
            <p className="font-semibold">En este ejemplo, el patrón Mediator previene el "caos de comunicación" y permite que el sistema (aeropuerto) escale de manera ordenada.</p>
        </div>
    </div>
);

export default AnalogyCard;