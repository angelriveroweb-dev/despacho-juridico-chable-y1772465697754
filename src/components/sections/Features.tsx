import { motion } from "framer-motion";
import { config } from "@/config";
import { Scale, Shield, Briefcase, FileText } from "lucide-react";

export function Features() {
    const { features } = config.dynamicContent;
    
    const icons = [Scale, Briefcase, Shield, FileText];

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="mb-20">
                    <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase font-bold mb-4">
                        Nuestra Experiencia
                    </p>
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        {features.title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
                    {features.items.map((item, index) => {
                        const Icon = icons[index % icons.length];
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-10 bg-[#0F1216] hover:bg-[#15181C] transition-all duration-500"
                            >
                                <Icon className="w-10 h-10 text-[#D4AF37] mb-6 opacity-80 group-hover:opacity-100 transition-opacity" />
                                <h3 className="text-xl font-display text-white mb-4 group-hover:text-[#D4AF37] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-zinc-500 font-sans text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}