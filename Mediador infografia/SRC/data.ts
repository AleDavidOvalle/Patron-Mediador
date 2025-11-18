import React from 'react';

export const objectives = [
    {
        point: "Centralizar la comunicación compleja en un solo objeto (el mediador).",
        explanation: "En lugar de que cada componente hable directamente con los demás, toda la comunicación fluye a través de un punto central. Esto simplifica drásticamente las conexiones del sistema."
    },
    {
        point: "Reducir el acoplamiento directo y las dependencias entre componentes.",
        explanation: "Los componentes ya no necesitan conocer la existencia de otros componentes. Solo necesitan conocer al mediador. Si un componente cambia, los demás no se ven afectados."
    },
    {
        point: "Facilitar la modificación y reutilización de componentes individuales.",
        explanation: "Al no tener dependencias directas, un componente puede ser extraído y reutilizado en otro sistema con un mediador diferente, sin necesidad de reescribir su lógica interna."
    },
    {
        point: "Simplificar el mantenimiento al tener una única fuente de verdad para la interacción.",
        explanation: "Si necesitas cambiar cómo interactúan dos componentes, solo tienes que modificar la lógica dentro del mediador, en lugar de buscar y cambiar el código en múltiples clases."
    }
];

export const problems = [
    {
        point: "Comunicación caótica 'todos con todos' (acoplamiento de malla).",
        explanation: "Conocido como 'espagueti de dependencias'. En un sistema con N componentes, pueden llegar a existir N*(N-1)/2 conexiones, lo que se vuelve inmanejable rápidamente."
    },
    {
        point: "Clases con demasiadas referencias a otras clases.",
        explanation: "Los constructores y propiedades de las clases se llenan de referencias a otros objetos, haciendo que su inicialización y prueba sean complicadas y frágiles."
    },
    {
        point: "Dificultad para cambiar el sistema, ya que los cambios se propagan en cascada.",
        explanation: "Si modificas la interfaz de un componente, tienes que actualizar todos los demás componentes que lo usan. Un pequeño cambio puede requerir una gran cantidad de trabajo."
    },
    {
        point: "Violación del Principio de Responsabilidad Única (SRP).",
        explanation: "Los componentes no solo se encargan de su propia lógica, sino también de la lógica de comunicación con otros, mezclando responsabilidades y aumentando su complejidad."
    }
];

export const benefits = [
    {
        point: "Desacopla los componentes (Colleagues).",
        explanation: "Este es el beneficio principal. Los componentes operan de forma independiente, lo que los hace más robustos y fáciles de probar de forma aislada."
    },
    {
        point: "Centraliza la lógica de interacción, haciéndola más fácil de entender y mantener.",
        explanation: "La 'coreografía' de las interacciones del sistema está en un solo lugar (el mediador), lo que facilita la comprensión del flujo general y la depuración de errores."
    },
    {
        point: "Promueve la reutilización de componentes individuales.",
        explanation: "Componentes como botones, listas o campos de texto pueden ser reutilizados en diferentes contextos porque no están atados a otros componentes específicos, solo al concepto de un mediador."
    },
    {
        point: "Simplifica la adición o eliminación de componentes del sistema.",
        explanation: "Para añadir un nuevo componente, solo necesitas registrarlo en el mediador. Para quitarlo, solo lo eliminas. No hay que modificar el resto de componentes existentes."
    }
];

export const challenges = [
    {
        point: "El Mediador puede convertirse en un objeto monolítico y complejo (God Object).",
        explanation: "El riesgo más grande es que toda la lógica de interacción se acumule en el mediador, convirtiéndolo en una clase masiva y difícil de mantener que lo sabe y lo hace todo."
    },
    {
        point: "Puede ocultar la verdadera complejidad de las interacciones entre componentes.",
        explanation: "Al abstraer las conexiones, un desarrollador nuevo podría no darse cuenta de lo complejas que son realmente las interacciones, lo que puede llevar a decisiones de diseño subóptimas."
    },
    {
        point: "Puede convertirse en un cuello de botella de rendimiento.",
        explanation: "Dado que toda la comunicación pasa por un único punto, si el mediador realiza operaciones costosas, puede ralentizar todo el sistema. Es crucial que sea eficiente."
    },
    {
        point: "Añade una capa de indirección que puede dificultar el seguimiento del flujo de control.",
        explanation: "Depurar el flujo de un evento puede ser más difícil, ya que tienes que pasar del componente al mediador y luego del mediador a los componentes de destino, en lugar de un salto directo."
    }
];