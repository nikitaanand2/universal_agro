// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Simple scroll reveal interaction
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-10');
                }
            });
        }, observerOptions);

        document.querySelectorAll('section').forEach((section, index) => {
            // Apply animations to all sections except hero (which should be visible immediately)
            if (index !== 0) {
                section.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
                observer.observe(section);
            } else {
                section.classList.add('opacity-100', 'translate-y-0');
            }
        });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* Top Navigation Bar */}
<header className="bg-surface/95 backdrop-blur-md shadow-sm fixed top-0 left-0 right-0 z-50 h-24">
<nav className="flex items-center max-w-container-max mx-auto h-full px-6 justify-between">
<div className="flex items-center gap-2">
<span className="font-headline text-2xl font-bold text-primary">Universal Agro</span>
</div>
<div className="hidden md:flex items-center gap-8">
<Link className="text-primary font-bold border-b-2 border-primary font-label text-base" href="/">Home</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-label text-base" href="/about">About Us</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-label text-base" href="/products">Products</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-label text-base" href="/gallery">Gallery</Link>
<Link className="text-on-surface-variant hover:text-primary transition-colors font-label text-base" href="/#contact">Contact</Link>
</div>
</nav>
</header>
<main className="pt-24">
{/* Hero Section */}
<section className="relative min-h-screen flex items-center overflow-hidden">
<div className="absolute inset-0 z-0">
<img alt="Industrial machinery in quarry" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_MfhIOLu4ynOTIfnyQKqtw8S28epk1tBDJ7tOGWt6kbN7vGhF9YFntCSF-0MSyjm23UgyWbpU4b4iSYnksmV7UpQBDqGhi3U7a5NQAAbSx8uVq2h3Cz49uF93ItfeA79I14Li8XXPnrhX8AeYFvBDONKKq0Sdho89f4CSkChQIsJfh4_r17vtFqlYh4wZuZe40eRxDWOSegdz3WHdd7LypsPNkbSCEeI4D8xOMQgNjLCDG1sOQmuQZvsd5ziA2xlXgc91L0I-6zfB_A"/>
<div className="absolute inset-0 bg-black/50"></div>
</div>
<div className="relative z-10 max-w-container-max mx-auto px-margin-desktop text-white">
<div className="max-w-4xl">
<h1 className="font-display text-4xl md:text-6xl lg:text-7xl mb-8 leading-tight">Power Tiller, Spares &amp; Laterite Stone Cutting Solutions</h1>
<p className="font-body text-lg md:text-xl mb-10 opacity-95 leading-relaxed max-w-2xl">Specialists in VST, Kamco, and Chinese Power Tiller Spares. Engineering excellence for the toughest quarry and agricultural conditions.</p>
<div className="flex flex-wrap gap-6">
<Link className="bg-primary text-white px-10 py-5 rounded-lg font-bold text-xl hover:brightness-110 transition-all active:scale-95 inline-flex items-center gap-3" href="#products">
                            View Products
                            <span className="material-symbols-outlined text-2xl">arrow_forward</span>
</Link>
<Link className="bg-white/10 backdrop-blur-md border-2 border-white text-white px-10 py-5 rounded-lg font-bold text-xl hover:bg-white hover:text-primary transition-all active:scale-95" href="/#contact">
                            Contact Us
                        </Link>
</div>
</div>
</div>
</section>
{/* About Us Section */}
<section className="py-stack-xl bg-surface" id="about">
<div className="max-w-container-max mx-auto px-margin-desktop grid md:grid-cols-2 gap-20 items-center">
<div className="relative group">
<div className="absolute -inset-4 bg-primary/5 rounded-2xl"></div>
<img alt="Precision gears" className="relative rounded-xl industrial-shadow w-full aspect-[4/3] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAj4tMiMu9rZaBA4rHymoA6-nCX79C_DdaOJVNc1e44bSAo0pNQ5fZcmK8EBklVqK4ziLyii8Y8z_e7vlImYPUGV0jfAPqQOPY-mrqNJ3sd-ePUjIB-VGTY1LSuSCDBjK3XIJdscXOu33M1pTDPzWtivMRYbcge_umSX2LvL-mH4fWBRdDX59_tK_gii3G3m0c27mzD7Fx8DOwl0GBLfbrF0yuqQkEegFqDy20_IJvGhGHa5wzfquuyY61o1Qo82m7OPQ1VyF8PL2L4aw"/>
</div>
<div>
<span className="text-primary font-bold tracking-widest uppercase text-sm mb-6 block">Our Expertise</span>
<h2 className="font-headline text-4xl md:text-5xl mb-8">Built for Reliability, Trusted by Industry</h2>
<p className="font-body text-lg text-on-surface-variant mb-8 leading-relaxed">
                        Universal Agro stands as a beacon of quality in the industrial machinery spare parts market. With a deep focus on power tiller engineering, we specialize in providing authentic VST and Kamco spares that ensure your machinery never fails.
                    </p>
