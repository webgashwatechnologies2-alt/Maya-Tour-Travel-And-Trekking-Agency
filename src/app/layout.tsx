import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// @ts-ignore CSS side-effect imports are handled by Next.js.
import "./globals.css";
// @ts-ignore CSS side-effect imports are handled by Next.js.
import "./ditto.css";
import { SITE_ORIGIN } from "../lib/site";
import TripEnquiryPopup from "./components/trip-enquiry-popup";
import WhatsAppChooser from "./components/whatsapp-chooser";

export const metadata = {
    "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
    "title": "Maya Tour Travel and Trekking Agency | Best Travel Agency in Shimla, Himachal Pradesh | Spiti Valley Tours, Treks & Holiday Packages",
    "description": "Maya Tour Travel and Trekking Agency — Himachal Pradesh's most trusted trek & tour operator. Expert-guided Spiti Valley expeditions, Hampta Pass, Pin Parvati & 50+ Himalayan treks. Small groups, Experienced Local Himachali local guides, guaranteed departures. Book from anywhere in India.",
    "robots": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    "alternates": {
        "canonical": "/"
    },
    "openGraph": {
        "title": "Maya Tour Travel and Trekking Agency | Best Travel Agency in Shimla, Himachal Pradesh | Spiti Valley Tours, Treks & Holiday Packages",
        "description": "Maya Tour Travel and Trekking Agency — Himachal Pradesh's most trusted trek & tour operator. Expert-guided Spiti Valley expeditions, Hampta Pass, Pin Parvati & 50+ Himalayan treks. Small groups, Experienced Local Himachali local guides, guaranteed departures. Book from anywhere in India.",
        "type": "website",
        "siteName": "Maya Tour Travel and Trekking Agency",
        "url": "/"
    },
    "twitter": {
        "card": "summary_large_image",
        "title": "Maya Tour Travel and Trekking Agency | Best Travel Agency in Shimla, Himachal Pradesh | Spiti Valley Tours, Treks & Holiday Packages",
        "description": "Maya Tour Travel and Trekking Agency — Himachal Pradesh's most trusted trek & tour operator. Expert-guided Spiti Valley expeditions, Hampta Pass, Pin Parvati & 50+ Himalayan treks. Small groups, Experienced Local Himachali local guides, guaranteed departures. Book from anywhere in India."
    },
    "icons": {
        "icon": [
            { "url": "/assets/cloned/images/maya-logo-updated.png", "sizes": "190x190", "type": "image/jpeg" }
        ]
    }
};

export const viewport = {
    "width": "device-width",
    "initialScale": 1,
    "themeColor": "#1a3a2a"
};

export default function RootLayout({ children }) {
    return _jsxs("html", {
        lang: "en",
        children: [
            _jsxs("head", {
                children: [
                    _jsx("link", { rel: "preconnect", href: "https://fonts.googleapis.com" }),
                    _jsx("link", { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" }),
                    _jsx("link", {
                        rel: "stylesheet",
                        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Kaushan+Script&display=swap"
                    })
                ]
            }),
            _jsxs("body", {
                className: "min-h-screen block relative text-foreground font-body text-base font-normal not-italic leading-6 tracking-[normal] [word-spacing:0px] text-start normal-case whitespace-normal [word-break:normal] [overflow-wrap:normal] indent-0 [text-shadow:none] [font-variant-caps:normal] [font-feature-settings:normal] list-outside [writing-mode:horizontal-tb] [direction:ltr] bg-background",
                children: [
                    _jsx("a", {
                        href: "#main-content",
                        className: "skip-link",
                        children: "Skip to main content"
                    }),
                    children,
                    _jsx(TripEnquiryPopup, {}),
                    _jsx(WhatsAppChooser, {})
                ]
            })
        ]
    });
}
