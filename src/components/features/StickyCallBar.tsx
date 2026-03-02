import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

export function StickyCallBar() {
    // Extract numbers from config, stripping non-numeric chars for hrefs
    const phoneRaw = config.dynamicContent.contact.phone.replace(/[^0-9+]/g, '');
    // Assuming the facebook link is the primary alternative contact if no direct whatsapp is listed, 
    // but usually for conversion we want WhatsApp. 
    // If config doesn't have explicit whatsapp, we use the phone number for WA.
    const whatsappRaw = config.demoUser.whatsapp.replace(/[^0-9]/g, '');

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1216]/95 backdrop-blur-xl border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
            <Button
                className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white border-none shadow-lg shadow-green-900/20 font-sans font-bold tracking-wide"
                onClick={() => window.open(`https://wa.me/${whatsappRaw}`, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#D4AF37] hover:bg-[#C5A059] text-black border-none shadow-lg shadow-yellow-900/20 font-sans font-bold tracking-wide"
                onClick={() => window.location.href = `tel:${phoneRaw}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}