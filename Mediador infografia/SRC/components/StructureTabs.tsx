import React, { useState } from 'react';
import ClassDiagram from './ClassDiagram';
import CodeExample from './CodeExample';

const StructureTabs = () => {
    const [activeTab, setActiveTab] = useState('diagram'); // 'diagram' or 'code'

    return (
        <div className="mt-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight text-center mb-10">
                Estructura e Implementación
            </h2>
            <div className="flex justify-center border-b border-slate-200">
                <button
                    onClick={() => setActiveTab('diagram')}
                    className={`py-3 px-6 text-lg font-semibold transition-colors duration-300 focus:outline-none -mb-px border-b-2 ${
                        activeTab === 'diagram'
                            ? 'border-sky-500 text-sky-600'
                            : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                    }`}
                    aria-pressed={activeTab === 'diagram'}
                >
                    Diagrama de Clases
                </button>
                <button
                    onClick={() => setActiveTab('code')}
                    className={`py-3 px-6 text-lg font-semibold transition-colors duration-300 focus:outline-none -mb-px border-b-2 ${
                        activeTab === 'code'
                            ? 'border-sky-500 text-sky-600'
                            : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                    }`}
                    aria-pressed={activeTab === 'code'}
                >
                    Ejemplo de Código
                </button>
            </div>
            
            <div>
                {activeTab === 'diagram' ? <ClassDiagram /> : <CodeExample />}
            </div>
        </div>
    );
};

export default StructureTabs;