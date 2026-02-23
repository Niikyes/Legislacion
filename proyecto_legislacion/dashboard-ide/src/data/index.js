import data2020 from './data2020.json';
import data2021 from './data2021.json';
import data2022 from './data2022.json';
import data2023 from './data2023.json';
import data2024 from './data2024.json';
import data2025 from './data2025.json';



// Función para crear una plantilla vacía para los años que aún no tienen datos
const createEmptyData = (year) => ({
    year: year,
    finalScore: 0.0,
    dimensions: [
        { id: "GOV", name: "Gobierno Digital", score: 0, weight: 30, description: "Trámites en línea y servicios públicos" },
        { id: "ACC", name: "Acceso e Infra.", score: 0, weight: 20, description: "Hogares conectados y uso de smartphones" },
        { id: "ECO", name: "Economía Digital", score: 0, weight: 25, description: "Impacto en el PIB (Exportaciones, VAB, IED)" },
        { id: "PAY", name: "Pagos Digitales", score: 0, weight: 25, description: "Transacciones electrónicas vs. Efectivo" }
    ]
});

// Exportamos un objeto con todos los años listos para usarse
export const allYearsData = {
    2020: data2020,
    2021: data2021,
    2022: data2022,
    2023: data2023,
    2024: data2024,
    2025: data2025,
};

// Exportamos la lista de años para los botones
export const availableYears = [2020, 2021, 2022, 2023, 2024, 2025];