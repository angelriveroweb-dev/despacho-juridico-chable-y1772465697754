import { motion } from "framer-motion";
import { MapPin, Phone, Facebook } from "lucide-react";
import { config } from "@/config";
import { Button } from "@/components/ui/button";

export function Contact() {
    const { contact } = config.dynamicContent;

    return (
        <section id="contact" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#D4AF37]">Directo</span>
                        </h2>

                        <div className="space-y-10">
                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center rounded-full shrink-0">
                                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Ubicación</h4>
                                    <p className="text-zinc-400 leading-relaxed max-w-xs">{contact.address}</p>
                                    <a 
                                        href={contact.mapLink} 
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="text-[#D4AF37] text-sm underline mt-2 inline-block"
                                    >
                                        Ver en Mapa
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center rounded-full shrink-0">
                                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Teléfono</h4>
                                    <p className="text-zinc-400">{contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-12 h-12 bg-[#D4AF37]/10 flex items-center justify-center rounded-full shrink-0">
                                    <Facebook className="w-6 h-6 text-[#D4AF37]" />
                                </div>
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Redes Sociales</h4>
                                    <a 
                                        href={contact.facebook} 
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="text-zinc-400 hover:text-[#D4AF37] transition-colors"
                                    >
                                        Despacho Jurídico Chable y Asociados
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] lg:h-auto w-full bg-[#15181C] rounded-2xl overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.887857502626!2d-92.9499!3d17.9833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDU5JzAwLjAiTiA5MsKwNTcnMDAuMCJX!5e0!3m2!1ses!2smx!4v1600000000000!5m2!1ses!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}