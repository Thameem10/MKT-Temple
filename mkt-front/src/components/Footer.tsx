import React, { useState, useCallback, useEffect } from "react";
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Youtube,
    ChevronRight,
    Loader2
} from "lucide-react";
import { Link } from "react-router-dom";
import { createNewsLetter } from "../services/services";
import toast from "react-hot-toast";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { getApiSetting } from "../services/services";

interface Setting {
    email: string;
    phone: string;
    temple_name: string;
    temple_name_in_tamil: string;
    address: string;
    week_days_time: string;
    week_end_time: string;
    logo_url: string;
}

export function Footer() {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [contact, setContact] = useState<Setting>();
    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!email.trim()) {
            toast.error("Email is required");
            setLoading(false);
            return;
        }

        if (!executeRecaptcha) {
            toast.error("ReCAPTCHA not ready yet");
            setLoading(false);
            return;
        }

        const token = await executeRecaptcha("newsletter");
        if (!token) {
            toast.error("Failed to generate reCAPTCHA token");
            setLoading(false);
            return;
        }

        try {
            const response = await createNewsLetter({
                email: email.trim(),
                recaptchaToken: token
            });

            toast.success(response.data.message);
            setEmail("");
        } catch (error: any) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const fetchSetting = async () => {
        const res = await getApiSetting();
        const data = res.data.data;
        setContact(data);
    };
    useEffect(() => {
        fetchSetting();
    }, []);

    return (
        <footer className="bg-maroon text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-poppins font-bold text-lg mb-4">Contact Us</h3>
                        <div className="space-y-2">
                            <p className="flex items-center">
                                <Phone size={16} className="mr-2" />
                                <div>
                                    <a
                                        href="tel:+6562953743"
                                        className="hover:underline text-white"
                                    >
                                        {contact?.phone}
                                    </a>
                                </div>
                            </p>
                            <p className="flex items-center">
                                <Mail size={16} className="mr-2" />
                                <div>
                                    <a
                                        href="mailto:info@temple.org"
                                        className="hover:underline text-white"
                                    >
                                        {contact?.email}
                                    </a>
                                </div>
                            </p>
                            <p className="flex items-center">
                                <MapPin size={16} className="mr-2" /> {contact?.address}
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-poppins font-bold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/about-us" className="hover:text-gold transition">
                                    About us
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="hover:text-gold transition">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/event-calendar"
                                    className="hover:text-gold transition"
                                >
                                    Event Calendar
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact-us" className="hover:text-gold transition">
                                    Contact us
                                </Link>
                            </li>
                            {/* <li><Link to="/admin" className="hover:text-gold transition">Backend Panel</Link></li> */}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-poppins font-bold text-lg mb-4">Follow Us</h3>
                        <div className="flex flex-row space-x-4 items-center">
                            <a
                                href="https://www.facebook.com/pages/Sri%20Manmatha%20Karuneshvarar%20Temple/133175543386755/#"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-gold transition"
                            >
                                <Facebook />
                            </a>

                            <a href="#" className="hover:text-gold transition">
                                <Instagram />
                            </a>

                            <a href="#" className="hover:text-gold transition">
                                <Youtube className="lg:w-7 lg:h-10" />
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-poppins font-bold text-lg mb-4">Newsletter</h3>
                        <form onSubmit={handleSubmit} className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="px-4 py-2 rounded-l-full text-brown w-full"
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gold text-maroon px-4 rounded-r-full hover:bg-orange transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[3.5rem]"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <ChevronRight />
                                )}
                            </button>
                        </form>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/20 text-center">
                    <p>
                        &copy; {new Date().getFullYear()} Sri Manmatha Karuneshvarar Temple.
                        All rights reserved. Crafted by <a href="https://www.juzapps.com" target="_blank" rel="noopener noreferrer" className="text-gold">JuzApps PTE Ltd</a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
