import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    const { hero, city } = config.dynamicContent;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0F1216]">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={hero.image}
                    alt="Justicia Legal"
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0F1216] via-[#0F1216]/90 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1216] via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-[1px] w-12 bg-[#D4AF37]"></div>
                            <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase font-bold">
                                Despacho Jurídico Chable y Asociados
                            </p>
                        </div>

                        <h1 className="font-display font-medium leading-tight mb-8">
                            <TextReveal className="text-white text-5xl md:text-7xl lg:text-8xl tracking-tight">
                                {hero.headline}
                            </TextReveal>
                        </h1>

                        <p className="text-xl md:text-2xl text-zinc-400 font-sans font-light leading-relaxed max-w-2xl border-l-2 border-[#D4AF37]/30 pl-6 mb-12">
                            {hero.subheadline}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 items-start">
                            <Button
                                size="lg"
                                className="bg-[#D4AF37] text-black hover:bg-white hover:text-black rounded-none px-10 py-6 text-sm tracking-widest uppercase font-bold transition-all duration-300"
                                onClick={() => window.location.href = '#contact'}
                            >
                                {hero.cta}
                                <ArrowRight className="ml-3 w-5 h-5" />
                            </Button>
                            
                            <div className="flex items-center gap-3 text-zinc-500 font-sans text-sm tracking-wide mt-4 sm:mt-0">
                                <MapPin size={16} className="text-[#D4AF37]" />
                                <span>Atención en {city}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}