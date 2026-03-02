export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "ad4425b3-15e2-4ea2-bb9a-6c6e07f0a40f",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=Despacho+Jurídico+Chable+y+Asociados+Villahermosa",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Villahermosa",
        localAnchor: "Atasta de Serra",
        stats: {
            casesWon: 850,
            experienceYears: 15,
            recoveredAmount: "10.2" // In millions
        },
        hero: {
            headline: "Justicia con Estrategia",
            subheadline: "Expertos en Litigio Civil, Familiar, Mercantil y Laboral en Villahermosa.",
            cta: "Agendar Asesoría",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
        },
        features: {
            title: "Áreas de Práctica",
            items: [
                {
                    title: "Litigio Civil y Familiar",
                    desc: "Resolución de conflictos patrimoniales y familiares con discreción absoluta."
                },
                {
                    title: "Derecho Mercantil",
                    desc: "Protección de activos y recuperación de cartera vencida para empresas."
                },
                {
                    title: "Defensa Laboral",
                    desc: "Estrategias preventivas y correctivas en relaciones obrero-patronales."
                },
                {
                    title: "Amparos",
                    desc: "Protección constitucional contra actos de autoridad arbitrarios."
                }
            ]
        },
        contact: {
            address: "Fraccionamiento Primavera 113-Departamento 1, Atasta de Serra, 86100 Villahermosa, Tab., México",
            phone: "+52 993 262 2614",
            facebook: "https://web.facebook.com/people/Despacho-Jur%C3%ADdico-Chable-Y-Asociado/100063673998867/",
            mapLink: "https://www.google.com/maps/search/?api=1&query=Despacho+Jurídico+Chable+y+Asociados+Villahermosa"
        }
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Yuridia De La Cruz",
            role: "Cliente Verificada",
            text: "Excelente servicio, eficientes para resolver los asuntos que le llevamos los clientes.",
            tags: ["Eficiencia", "Resolución"]
        }
    ],

    // Demo User Data
    demoUser: {
        name: "Cliente Potencial",
        email: "cliente@demo.com",
        whatsapp: "+529932622614"
    },
};