import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { config } from "@/config";

export function Testimonials() {
    const { testimonials } = config;

    return (
        <section id="testimonials" className="py-32 bg-[#0F1216] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-display text-white">
                        La Voz de Nuestros <span className="text-[#D4AF37] italic">Clientes</span>
                    </h2>
                </div>

                <div className="flex justify-center">
                    {testimonials.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="max-w-3xl w-full bg-[#15181C] border border-white/5 p-12 rounded-2xl relative"
                        >
                            <Quote className="absolute top-8 right-8 text-[#D4AF37]/20 w-16 h-16" />
                            
                            <div className="flex gap-1 mb-8">
                                {[...Array(5)].map((_, index) => (
                                    <Star key={index} size={18} className="fill-[#D4AF37] text-[#D4AF37]" />
                                ))}
                            </div>

                            <p className="text-2xl font-display text-white leading-relaxed mb-8 italic">
                                "{item.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center text-black font-bold text-xl">
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-white font-sans text-sm font-bold uppercase tracking-wider">
                                        {item.name}
                                    </p>
                                    <p className="text-zinc-500 text-xs uppercase tracking-widest">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}