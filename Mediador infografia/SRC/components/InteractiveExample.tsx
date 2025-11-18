import React from 'react';

const ChatBubble = ({ message, sender, isCurrentUser }: { message: string, sender: string, isCurrentUser: boolean }) => (
    <div className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
        {!isCurrentUser && (
            <div className="w-8 h-8 rounded-full bg-slate-300 flex-shrink-0 flex items-center justify-center font-bold text-slate-600 text-sm">
                {sender.charAt(0)}
            </div>
        )}
        <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${isCurrentUser ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-800'}`}>
            {!isCurrentUser && <p className="font-bold text-sky-700 text-sm mb-1">{sender}</p>}
            <p className="text-sm">{message}</p>
        </div>
        {isCurrentUser && (
            <div className="w-8 h-8 rounded-full bg-sky-500 flex-shrink-0 flex items-center justify-center font-bold text-white text-sm">
                A
            </div>
        )}
    </div>
);


const InteractiveExample = () => (
     <div className="mt-12 bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-5 flex items-center space-x-4 bg-violet-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            <h3 className="text-2xl font-bold text-white">Ejemplo Interactivo: Vista del Usuario en un Chat</h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
            {/* Left Column: UI Mockup */}
            <div className="border border-slate-300 rounded-lg p-4 bg-slate-50 flex flex-col">
                 <h4 className="text-lg font-bold text-slate-800 mb-3 text-center">Mockup de la Interfaz</h4>
                 <div className="flex-grow flex flex-col h-[450px] bg-white rounded-md shadow-inner overflow-hidden">
                    <header className="p-3 bg-slate-100 border-b border-slate-200">
                        <p className="font-semibold">Conversación de Equipo</p>
                        <p className="text-xs text-emerald-600 font-bold">● Conectado</p>
                    </header>
                    <main className="flex-1 p-4 space-y-4 overflow-y-auto">
                        <ChatBubble sender="Bob" message="Hola equipo, ¿cómo va todo?" isCurrentUser={false} />
                        <ChatBubble sender="Alice (Tú)" message="¡Hola Bob! Todo bien, trabajando en el nuevo diseño." isCurrentUser={true} />
                        <ChatBubble sender="Charlie" message="Genial, acabo de subir mis últimos commits." isCurrentUser={false} />
                    </main>
                    <footer className="p-3 bg-slate-100 border-t border-slate-200 flex items-center gap-2">
                        <input type="text" placeholder="Escribe un mensaje..." className="flex-1 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:outline-none text-sm" defaultValue="¡Perfecto! Lo reviso ahora."/>
                        <button className="bg-sky-600 text-white font-bold py-2 px-4 rounded-md hover:bg-sky-700 transition-colors text-sm">Enviar</button>
                    </footer>
                 </div>
            </div>

            {/* Right Column: Explanation */}
            <div className="text-slate-700 space-y-4">
                <h4 className="text-lg font-bold text-slate-800">¿Qué hace el Mediador aquí?</h4>
                <p>El usuario solo ve una interfaz de chat simple. No sabe que el patrón <strong>Mediator</strong> está trabajando detrás de escena para que todo funcione sin problemas.</p>
                <ul className="space-y-3">
                    <li className="flex items-start">
                        <span className="text-violet-500 mr-3 mt-1">▶</span>
                        <div><strong>1. Envío de Mensaje:</strong> Cuando Alice (el usuario) hace clic en "Enviar", la vista no le habla directamente a Bob o Charlie. Simplemente invoca un método en el mediador: <code>mediator.sendMessage("¡Perfecto!...", alice)</code>.</div>
                    </li>
                     <li className="flex items-start">
                        <span className="text-violet-500 mr-3 mt-1">▶</span>
                        <div><strong>2. Centralización:</strong> El <strong>ChatMediator</strong> recibe el mensaje. Su responsabilidad es saber quién está en la sala de chat.</div>
                    </li>
                     <li className="flex items-start">
                        <span className="text-violet-500 mr-3 mt-1">▶</span>
                        <div><strong>3. Distribución:</strong> El mediador recorre su lista de usuarios y reenvía el mensaje a todos los demás (Bob y Charlie), llamando a su método <code>receiveMessage()</code>. El emisor original (Alice) es excluido.</div>
                    </li>
                     <li className="flex items-start">
                        <span className="text-violet-500 mr-3 mt-1">▶</span>
                        <div><strong>4. Desacoplamiento Total:</strong> Alice no necesita saber si Charlie se conectó o si Bob se fue. Su único punto de contacto es el mediador. Esto hace que añadir o quitar usuarios sea trivial, sin afectar el código de Alice.</div>
                    </li>
                </ul>
                
                <div className="mt-4 pt-4 border-t">
                     <h5 className="font-bold text-center mb-2">Flujo de Comunicación Simplificado</h5>
                     <div className="text-center font-mono text-sm bg-slate-100 p-3 rounded-md">
                         <span className="font-bold text-sky-600">[Alice.send()]</span>
                         <span className="text-slate-500"> → </span>
                         <span className="font-bold text-violet-600">[ChatMediator]</span>
                         <span className="text-slate-500"> → </span>
                         <span className="font-bold text-emerald-600">[Bob.receive(), Charlie.receive()]</span>
                     </div>
                </div>

            </div>
        </div>
    </div>
);

export default InteractiveExample;