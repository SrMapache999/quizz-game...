// Base de datos de preguntas para el Quiz Game
const questionsDatabase = {
    general: [
        {
            question: "¿Cuál es el río más largo del mundo?",
            options: ["Nilo", "Amazonas", "Yangtsé", "Misisipi"],
            correct: 1,
            explanation: "El río Amazonas es el más largo del mundo con aproximadamente 7,062 km."
        },
        {
            question: "¿En qué año llegó el hombre a la luna?",
            options: ["1965", "1969", "1972", "1975"],
            correct: 1,
            explanation: "El Apollo 11 llegó a la luna el 20 de julio de 1969."
        },
        {
            question: "¿Cuál es el océano más grande del mundo?",
            options: ["Atlántico", "Índico", "Pacífico", "Ártico"],
            correct: 2,
            explanation: "El océano Pacífico es el más grande, cubre about 46% de la superficie acuática de la Tierra."
        },
        {
            question: "¿Qué país tiene forma de bota?",
            options: ["España", "Italia", "Francia", "Grecia"],
            correct: 1,
            explanation: "Italia es conocida por su forma de bota en el mapa."
        },
        {
            question: "¿Cuál es el animal más rápido del mundo?",
            options: ["Leopardo", "Guepardo", "Águila", "León"],
            correct: 1,
            explanation: "El guepardo puede alcanzar velocidades de hasta 120 km/h."
        }
    ],
    
    tech: [
        {
            question: "¿Qué lenguaje de programación se usa principalmente para desarrollo web frontend?",
            options: ["Python", "Java", "JavaScript", "C++"],
            correct: 2,
            explanation: "JavaScript es el lenguaje principal para desarrollo web frontend."
        },
        {
            question: "¿Qué significa HTML?",
            options: [
                "Hyper Text Markup Language",
                "High Tech Modern Language", 
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"
            ],
            correct: 0,
            explanation: "HTML significa Hyper Text Markup Language."
        },
        {
            question: "¿Qué compañía creó el sistema operativo Windows?",
            options: ["Apple", "Microsoft", "Google", "IBM"],
            correct: 1,
            explanation: "Microsoft creó y desarrolla el sistema operativo Windows."
        },
        {
            question: "¿Qué significa 'CPU'?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Computer Processing Unit"
            ],
            correct: 0,
            explanation: "CPU significa Central Processing Unit (Unidad Central de Procesamiento)."
        },
        {
            question: "¿Qué navegador web desarrolló Google?",
            options: ["Firefox", "Safari", "Chrome", "Edge"],
            correct: 2,
            explanation: "Google desarrolló el navegador Chrome."
        }
    ],
    
    science: [
        {
            question: "¿Cuál es el elemento químico más abundante en el universo?",
            options: ["Oxígeno", "Carbono", "Hierro", "Hidrógeno"],
            correct: 3,
            explanation: "El hidrógeno es el elemento más abundante, constituye about 75% de la masa elemental del universo."
        },
        {
            question: "¿Qué planeta es conocido como el 'planeta rojo'?",
            options: ["Venus", "Marte", "Júpiter", "Saturno"],
            correct: 1,
            explanation: "Marte es conocido como el planeta rojo debido a su color característico."
        },
        {
            question: "¿Cuántos huesos tiene el cuerpo humano adulto?",
            options: ["206", "300", "150", "250"],
            correct: 0,
            explanation: "El cuerpo humano adulto tiene 206 huesos."
        },
        {
            question: "¿Qué gas necesitan las plantas para realizar la fotosíntesis?",
            options: ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Hidrógeno"],
            correct: 2,
            explanation: "Las plantas usan dióxido de carbono para la fotosíntesis."
        },
        {
            question: "¿Qué partícula subatómica tiene carga positiva?",
            options: ["Electrón", "Neutrón", "Protón", "Fotón"],
            correct: 2,
            explanation: "El protón tiene carga positiva, el electrón negativa y el neutrón es neutro."
        }
    ],
    
    entertainment: [
        {
            question: "¿Qué actor interpretó a Iron Man en el UCM?",
            options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
            correct: 1,
            explanation: "Robert Downey Jr. interpretó a Tony Stark/Iron Man en el Universo Cinematográfico de Marvel."
        },
        {
            question: "¿Qué película ganó el Oscar a Mejor Película en 2020?",
            options: ["Parasite", "1917", "Joker", "Once Upon a Time in Hollywood"],
            correct: 0,
            explanation: "'Parasite' hizo historia al ser la primera película no inglesa en ganar el Oscar a Mejor Película."
        },
        {
            question: "¿Qué cantante es conocida como 'La Reina del Pop'?",
            options: ["Beyoncé", "Madonna", "Lady Gaga", "Rihanna"],
            correct: 1,
            explanation: "Madonna es ampliamente reconocida como 'La Reina del Pop'."
        },
        {
            question: "¿En qué serie aparecen 'Jon Snow' y 'Daenerys Targaryen'?",
            options: ["The Walking Dead", "Game of Thrones", "Stranger Things", "The Crown"],
            correct: 1,
            explanation: "Estos personajes son de la serie 'Game of Thrones'."
        },
        {
            question: "¿Qué videojuego presenta a un fontanero llamado Mario?",
            options: ["Zelda", "Sonic", "Super Mario", "Donkey Kong"],
            correct: 2,
            explanation: "Mario es el personaje principal de la serie 'Super Mario' de Nintendo."
        }
    ]
};