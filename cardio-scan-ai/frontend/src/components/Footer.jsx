import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Heart className="h-5 w-5 text-red-500 fill-current" />
                            CardioScan AI
                        </h3>
                        <p className="text-slate-400 text-sm">
                            Advanced cardiovascular disease prediction using ensemble machine learning techniques.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-slate-200">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="/about" className="hover:text-white transition-colors">About Project</a></li>
                            <li><a href="/methodology" className="hover:text-white transition-colors">Methodology</a></li>
                            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-slate-200">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                            <li>Disclaimer: Not a medical diagnosis.</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-500">
                    &copy; {new Date().getFullYear()} CardioScan AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