<p className="font-body text-lg text-on-surface-variant mb-10 leading-relaxed">
                        Our portfolio extends beyond simple spares to high-performance Manikam radiators, precision casting items, and innovative laterite stone cutting solutions. We understand the harsh conditions of quarry operations.
                    </p>
<div className="grid grid-cols-2 gap-8">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-3xl" data-weight="fill">verified</span>
<span className="font-bold text-lg">Authorized Dealer</span>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-3xl" data-weight="fill">precision_manufacturing</span>
<span className="font-bold text-lg">Precision Casting</span>
</div>
</div>
</div>
</div>
</section>
{/* Products Grid */}
<section className="py-stack-xl bg-surface-container-low" id="products">
<div className="max-w-container-max mx-auto px-margin-desktop">
<div className="text-center mb-20">
<h2 className="font-headline text-4xl md:text-5xl mb-6">Our Product Catalog</h2>
<p className="text-on-surface-variant font-body text-lg max-w-2xl mx-auto">Premium spare parts and attachments designed for maximum efficiency and longevity in demanding environments.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
{/* Product Card 1 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="Laterite Stone Cutting" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFaWPs0aqtOKu4enMrE7Oni0mY1IutrSsfhaa5hvrxtItSXWJtLqx6a6LVDlvz0OU6f-859nUylmYj1Zj3hVt0zz6E8q-L26m6HwzDxCvZgw4SLHOZCrITKjvmxLEsxRScDTX7OoEsApyLTjvu7_jnp5KNgnGf2XcBBZjv9hAwoyxrmqhlJmAe95vUvLUmRiAj7EW_Gqj8Qsbmbo2iz5ePnqZeKUAVXTETc2D80yQuqAABHtIEXPNnhBTznS_aTKydYTjBTLWRjFKYEw"/>
</div>
<h3 className="font-headline text-2xl mb-4">Laterite Stone Cutting</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">Genuine internal engine components and drive-train parts for all VST power tiller models.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/lateral-stone-cutting">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
{/* Product Card 2 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="Power Tiller" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPgtRK-Idb_LJ5xOa8l6POr1mzAB59nHjObeD1-06tbplnCmoQ9rLT8xW5eHHwoxNNdFWf25pwrSd0ZclV0tKZo6k4INRaZpDIVUSpUvN5GWHXHRbUav5L08JESsmNM7HDPiEWHeQDUf9v2tcyDM2PdtwtsxBKR_2XRnN0UNFUUIBca24C2hWUpA1oOmjiOa3TOelAsYjDXLALiMp2lncB1rDI5euwxuwID3P7qIgYsq-psEgXd6x1cl3WrYHnAkNdRZbAf4jOS--55g"/>
</div>
<h3 className="font-headline text-2xl mb-4">Power Tiller</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">An advanced agricultural reaper engineered for high-performance crop cutting in diverse field conditions.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/power-tiller">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
{/* Product Card 3 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="Manikam Radiators" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZkJNPXbRa6-HkwP3A6pI1-ND4ND_nZrnRBRnN15qmSwgk12Q0mZ_P5A-YU07EWGBarN1GuKwL8P3hHCYPQNwmkETQIEg5BJ4Y2B33hMv0thPoIXo6-vrv_97Vcd-Na05kMUCvc9BRwOFpbVpAu6xzp7We_5vJKX2z1yYGKAuB9v61y04IBqyP4XMuFV0y5ftzv74PubZSRg1lg1OUv9cJWxYUbXZz4t25O0dKZkwLZ2FSg-wcbPyOq6gzk3Ttj3aJD5BwD9tAMwQiHQ"/>
</div>
<h3 className="font-headline text-2xl mb-4">Manikam Radiators</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">Heavy-duty cooling solutions designed for high-heat environments and long operation.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/manikam-radiators">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
{/* Product Card 4 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="Power Reaper" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY_uy57PCcRuVYt8cM-j6uQMdwHSm6u6PASkKwVvK6PyC5sPC29uARxpSEmvTnObAGoRx0JktoOixZTDhi2jx85IKYrlg4IYTO73eOuLVKjL97zECF5aGqU7XGJhPgHqvVLOEQAY8-0JFYhZUalyhQJd2Evo0DfMpsXKprKxxXPFLisbI65VrHG3-bY9rCiJP186Ff1BQ2AuFW7_7SNEwx_6gLINPHsP7Jyt0wLHbvyUPxBXFXsT1n80yItBU8PUgCegMMP7md7ypr0g"/>
</div>
<h3 className="font-headline text-2xl mb-4">Power Reaper</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">Automated harvesting solutions for high-yield efficiency in various crop types.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/power-reaper">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
{/* Product Card 5 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="NBC Bearings" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW2XZ_p31OQ4Zj5YlF3cIoQcoKXqiiOS_tdHuPSB6gvXe5CvGb9UoBBWeSnKpxxwmkzca392wWCOzsWWsl6NY2iq3JEgTCHE7tAQg_YDXPcAxbkYlD2JlC5V7m_yWHBaZeIMb8hEDXVpMwBsrKz9vwui1mrSFgERyIP2VnaA9UOx2cuDZl-DlYKsgXHFLtDvSqhd3D9YihuN7noe447xvmodX8reI1btJwomBE2EIa5HmqIpyZ5m8rj1hqUtel2AAegtrPDjfcHn_HBA"/>
</div>
<h3 className="font-headline text-2xl mb-4">NBC Bearings</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">World-class friction-reduction solutions for all rotating machinery and equipment.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/nbc-bearings">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
{/* Product Card 6 */}
<div className="bg-white p-6 rounded-xl industrial-shadow industrial-shadow-hover transition-all flex flex-col h-full group">
<div className="aspect-[4/3] rounded-lg overflow-hidden mb-8 bg-surface-container">
<img alt="Power Tiller Spares" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBucIKBNmN_Z7L9MU54_Da9r9yBAIHOxG7b99USrISnJ2klixFt59T2RCDogS8fwm0OACZmN49b0lLkQ8IvGazFtWq4myVxWs4-KNXzovLhz6lyfAUjK54MomsA3kMGSctcr4zxvG5o_mFIMRZG4xGSncducxqpiADu4UcqJWH5qHhHvcWfFMDlsoa-JJ32UnYCI3ZMYhUoiIm4dDD_OV5izyrkAs5Ipl5lccQpk695pMYLtqCiltMmBaxJy-H1jGBti3PcXAdSgcGkVQ"/>
</div>
<h3 className="font-headline text-2xl mb-4">Power Tiller Spares</h3>
<p className="text-on-surface-variant font-body text-base mb-8 flex-grow">Precision-engineered engine and drive-train components for VST and Kamco power tillers, ensuring maximum reliability and field performance.</p>
<div className="flex justify-between items-center mt-auto">
<Link className="text-primary font-bold flex items-center gap-2 group/btn text-lg" href="/products/power-tiller-spares">
                                Details <span className="material-symbols-outlined text-xl group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
