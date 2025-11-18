import React from 'react';

const Header = () => (
    <header className="text-center mb-12 no-print">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            Patrón de Diseño: <span className="text-sky-600">Mediator</span>
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600">
            Un patrón de diseño comportamental que reduce el acoplamiento entre objetos al centralizar su comunicación a través de un único mediador.
        </p>
    </header>
);

export default Header;