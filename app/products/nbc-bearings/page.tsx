// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Micro-interaction for Get Quote button
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                this.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            });
        });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* TopNavBar */}
<header className="bg-surface/95 backdrop-blur-md shadow-sm docked full-width top-0 sticky z-50 h-20">
<div className="flex justify-between items-center max-w-container-max mx-auto px-margin-desktop h-full">
<div className="flex items-center gap-2">
<span className="font-headline-md text-headline-md font-bold text-primary">Universal Agro</span>
</div>
<nav className="hidden lg:flex items-center gap-8">
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/">Home</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/about">About Us</Link>
<Link className="text-primary font-bold border-b-2 border-primary font-body-md text-body-md" href="/products">Products</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="/#contact">Contact</Link>
</nav>
<div className="flex items-center gap-6">
</div>
</div>
</header>
<main className="max-w-container-max mx-auto px-margin-desktop py-16">
{/* Breadcrumb */}
<nav className="flex items-center gap-2 mb-8 text-on-surface-variant font-label-sm text-label-sm">
<Link className="hover:text-primary" href="/products">Products</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<Link className="hover:text-primary" href="#">Industrial Spares</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<span className="text-primary font-bold">NBC Bearings</span>
</nav>
{/* Product Hero Section */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">{/* Left: Image Gallery (Bento Style Layout) */}
<div className="lg:col-span-7">
<div className="mb-8 rounded-2xl overflow-hidden border border-surface-container-high bg-white shadow-sm animate-float">
<img alt="NBC High-Precision Industrial Bearings" className="w-full h-auto object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbFdTjqNsMq42BRMOkxNoFfVONdKUdmKgyFe3IS_kuCULfiwsLw3ZNX7vkXZGCVGTSbBecqhyI-NvJfS-lEJL3NxJQ74Dq1eZdOMy765B3Q_HVO0WFo2IItMSl5bQCIMq1haKK7M_ttfTYtEo92IjfX3c_l6QhCntpLRtVnlLXh3gK-kiBjP-EOCYDlU0TFw5lIPR5C4K-VONQM9l39CuD-CjSmrdKIqLyUKQGiL8skEP7vJwYq1-y6ul3oDbGVlJofUTWU99YE4k"/>
</div>
</div>
{/* Right: Product Info */}
<div className="lg:col-span-5 space-y-8">
<div>
<h1 className="font-headline-xl text-headline-xl text-primary mb-4">NBC High-Precision Industrial Bearings</h1>
<div className="flex items-center gap-4">
<div className="flex items-center text-[#F59E0B]"></div>
</div>
</div>
<p className="text-body-lg font-body-lg text-on-surface-variant leading-relaxed">
    Engineered for extreme reliability, NBC high-precision ball bearings are the gold standard for power tillers, tractors, and industrial machinery. Designed to withstand high-stress agricultural environments, these bearings offer superior load distribution and minimal maintenance.
  </p>
<div className="space-y-4">
<div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-surface-container-high group hover:bg-white transition-all shadow-sm">
<div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container">
<span className="material-symbols-outlined">settings_suggest</span>
</div>
<div>
<h4 className="font-bold text-primary">Low Friction Design</h4>
<p className="text-label-sm text-on-surface-variant">Reduces energy loss and heat generation during high-RPM operations.</p>
</div>
</div>
<div className="flex items-center gap-4 p-4 rounded-xl bg-surface-container-low border border-surface-container-high group hover:bg-white transition-all shadow-sm">
<div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary-container">
<span className="material-symbols-outlined">shield</span>
</div>
<div>
<h4 className="font-bold text-primary">High Durability</h4>
<p className="text-label-sm text-on-surface-variant">Reinforced chrome steel races for extended service life in harsh soils.</p>
</div>
</div>
</div>
<div className="pt-8 border-t border-surface-container-high flex items-center gap-6">
<div className="flex -space-x-3">
<div className="w-10 h-10 rounded-full border-2 border-background bg-secondary-fixed flex items-center justify-center font-bold text-[12px]">JD</div>
<div className="w-10 h-10 rounded-full border-2 border-background bg-primary-fixed flex items-center justify-center font-bold text-[12px]">AM</div>
<div className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-highest flex items-center justify-center font-bold text-[12px]">+85</div>
</div>
<p className="text-label-sm text-on-surface-variant">85+ Distributors ordered this month</p>
</div>
</div></div>
{/* Details &amp; Specs Section */}
<div className="mt-24">
<div className="flex border-b border-surface-container-high mb-12 overflow-x-auto">
<button className="px-8 py-4 border-b-2 border-primary text-primary font-bold whitespace-nowrap">Technical Specifications</button>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
{/* Technical Specs Table */}
<div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container-high overflow-hidden">
<div className="bg-primary px-8 py-4">
<h3 className="font-headline-md text-on-primary">Performance Data</h3>
</div>
<table className="w-full text-left font-body-md">
<tbody>
<tr className="border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Part Number</td>
<td className="px-8 py-4 text-on-surface-variant">NBC-6205-2RS</td>
</tr>
<tr className="bg-surface-container-low/30 border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Inner Diameter</td>
<td className="px-8 py-4 text-on-surface-variant">25.00 mm</td>
</tr>
<tr className="border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Outer Diameter</td>
<td className="px-8 py-4 text-on-surface-variant">52.00 mm</td>
</tr>
<tr className="bg-surface-container-low/30 border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Static Load Rating</td>
<td className="px-8 py-4 text-on-surface-variant">7.85 kN</td>
</tr>
<tr className="border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Dynamic Load Rating</td>
<td className="px-8 py-4 text-on-surface-variant">14.0 kN</td>
</tr>
<tr className="bg-surface-container-low/30 border-b border-surface-container-low hover:bg-surface-container-low transition-colors">
<td className="px-8 py-4 font-bold text-primary">Limiting Speed</td>
<td className="px-8 py-4 text-on-surface-variant">13,000 RPM</td>
</tr>
</tbody>
</table>
</div>
{/* Features Highlight (Asymmetric Grid) */}
<div className="space-y-8">
<h3 className="font-headline-lg text-headline-lg text-primary">Why Choose NBC Bearings?</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="p-6 rounded-xl bg-primary-container text-on-primary-container">
<span className="material-symbols-outlined text-[40px] mb-4">precision_manufacturing</span>
<h4 className="font-bold mb-2">Zero Maintenance</h4>
<p className="text-label-sm opacity-80">Pre-lubricated with high-grade industrial grease for life.</p>
</div>
<div className="p-6 rounded-xl border border-surface-container-high bg-white flex flex-col justify-end min-h-[160px]">
<span className="material-symbols-outlined text-primary text-[40px] mb-4">speed</span>
<h4 className="font-bold text-primary">High Velocity</h4>
<p className="text-label-sm text-on-surface-variant">Capable of sustained high-speed rotations without fatigue.</p>
</div>
<div className="md:col-span-2 p-8 rounded-xl bg-secondary text-white relative overflow-hidden flex items-center justify-between">
<div className="relative z-10 max-w-[60%]">
<h4 className="font-headline-md mb-2">Built for Agriculture</h4>
<p className="text-body-md opacity-90">Engineered specifically to combat the dust, moisture, and vibration of field work.</p>
</div>
<span className="material-symbols-outlined text-[120px] opacity-10 absolute -right-4 -bottom-4">agriculture</span>
</div>
</div>
</div>
</div>
</div>
{/* Related Products (Bento Style) */}
</main>
{/* Footer */}

<footer className="bg-primary dark:bg-primary-container mt-32">
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto px-margin-desktop py-16">
<div className="space-y-6">
<span className="font-headline-md text-headline-md text-on-primary">Universal Agro</span>
<p className="text-on-primary-container opacity-80 text-body-md">Your trusted partner for genuine industrial and agricultural spares since 1998. Built for reliability, designed for growth.</p>
<div className="flex gap-4">
<Link className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-on-primary hover:bg-white/20 transition-all" href="#"><span className="material-symbols-outlined">share</span></Link>
<Link className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-on-primary hover:bg-white/20 transition-all" href="#"><span className="material-symbols-outlined">public</span></Link>
</div>
</div>
<div className="space-y-6">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-[12px]">Quick Links</h4>
<ul className="space-y-4 font-body-md text-body-md">
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">VST Spares</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">Kamco Parts</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">Radiators</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">Casting Services</Link></li>
</ul>
</div>
<div className="space-y-6">
<h4 className="font-bold text-on-primary uppercase tracking-widest text-[12px]">Company</h4>
<ul className="space-y-4 font-body-md text-body-md">
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">Privacy Policy</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="#">Terms of Service</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="/about">About Us</Link></li>
<li className=""><Link className="text-on-primary-container opacity-80 hover:opacity-100 hover:underline transition-all" href="/#contact">Contact</Link></li>
</ul>
</div>
</div>
<div className="border-t border-white/10 py-8 px-margin-desktop">
<div className="max-w-container-max mx-auto flex flex-col md:row items-center justify-between gap-4">
<p className="text-on-primary-container opacity-60 text-label-sm text-center">© Universal Agro Industrial Suppliers. Built for reliability.</p>
<div className="flex items-center gap-6">
<img className="h-6 grayscale opacity-50" data-alt="Visa and Mastercard payment icons in a minimalist grayscale design, signifying secure financial transactions for industrial machinery purchases." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBicvE3rl_DqM3QGp8GUC-yCdbkVem3pGWayp39Ay3sxm38ampAklHLjxN48GEfqts_ufQSDUE6iRhUFVgIKs4c5dIM59zlJK2KphbNKGACPzHbNEmCctyrfGaYuHPcRPKac2f7bPuRy_L75amiQMdHLI51AxXm41QGPbYgsYaaT4iG4w8JrIr2hxh364xj-d7U5Y3jxTxpByCw5TLvX9mk8g0CpIZZ6slx4zPYar5GZA66voQPyHae2tAJixbNU5rlwuv7otm5Jc0"/>
</div>
</div>
</div>
</footer>


        </div>
    );
}