</Link>
</div>
</div>
</div>
</div>
</section>
{/* Applications Section */}
<section className="py-stack-xl bg-white" id="applications">
<div className="max-w-container-max mx-auto px-margin-desktop">
<div className="mb-20">
<h2 className="font-headline text-4xl md:text-5xl mb-6">Industrial And Agricultural Applications</h2>
<p className="text-on-surface-variant font-body text-lg">Our solutions power critical sectors across the region.</p>
</div>
<div className="grid grid-cols-1 gap-8">
{/* App 1 */}
<div className="relative group overflow-hidden rounded-2xl flex flex-col md:flex-row bg-surface-container-low industrial-shadow">
<div className="w-full md:w-1/2 h-64 md:h-80 overflow-hidden">
<img alt="Laterite Stone Cutting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUAu9JzYoTLLFDCabL_KVs85cGCB_yneN2HBoo4KLPaOKDUnULQfpoW5V1ffqqqMv3TER9ZHxFyhCvNXr6_8xtWNAa-DQPmpLXg40c1cU1P08_p4j5dI_oG5LsgzIrEUYw-07MSex_mJ-5N2qkdwOElu1m7txcARbMeIY_ZKKeyWurBk0lJGoeje06KBvM7PEnFh9mQir44ivFiXdBTREId5MfyzfFtLR5gVSw1YEEDSuh86wUPLzJo8aZSYV65iHve-LFwRl2lNP6Xw"/>
</div>
<div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
<h3 className="font-headline text-3xl mb-4 text-on-surface">Laterite Stone Cutting</h3>
<p className="text-on-surface-variant font-body text-lg">Focused on large-scale extraction and cutting solutions for the toughest quarry conditions.</p>
</div>
</div>
{/* App 2 */}
<div className="relative group overflow-hidden rounded-2xl flex flex-col md:flex-row bg-surface-container-low industrial-shadow">
<div className="w-full md:w-1/2 h-64 md:h-80 overflow-hidden">
<img alt="Agriculture Purpose" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhhhQ4dvLaawf_aEQ6gue7MBTHbzBOIGnMfCQHFqThleYXzF2q7vCZDY4iXGE3x8pK5LqT2AkIix0F6kIVkDQ5ZHrIjy_Ktwwwx8P99YxGZfzfs68r884trZiNBZPJp60t5WeCLwbAly1DnXVhJs5LBt6K9TY7cwcl5JRBw39iYRtnOLF0rFqXWzXJAECcmhaPEL_S-G9jRqy4Dv7SEedpkLS6S4875RcrG1M3llBA9DpoAgkzJemBu8jCx4LOcs4-Gx_sUeb1U9VznA"/>
</div>
<div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
<h3 className="font-headline text-3xl mb-4 text-on-surface">Power Tiller</h3>
<p className="text-on-surface-variant font-body text-lg">Focused on modern farming and power tiller applications to maximize agricultural productivity.</p>
</div>
</div>
{/* App 3 */}
<div className="relative group overflow-hidden rounded-2xl flex flex-col md:flex-row bg-surface-container-low industrial-shadow">
<div className="w-full md:w-1/2 h-64 md:h-80 overflow-hidden">
<img alt="Power Reaper" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY_uy57PCcRuVYt8cM-j6uQMdwHSm6u6PASkKwVvK6PyC5sPC29uARxpSEmvTnObAGoRx0JktoOixZTDhi2jx85IKYrlg4IYTO73eOuLVKjL97zECF5aGqU7XGJhPgHqvVLOEQAY8-0JFYhZUalyhQJd2Evo0DfMpsXKprKxxXPFLisbI65VrHG3-bY9rCiJP186Ff1BQ2AuFW7_7SNEwx_6gLINPHsP7Jyt0wLHbvyUPxBXFXsT1n80yItBU8PUgCegMMP7md7ypr0g"/>
</div>
<div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
<h3 className="font-headline text-3xl mb-4 text-on-surface">Power Reaper</h3>
<p className="text-on-surface-variant font-body text-lg">Focused on efficient harvesting and crop management with high-performance machinery.</p>
</div>
</div>
</div>
</div>
</section>
{/* Why Choose Us */}
<section className="py-stack-xl bg-primary text-white">
<div className="max-w-container-max mx-auto px-margin-desktop">
<div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
<div>
<h2 className="font-headline text-4xl md:text-5xl mb-12">Why Professionals Trust Universal Agro</h2>
<div className="space-y-10">
<div className="flex gap-8">
<div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shrink-0">
<span className="material-symbols-outlined text-white text-4xl" data-weight="fill">verified</span>
</div>
<div>
<h4 className="font-headline text-2xl mb-2">Genuine Spare Parts</h4>
<p className="text-white/80 font-body text-lg">We strictly supply OEM or high-grade equivalent parts that match original manufacturer specifications.</p>
</div>
</div>
<div className="flex gap-8">
<div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl shrink-0">
<span className="material-symbols-outlined text-white text-4xl" data-weight="fill">badge</span>
</div>
<div>
<h4 className="font-headline text-2xl mb-2">Authorized Dealer</h4>
<p className="text-white/80 font-body text-lg">Official partnership with leading brands like VST and Manikam ensures warranty and support peace of mind.</p>
</div>
</div>
</div>
</div>
<div className="relative flex flex-col items-center lg:items-start">
<div className="w-full rounded-3xl overflow-hidden shadow-2xl bg-white p-8 mb-8">
<img alt="Universal Agro Brand Graphic" className="w-full h-auto object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALGhARGPUtFIaClic1myC-0VoUW3wlwST2tuPL_hVcoa1mpJtTxUboS1l3XchYVNNCTpR0H8o63_C3xRf4QVqIWtu786-qgSGDsgD5aUSDmii4pPBSYos74DCyGwzljSJTJvMT_xZ05ziC8WnAyXJQLYsR4YS1FjgZDIvSdhbS8nHB_F3fiNMnwLhLckNAQebb_Swgq-ch4rEWc070nS-CXPfIul59YnZQKEnYeQHCCYIxRbk6XU96RyqbH0qTG6WD5PH82gIchRkhTA"/>
</div>
<div className="bg-white text-primary p-8 rounded-2xl shadow-xl inline-block">
<p className="text-5xl md:text-6xl font-bold mb-2">25+</p>
<p className="text-xs font-bold uppercase tracking-widest">Years of Expertise</p>
</div>
</div>
</div>
</div>
</section>
{/* Contact Section */}
<section className="py-stack-xl bg-surface" id="contact">
<div className="max-w-container-max mx-auto px-margin-desktop">
<div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
<div className="lg:col-span-3">
<h2 className="font-headline text-4xl md:text-5xl mb-12">Get In Touch</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="p-8 bg-white rounded-xl industrial-shadow">
<h4 className="font-bold text-primary text-xl mb-6">Ashok B</h4>
<div className="space-y-4 text-on-surface-variant font-body">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-2xl">call</span>
<span className="text-lg">+91 99946 10000</span>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-2xl">mail</span>
<span className="text-lg">rel.radiator@gmail.com</span>
</div>
</div>
</div>
<div className="p-8 bg-white rounded-xl industrial-shadow">
<h4 className="font-bold text-primary text-xl mb-6">Anand B</h4>
<div className="space-y-4 text-on-surface-variant font-body">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-2xl">call</span>
<span className="text-lg">+91 96005 90000</span>
</div>
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-2xl">mail</span>
<span className="text-lg">universalagro@yahoo.com</span>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
</main>
{/* Footer */}
<footer className="bg-primary text-white py-20">
<div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter">
<div className="col-span-1 md:col-span-1">
<span className="font-headline text-3xl text-white block mb-8">Universal Agro</span>
<p className="text-white/80 font-body text-lg leading-relaxed mb-10">
                    Your reliable partner for industrial spare parts and innovative stone processing solutions since 2008.
                </p>
