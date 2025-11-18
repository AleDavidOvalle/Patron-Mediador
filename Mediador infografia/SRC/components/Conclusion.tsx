import React from 'react';

const Conclusion = () => (
     <div className="mt-12 bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-5 flex items-center space-x-4 bg-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            <h3 className="text-2xl font-bold text-white">Conclusión y Cuándo Usarlo</h3>
        </div>
        <div className="p-6 text-slate-700 space-y-4">
            <p>El patrón <strong>Mediator</strong> es una herramienta poderosa para gestionar interacciones complejas en un sistema. Al promover un bajo acoplamiento, hace que el código sea más limpio, flexible y fácil de mantener.</p>
            <p className="font-semibold">Úsalo cuando:</p>
            <ul className="list-disc list-inside space-y-2">
                <li>Un conjunto de objetos se comunican de maneras bien definidas pero complejas.</li>
                <li>Quieres reutilizar un objeto, pero depende de muchos otros objetos y su personalización es difícil.</li>
                <li>Necesitas centralizar la lógica de control que está dispersa entre varias clases.</li>
                <li>Los ejemplos comunes incluyen la coordinación de componentes de GUI, sistemas de mensajería y la gestión de permisos complejos.</li>
            </ul>
        </div>
    </div>
);

export default Conclusion;