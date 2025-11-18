import React, { useState, useEffect, useRef } from 'react';

const Box = ({ title, type, properties = [], methods = [], style }: { title: string, type: string, properties?: string[], methods?: string[], style?: React.CSSProperties }) => (
    <div className="absolute p-3 bg-slate-700 rounded-lg border border-sky-500 shadow-lg text-sm w-52" style={style}>
        <div className="text-center">
            <p className="text-xs text-sky-400" dangerouslySetInnerHTML={{__html: type}} />
            <h4 className="font-bold text-white">{title}</h4>
        </div>
        
        {properties.length > 0 && (
             <>
                <hr className="my-2 border-slate-600" />
                <ul className="text-xs text-slate-300 space-y-1 font-mono text-left">
                    {properties.map((prop, i) => <li key={i}><code className="bg-slate-800 px-1 rounded">{prop}</code></li>)}
                </ul>
            </>
        )}
        
        {methods.length > 0 && (
            <>
                <hr className="my-2 border-slate-600" />
                <ul className="text-xs text-slate-300 space-y-1 font-mono text-left">
                    {methods.map((method, i) => <li key={i}><code className="bg-slate-800 px-1 rounded">{method}</code></li>)}
                </ul>
            </>
        )}
    </div>
);

const Text = ({ children, style }: { children: React.ReactNode, style?: React.CSSProperties }) => (
    <div className="absolute text-slate-400 text-xs font-sans" style={style}>
        {children}
    </div>
);