</div>
<div>
<h4 className="font-bold text-xl mb-8">Products</h4>
<ul className="space-y-5 text-white/80 text-lg">
<li><Link className="hover:text-white transition-colors" href="/products/power-tiller-spares">VST Spares</Link></li>
<li><Link className="hover:text-white transition-colors" href="/products/power-tiller-spares">Kamco Parts</Link></li>
<li><Link className="hover:text-white transition-colors" href="/products/manikam-radiators">Manikam Radiators</Link></li>
<li><Link className="hover:text-white transition-colors" href="/products/lateral-stone-cutting">Stone Cutting Attachments</Link></li>
</ul>
</div>
<div>
<h4 className="font-bold text-xl mb-8">Quick Links</h4>
<ul className="space-y-5 text-white/80 text-lg">
<li><Link className="hover:text-white transition-colors" href="#about">About Us</Link></li>
<li><Link className="hover:text-white transition-colors" href="#applications">Applications</Link></li>
<li><Link className="hover:text-white transition-colors" href="/gallery">Gallery</Link></li>
<li><Link className="hover:text-white transition-colors" href="/#contact">Contact</Link></li>
</ul>
</div>
<div>
<h4 className="font-bold text-xl mb-8">Legal</h4>
<ul className="space-y-5 text-white/80 text-lg">
<li><Link className="hover:text-white transition-colors" href="#">Privacy Policy</Link></li>
<li><Link className="hover:text-white transition-colors" href="#">Terms of Service</Link></li>
</ul>
<div className="mt-12">
<p className="text-sm opacity-70">© 2024 Universal Agro Industrial Suppliers. Built for reliability.</p>
</div>
</div>
</div>
</footer>


        </div>
    );
}
