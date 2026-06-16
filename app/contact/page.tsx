// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Subtle scroll animation for top nav
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 50) {
                nav.classList.add('bg-background/95', 'backdrop-blur-md');
            } else {
                nav.classList.remove('bg-background/95', 'backdrop-blur-md');
            }
        });

        // Form interaction micro-effects
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.querySelector('label').classList.add('text-primary');
            });
            input.addEventListener('blur', () => {
                input.parentElement.querySelector('label').classList.remove('text-primary');
            });
        });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* TopNavBar (Shared Component) */}
<nav className="w-full top-0 sticky bg-background dark:bg-surface-dim border-b border-outline-variant/60 shadow-sm z-50 duration-300 ease-in-out">
<div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
<div className="font-display text-2xl font-bold text-primary dark:text-primary-fixed-dim">Universal Agro</div>
{/* Desktop Navigation */}
<div className="hidden md:flex space-x-8 items-center font-body">
<Link className="text-on-surface-variant hover:text-primary transition-colors" href="/">Home</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors" href="/products">Products</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors" href="#">Sustainability</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors" href="#">About</Link>
<Link className="text-primary border-b-2 border-primary pb-1" href="/#contact">Contact</Link>
</div>

</div>
</nav>
<main>
{/* Hero Section */}
<section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-surface-container">
<div className="absolute inset-0 opacity-20">
<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent"></div>
</div>
<div className="relative z-10 text-center max-w-3xl px-6">
<h1 className="text-6xl md:text-8xl font-display tracking-tight text-on-background mb-4">Get In Touch</h1>
<p className="text-on-surface-variant text-lg md:text-xl font-body max-w-xl mx-auto">Connecting global agricultural excellence with industrial precision. Reach out to our specialist teams today.</p>
</div>
</section>
{/* Main Content: Bento Layout */}
<section className="max-w-7xl mx-auto px-8 py-20">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/* Contact Information Column (Left) */}
<div className="lg:col-span-12 flex flex-col gap-8">
{/* Numbers &amp; Email Card */}
<div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/40 soft-shadow"><h2 className="text-3xl font-display mb-8 border-b border-outline-variant pb-4">Direct Contact</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div className="space-y-6"><h3 className="text-xl font-display font-bold text-primary">Ashok B</h3><div className="space-y-4"><div className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">call</span><Link href="tel:+919994610000" className="text-lg text-on-surface font-medium hover:text-primary transition-colors">+91 99946 10000</Link></div><div className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">mail</span><Link href="mailto:rel.radiator@gmail.com" className="text-lg text-on-surface font-medium hover:text-primary transition-colors">rel.radiator@gmail.com</Link></div></div></div><div className="space-y-6"><h3 className="text-xl font-display font-bold text-primary">Anand B</h3><div className="space-y-4"><div className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">call</span><Link href="tel:+919600590000" className="text-lg text-on-surface font-medium hover:text-primary transition-colors">+91 96005 90000</Link></div><div className="flex items-center gap-3"><span className="material-symbols-outlined text-primary">mail</span><Link href="mailto:universalagro@yahoo.com" className="text-lg text-on-surface font-medium hover:text-primary transition-colors">universalagro@yahoo.com</Link></div></div></div></div></div>
</div>
{/* Inquiry Form Column (Right) */}
<div className="lg:col-span-8">

</div>
</div>
</section>
{/* CTA Section */}

</main>
{/* Footer (Shared Component) */}
<footer className="w-full py-12 bg-surface-container-highest dark:bg-inverse-surface border-t border-outline-variant/20">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto">
{/* Brand Column */}
<div className="space-y-4">
<div className="font-display text-xl text-on-surface font-bold">Universal Agro</div>
<p className="text-on-surface-variant font-body text-label-md">Engineering the future of agriculture with sustainable industrial solutions and precision manufacturing.</p>
</div>
{/* Links Column */}
<div className="space-y-4">
<h4 className="font-label text-sm font-bold text-primary uppercase tracking-wider">Quick Links</h4>
<ul className="space-y-2">
<li className=""><Link className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors" href="#">Privacy Policy</Link></li>
<li className=""><Link className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors" href="#">Terms of Service</Link></li>
</ul>
</div>
{/* Global Locations Column */}
<div className="space-y-4">
<h4 className="font-label text-sm font-bold text-primary uppercase tracking-wider">Resources</h4>
<ul className="space-y-2">
<li className=""><Link className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors font-bold" href="#">Global Locations</Link></li>
<li className=""><Link className="text-on-surface-variant font-body text-label-md hover:text-primary transition-colors" href="#">Technical Documentation</Link></li>
</ul>
</div>
{/* Social/Newsletter Column */}
<div className="space-y-4">
<h4 className="font-label text-sm font-bold text-primary uppercase tracking-wider">Connect</h4>

</div>
</div>
<div className="max-w-7xl mx-auto px-8 mt-12 pt-8 border-t border-outline-variant/40 flex flex-col md:flex-row justify-between items-center gap-4">
<p className="text-on-surface-variant font-body text-label-md opacity-90 hover:opacity-100 transition-opacity">© &nbsp;Universal Agro Industrial. All rights reserved.</p>
<div className="flex gap-6">
<span className="text-label-sm font-body text-on-surface-variant">ISO 9001:2015 Certified</span>
<span className="text-label-sm font-body text-on-surface-variant">Sustainability First</span>
</div>
</div>
</footer>






        </div>
    );
}
