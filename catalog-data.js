// Catalog Data - AutoParts Polonne
// ПРОСТАЯ СТРУКТУРА: Категорія → Товари (БЕЗ марок/моделей)

const catalogData = {
    filters: {
        name: "Фільтри",
        icon: "🧯",
        products: [
            { name: "Повітряний фільтр оригінальний", code: "AIR-001", price: "120 грн", availability: "in_stock", icon: "🌬️" },
            { name: "Повітряний фільтр спортивний", code: "AIR-002", price: "280 грн", availability: "in_stock", icon: "🌬️" },
            { name: "Повітряний фільтр нульового опору", code: "AIR-003", price: "450 грн", availability: "order", icon: "🌬️" },
            { name: "Паливний фільтр оригінальний", code: "FUEL-001", price: "250 грн", availability: "in_stock", icon: "⛽" },
            { name: "Паливний фільтр аналог", code: "FUEL-002", price: "180 грн", availability: "in_stock", icon: "⛽" },
            { name: "Масляний фільтр оригінальний", code: "OIL-001", price: "180 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Масляний фільтр спортивний", code: "OIL-002", price: "320 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Салонний фільтр вугільний оригінальний", code: "CABIN-001", price: "300 грн", availability: "order", icon: "🪟" },
            { name: "Салонний фільтр паперовий", code: "CABIN-002", price: "180 грн", availability: "in_stock", icon: "🪟" }
        ]
    },

    brakes: {
        name: "Гальмівна система",
        icon: "🛞",
        products: [
            { name: "Передні гальмівні колодки оригінальні", code: "BR-FRONT-001", price: "450 грн", availability: "in_stock", icon: "🛑" },
            { name: "Передні гальмівні колодки аналог", code: "BR-FRONT-002", price: "320 грн", availability: "in_stock", icon: "🛑" },
            { name: "Задні гальмівні колодки оригінальні", code: "BR-REAR-001", price: "380 грн", availability: "in_stock", icon: "🛑" },
            { name: "Задні гальмівні колодки аналог", code: "BR-REAR-002", price: "280 грн", availability: "in_stock", icon: "🛑" },
            { name: "Передні диски гальмівні", code: "BR-DISC-F", price: "850 грн", availability: "order", icon: "💿" },
            { name: "Задні диски гальмівні", code: "BR-DISC-R", price: "720 грн", availability: "in_stock", icon: "💿" },
            { name: "Гальмівна рідина Dot 4", code: "BR-FLUID-DOT4", price: "180 грн", availability: "in_stock", icon: "🧴" },
            { name: "Трос ручника", code: "BR-CABLE", price: "320 грн", availability: "order", icon: "🔗" }
        ]
    },

    suspension: {
        name: "Підвіска",
        icon: "🌀",
        products: [
            { name: "Амортизатор передній", code: "SUS-AMORT-F", price: "950 грн", availability: "in_stock", icon: "🔧" },
            { name: "Амортизатор задній", code: "SUS-AMORT-R", price: "890 грн", availability: "order", icon: "🔧" },
            { name: "Опора амортизатора передня", code: "SUS-SUPP-F", price: "280 грн", availability: "in_stock", icon: "⚙️" },
            { name: "Опора амортизатора задня", code: "SUS-SUPP-R", price: "260 грн", availability: "in_stock", icon: "⚙️" },
            { name: "Сайлентблоки (комплект)", code: "SUS-SILENT", price: "620 грн", availability: "in_stock", icon: "🔩" },
            { name: "Важелі (комплект)", code: "SUS-LEVER", price: "420 грн", availability: "order", icon: "🔧" }
        ]
    },

    engine: {
        name: "Двигун",
        icon: "🛠",
        products: [
            { name: "Ремінь ГРМ", code: "ENG-BELT", price: "680 грн", availability: "in_stock", icon: "🔄" },
            { name: "Роликовий натяжитель", code: "ENG-ROLLER", price: "450 грн", availability: "in_stock", icon: "🔧" },
            { name: "Водяна помпа", code: "ENG-PUMP", price: "890 грн", availability: "order", icon: "💧" },
            { name: "Прокладка головки блоку", code: "ENG-GASKET", price: "380 грн", availability: "in_stock", icon: "📋" },
            { name: "Термостат", code: "ENG-THERMO", price: "420 грн", availability: "in_stock", icon: "🌡️" },
            { name: "Масляна кришка", code: "ENG-CAP", price: "150 грн", availability: "in_stock", icon: "🔩" },
            { name: "Клапан (шт.)", code: "ENG-VALVE", price: "280 грн", availability: "order", icon: "🔧" }
        ]
    },

    lighting: {
        name: "Освітлення",
        icon: "🚦",
        products: [
            { name: "Лампа H7 (55W)", code: "LIGHT-H7", price: "120 грн", availability: "in_stock", icon: "💡" },
            { name: "Лампа H1 (55W)", code: "LIGHT-H1", price: "110 грн", availability: "in_stock", icon: "💡" },
            { name: "Лампа H3 (55W)", code: "LIGHT-H3", price: "115 грн", availability: "in_stock", icon: "💡" },
            { name: "Лампа D2S (ксенон)", code: "LIGHT-D2S", price: "1200 грн", availability: "order", icon: "✨" },
            { name: "Лампа LED (3000K)", code: "LIGHT-LED", price: "450 грн", availability: "in_stock", icon: "💡" },
            { name: "Комплект передніх ламп", code: "LIGHT-SET-F", price: "280 грн", availability: "in_stock", icon: "📦" }
        ]
    },

    electrical: {
        name: "Електрика",
        icon: "🔋",
        products: [
            { name: "Генератор", code: "ELEC-GEN", price: "2800 грн", availability: "order", icon: "⚡" },
            { name: "Стартер", code: "ELEC-START", price: "2400 грн", availability: "in_stock", icon: "🔌" },
            { name: "Акумулятор (60Ah)", code: "ELEC-BATT-60", price: "1800 грн", availability: "in_stock", icon: "🔋" },
            { name: "Акумулятор (75Ah)", code: "ELEC-BATT-75", price: "2200 грн", availability: "in_stock", icon: "🔋" },
            { name: "Датчик ABS", code: "ELEC-ABS", price: "680 грн", availability: "order", icon: "📡" },
            { name: "Датчик температури", code: "ELEC-TEMP", price: "420 грн", availability: "in_stock", icon: "🌡️" },
            { name: "Реле стартера", code: "ELEC-RELAY", price: "280 грн", availability: "in_stock", icon: "🔌" },
            { name: "Свічки запалення (комплект 4шт)", code: "ELEC-SPARK", price: "320 грн", availability: "in_stock", icon: "✨" }
        ]
    },

    body: {
        name: "Кузов",
        icon: "🚗",
        products: [
            { name: "Дзеркало зовнішнє (ліве)", code: "BODY-MIRROR-L", price: "1200 грн", availability: "order", icon: "🪞" },
            { name: "Дзеркало зовнішнє (праве)", code: "BODY-MIRROR-R", price: "1200 грн", availability: "order", icon: "🪞" },
            { name: "Скло передньої двері", code: "BODY-GLASS-FD", price: "950 грн", availability: "order", icon: "🪟" },
            { name: "Бампер передній", code: "BODY-BUMPER-F", price: "2800 грн", availability: "order", icon: "🚗" },
            { name: "Бампер задній", code: "BODY-BUMPER-R", price: "2600 грн", availability: "order", icon: "🚗" },
            { name: "Крило передній", code: "BODY-WING-F", price: "1500 грн", availability: "order", icon: "🔧" },
            { name: "Крило задній", code: "BODY-WING-R", price: "1400 грн", availability: "order", icon: "🔧" }
        ]
    },

    oils: {
        name: "Мастила та рідини",
        icon: "⚙",
        products: [
            { name: "Масло моторне 5W-40 (1L)", code: "OIL-MOTOR-1L", price: "280 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Масло моторне 5W-40 (5L)", code: "OIL-MOTOR-5L", price: "1200 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Масло моторне 10W-40 (5L)", code: "OIL-MOTOR-10W40", price: "1100 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Масло трансмісійне ATF", code: "OIL-ATF", price: "850 грн", availability: "in_stock", icon: "🛢️" },
            { name: "Охолоджуюча рідина (1L)", code: "OIL-COOL-1L", price: "180 грн", availability: "in_stock", icon: "🧊" },
            { name: "Гальмівна рідина Dot 4", code: "OIL-BRAKE-DOT4", price: "220 грн", availability: "in_stock", icon: "🧴" },
            { name: "Рідина омивача (-20°С)", code: "OIL-WASH-WINTER", price: "90 грн", availability: "in_stock", icon: "💧" }
        ]
    }
};

// Export for use in catalog.js
window.catalogData = catalogData;