const ClassDiagram = () => {
    const [isVisible, setIsVisible] = useState(false);
    const diagramRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        const currentRef = diagramRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    const lineClass = `line-path ${isVisible ? 'draw' : ''}`;
    const lineStyle = { transitionDelay: isVisible ? '0.5s' : '0s' };
    const aggregationLineStyle1 = { transitionDelay: isVisible ? '1s' : '0s' };
    const aggregationLineStyle2 = { transitionDelay: isVisible ? '1.2s' : '0s' };
    const associationLineStyle1 = { transitionDelay: isVisible ? '1.4s' : '0s' };
    const associationLineStyle2 = { transitionDelay: isVisible ? '1.6s' : '0s' };

    return (
        <div className="bg-slate-800 rounded-b-xl shadow-lg overflow-hidden" ref={diagramRef}>
             <div className="p-5 flex items-center space-x-4 bg-slate-900">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
                <h3 className="text-2xl font-bold text-white">Diagrama de Clases (Estructura)</h3>
            </div>
            <div className="p-6 relative h-[580px]">
                 <svg className="absolute top-0 left-0 w-full h-full" aria-hidden="true">
                    <defs>
                        <marker id="arrow-implement" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="none" stroke="#0ea5e9" />
                        </marker>
                        <marker id="arrow-association" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                             <path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="#0ea5e9" strokeWidth="1.5" />
                        </marker>
                         <symbol id="diamond-hollow" viewBox="0 0 20 20">
                            <path d="M 10 0 L 20 10 L 10 20 L 0 10 Z" fill="#1e293b" stroke="#0ea5e9" strokeWidth="2"/>
                        </symbol>
                    </defs>

                    {/* ConcreteMediator -> Mediator (Implements) */}
                    <line x1="50%" y1="38%" x2="50%" y2="19%" stroke="#0ea5e9" strokeWidth="2.5" strokeDasharray="5,5" markerEnd="url(#arrow-implement)" className={lineClass} style={lineStyle}/>

                    {/* Colleagues -> Mediator (Association) */}
                     <path d="M 25% 80% V 35% H 45% V 19%" stroke="#0ea5e9" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-association)" className={lineClass} style={associationLineStyle1}/>
                     <path d="M 75% 80% V 35% H 55% V 19%" stroke="#0ea5e9" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-association)" className={lineClass} style={associationLineStyle2}/>

                    {/* ConcreteMediator -> Colleagues (Aggregation) */}
                    <line x1="50%" y1="63%" x2="25%" y2="80%" stroke="#0ea5e9" strokeWidth="2.5" className={lineClass} style={aggregationLineStyle1}/>
                    <line x1="50%" y1="63%" x2="75%" y2="80%" stroke="#0ea5e9" strokeWidth="2.5" className={lineClass} style={aggregationLineStyle2}/>
                    <use href="#diamond-hollow" x="48.5%" y="61%" width="12" height="12"/>

                 </svg>

                <Box 
                    title="Mediator" 
                    type="&lt;&lt;Interface&gt;&gt;" 
                    methods={["+ notify(sender, event)"]}
                    style={{ top: '5%', left: '50%', transform: 'translateX(-50%)' }}
                />
                
                <Text style={{ top: '25%', left: '51%', transform: 'translateX(-50%)', writingMode: 'vertical-rl' }}>[implementa]</Text>

                <Box 
                    title="ConcreteMediator" 
                    type="Clase" 
                    properties={["- colleagueA: ColleagueA", "- colleagueB: ColleagueB"]}
                    methods={["+ notify(sender, event)"]}
                    style={{ top: '42%', left: '50%', transform: 'translateX(-50%)' }}
                />
                
                <Text style={{ top: '65.5%', left: '50%', transform: 'translateX(-50%)' }}>[agrega]</Text>
                
                <Text style={{ top: '50%', left: '30%' }}>[tiene referencia a]</Text>
                <Text style={{ top: '50%', left: '70%', transform: 'translateX(-100%)' }}>[tiene referencia a]</Text>

                <Box 
                    title="ConcreteColleagueA" 
                    type="Componente" 
                    properties={["+ mediator: Mediator"]}
                    methods={["+ operationA()"]}
                    style={{ top: '80%', left: '25%', transform: 'translateX(-50%)' }}
                />

                <Box 
                    title="ConcreteColleagueB" 
                    type="Componente" 
                    properties={["+ mediator: Mediator"]}
                    methods={["+ operationB()"]}
                    style={{ top: '80%', left: '75%', transform: 'translateX(-50%)' }}
                />
            </div>
             <div className="p-6 pt-4 text-sm text-slate-400 font-sans text-left space-y-3">
                <h5 className="text-base font-bold text-white text-center mb-4">Entendiendo las Relaciones</h5>
                <div>
                    <p className="font-semibold text-sky-400 flex items-center">1. Implementación 
                        <svg viewBox="0 0 40 10" className="inline-block h-3 w-10 align-middle mx-1"><path d="M0 5 L40 5" stroke="currentColor" strokeWidth="2" strokeDasharray="4,4"></path><path d="M32 0 L40 5 L32 10" fill="none" stroke="currentColor"></path></svg>
                        :
                    </p>
                    <p className="pl-4 text-xs">El <code className="text-white bg-slate-700 px-1 rounded">ConcreteMediator</code> implementa la interfaz <code className="text-white bg-slate-700 px-1 rounded">Mediator</code>. Esto obliga al mediador concreto a seguir un contrato, permitiendo que los componentes dependan de una abstracción.</p>
                </div>
                 <div>
                    <p className="font-semibold text-sky-400 flex items-center">2. Asociación
                        <svg viewBox="0 0 40 10" className="inline-block h-3 w-10 align-middle mx-1"><path d="M0 5 L40 5" stroke="currentColor" strokeWidth="2"></path><path d="M32 0 L40 5 L32 10" fill="none" stroke="currentColor"></path></svg>
                        :
                    </p>
                    <p className="pl-4 text-xs">Cada <code className="text-white bg-slate-700 px-1 rounded">Colleague</code> tiene una referencia a la interfaz del <code className="text-white bg-slate-700 px-1 rounded">Mediator</code>. Así es como un componente notifica al sistema sin conocer a los demás componentes.</p>
                </div>
                 <div>
                    <p className="font-semibold text-sky-400 flex items-center">3. Agregación
                        <svg viewBox="0 0 40 10" className="inline-block h-3 w-10 align-middle mx-1"><path d="M10 0 L20 5 L10 10 L0 5 Z" fill="#1e293b" stroke="currentColor" strokeWidth="1.5"></path><path d="M18 5 L40 5" stroke="currentColor" strokeWidth="2"></path></svg>
                        :
                    </p>
                    <p className="pl-4 text-xs">El <code className="text-white bg-slate-700 px-1 rounded">ConcreteMediator</code> "contiene" o gestiona las referencias a todos los <code className="text-white bg-slate-700 px-1 rounded">Colleagues</code>. Esto le permite saber a quién reenviar las notificaciones que recibe.</p>
                </div>
            </div>
        </div>
    );
};

export default ClassDiagram;