// @ts-nocheck
"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function ProductPage() {
    const images = [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBvW_X-4KB4Dfab2tfizzDLw8ji5yZdNEfREkdHRT4a7aFGuDs1Oh5EG36mVFJnQixAWB6R4bDSp7AfSEXDkkPNHCZ18HpyMbcdNuyj-sYNwp6FzNiE-yqA2Fp_Unctj1ZDzruDcA6LPaaIZ9WeRhreOgD_rMJzSK-uioRuRi57KsrtSsUXaL4ysJLQMlv3HQJeinGqRD_4Dyg4vDfRm7YX7cTpr88cEGeLmvOO9H3Mbml8c3kDd3yFUnrO64w9arCRLmwIELQ22HJPGg",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC6lIQ4NqQWQmOzrtk1djGR2EdbCXZkfPUm2naRLvB6OlVqJpf0AoBPOvCPCKEINxendNTJD5_f_KjB4SSgpYLpvWCQIrOSixtF0jKtYy5IqcjTF0SICcfMh6Annuop_YcPr486xaaN0erwx9js-81JfsU3eoeZ5Ik50q1_HtvYUwGFdBcfejnkmMFN7-EutgSpuI9sRV2VK-t73EaFmLwKx3fh6JfjrN3kmkRJ7tKtl1PayiQIw6vK7VgxMcy2ikObXTJLc22JhfM",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDshqqKJuzZs403QfRoovt000SpjAYssifl2eQbpCAh0-388gCmOjOHgDo9o87nkua9noNsF4Btuo0Eo8tTbjEb66bI0KM-RKYijUFeiZtgjGMJxPQnPbLMiez7JMMXr9VAv4gkikf5TVpJtbHDSua4ZssO4NfmM4UK6s21jFgiOqrXJh63pU8978bKyyS0WHYHe_hiz3ea9YVcfeqct0CKxGfoG-u-kqRUqR-Deuaa2QQeeoQ6IH2b4r5DexuFJDlhdpR30OCgYps"
    ];
    const [mainImage, setMainImage] = useState(images[0]);
    return (
        <div className="bg-background min-h-screen text-on-background">
            

<nav className="bg-surface/95 backdrop-blur-md shadow-sm docked full-width top-0 sticky z-50 h-20 flex items-center">
<div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full">
<div className="font-headline-md text-headline-md font-bold text-primary">
                Universal Agro
            </div>
<div className="hidden md:flex items-center space-x-8">
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/">Home</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/about">About Us</Link>
<Link className="text-primary font-bold border-b-2 border-primary font-body-md" href="/products">Products</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="/#contact">Contact</Link>
</div>
</div>
</nav>
<main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">

<nav className="flex items-center space-x-2 text-on-surface-variant font-label-sm mb-8">
<Link className="hover:text-primary" href="/products">Products</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<Link className="hover:text-primary" href="#">Radiators</Link>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
<span className="text-on-surface">Manikam Radiators</span>
</nav>

<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

<div className="lg:col-span-7 space-y-4">
<div className="bg-white rounded-xl overflow-hidden shadow-sm aspect-square border border-surface-variant/30 relative">
<img alt="Manikam Radiators Collection" className="w-full h-full object-cover" src={mainImage}/>
<div className="absolute top-4 left-4">
<span className="bg-primary text-on-primary px-4 py-1 rounded-full font-label-sm shadow-sm">INDUSTRIAL GRADE</span>
</div>
</div>
<div className="grid grid-cols-4 gap-4">
<div onClick={() => setMainImage(images[0])} className={`aspect-square bg-surface-container rounded-lg border-2 overflow-hidden cursor-pointer ${mainImage === images[0] ? 'border-primary' : 'border-transparent'}`}>
<img alt="Thumbnail 1" className={`w-full h-full object-cover ${mainImage === images[0] ? 'opacity-100' : 'opacity-80'}`} src={images[0]}/>
</div>
<div onClick={() => setMainImage(images[1])} className={`aspect-square bg-surface-container rounded-lg border-2 overflow-hidden cursor-pointer hover:border-primary transition-colors ${mainImage === images[1] ? 'border-primary' : 'border-transparent'}`}>
<img alt="Manikam Radiator Detail" className={`w-full h-full object-cover rounded-lg ${mainImage === images[1] ? 'opacity-100' : 'opacity-80'}`} src={images[1]}/>
</div>
<div onClick={() => setMainImage(images[2])} className={`aspect-square bg-surface-container rounded-lg border-2 overflow-hidden cursor-pointer hover:border-primary transition-colors ${mainImage === images[2] ? 'border-primary' : 'border-transparent'}`}>
<img alt="Industrial Radiator Installation" className={`w-full h-full object-cover rounded-lg ${mainImage === images[2] ? 'opacity-100' : 'opacity-80'}`} src={images[2]}/>
</div>
</div>
</div>

<div className="lg:col-span-5 space-y-8">
<header>
<h1 className="font-headline-xl text-headline-xl text-primary mb-2">Manikam Radiators</h1>
</header>
<div className="space-y-4">
<p className="text-body-lg font-body-lg text-on-surface-variant leading-relaxed">
                        Engineered for extreme performance, Manikam Radiators provide heavy-duty cooling solutions designed specifically for high-heat environments. Whether for agricultural machinery or industrial power units, these radiators ensure peak operational efficiency.
                    </p>
</div>

<div className="grid grid-cols-2 gap-4">
</div>

<div className="bg-white rounded-xl border border-surface-variant/30 overflow-hidden shadow-sm">
<div className="px-6 py-4 bg-surface-container-high border-b border-surface-variant/30">
<h3 className="font-headline-md text-body-md font-bold text-primary">Technical Specifications</h3>
</div>
<table className="w-full text-left font-body-md">
<tbody><tr className="border-b border-surface-variant/10">
<td className="px-6 py-4 font-bold text-on-surface-variant bg-surface-container-low w-1/3">Cooling Capacity</td>
<td className="px-6 py-4 text-on-surface">45kW - 250kW Variants</td>
</tr>
<tr className="border-b border-surface-variant/10 bg-surface-container-lowest">
<td className="px-6 py-4 font-bold text-on-surface-variant bg-surface-container-low">Material</td>
<td className="px-6 py-4 text-on-surface">TIG-Welded Aluminum / Copper Core</td>
</tr>
<tr className="border-b border-surface-variant/10">
<td className="px-6 py-4 font-bold text-on-surface-variant bg-surface-container-low">Core Thickness</td>
<td className="px-6 py-4 text-on-surface">42mm / 56mm High-Flow</td>
</tr>
<tr className="bg-surface-container-lowest">
<td className="px-6 py-4 font-bold text-on-surface-variant bg-surface-container-low">Pressure Test</td>
<td className="px-6 py-4 text-on-surface">30 PSI Certified</td>
</tr>
</tbody></table>
</div>
</div>
</div>

<section className="mt-24">
<div className="border-b border-surface-variant/30 mb-8">
<div className="flex space-x-12">
<button className="pb-4 border-b-2 border-primary text-primary font-bold font-body-md">Description</button>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
<div className="space-y-6">
<h2 className="font-headline-lg text-headline-lg text-primary">Unmatched Cooling for Heavy Machinery</h2>
<p className="text-body-lg text-on-surface-variant">
                        Our Manikam series represents the pinnacle of industrial cooling technology. Each unit is built with precision-extruded tubes and high-density fins to maximize surface area contact. The TIG-welded tanks provide superior structural integrity, preventing leaks even under extreme pressure cycles.
                    </p>
</div>
</div>
</section>
</main>

<footer className="bg-primary dark:bg-primary-container mt-24">
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 text-on-primary">
<div className="space-y-4">
<div className="font-headline-md text-headline-md text-on-primary">Universal Agro</div>
<p className="text-body-md opacity-80">Supplying the engine of growth with reliable spare parts and industrial cooling solutions.</p>
</div>
<div className="space-y-4">
<h4 className="font-bold font-body-md text-primary-fixed">Products</h4>
<ul className="space-y-2 font-body-md opacity-80">
<li className="hover:underline cursor-pointer">VST Spares</li>
<li className="hover:underline cursor-pointer">Kamco Parts</li>
<li className="hover:underline cursor-pointer">Radiators</li>
<li className="hover:underline cursor-pointer">Casting Services</li>
</ul>
</div>
<div className="space-y-4"><h4 className="font-bold font-body-md text-primary-fixed">Company</h4><ul className="space-y-2 font-body-md opacity-80"><li className="hover:underline cursor-pointer">About Us</li><li className="hover:underline cursor-pointer">Careers</li><li className="hover:underline cursor-pointer">Privacy Policy</li><li className="hover:underline cursor-pointer">Terms of Service</li></ul></div></div>
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-white/10 text-on-primary-container text-body-md opacity-80">© Universal Agro Industrial Suppliers. Built for reliability.</div>
</footer>




        </div>
    );
}
