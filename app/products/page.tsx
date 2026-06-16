// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Simple interactivity for navigation and filters
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#') e.preventDefault();
            });
        });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* TopAppBar */}
<nav className="w-full top-0 sticky z-50 bg-background border-b border-outline-variant/60 shadow-sm">
<div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
<div className="font-headline text-2xl font-bold text-primary">Universal Agro</div>
</div>
</nav>
<main className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row gap-12">
{/* Sidebar Filter */}
<aside className="w-full md:w-64 flex-shrink-0 space-y-8">
</aside>
{/* Product Grid Content */}
<section className="flex-1">
<header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
<div>
<nav className="flex text-sm text-outline mb-2">
<Link className="hover:text-primary" href="/">Home</Link>
<span className="mx-2">/</span>
<span className="text-on-surface font-semibold">Catalog</span>
</nav>
<h1 className="font-headline-xl text-headline-xl">Universal Agro Catalog</h1>
</div>
<div className="flex items-center space-x-2 text-on-surface-variant">
</div>
</header>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">{/* Card 1: Lateral Stone Cutting */}
<div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="Lateral Stone Cutting" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSGmqZkYOgoPk_sNEpUPdlmh6kUfVqwlXHrpc9o2-4RhLa3gQMsvoqht-xNtEKHGTNeZ3u6yTsqpLLv-7tIqx6QATDuRgcqHd-HX1ghhPu1Hld-Z8UW6CgwYU4-E95N66ri4i5T2qgJj5ZpId9AYUjJMr_gD7G75k2JdiAtxOU2WyY5J9f30NpF5TQZ0DGW6_EQ5En9op7TP8V1R64IBO-qKnz8UWXpE7-xKoiCxtVT-EOoMsBxDRX5lMb6OG6xmTEYiU3dyMELQKpcQ" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">Laterite Stone Cutting</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Specialized</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">Precision diamond-tipped cutting attachments for infrastructure and stone processing.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/lateral-stone-cutting">
                            View Details
                            <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</Link>
</div>
</div>
{/* Card 2: Power Tiller */}
<div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="Power Tiller" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnC6zy4BH44vv4eS1VHkelkkCeMQN7sPh2LzHO3CPrgptzbPyoH80BDmEchZE8bjBtMmOc2m0IkvSN6z_DDmWUpZ6i0J_CAJRkp2dFdaBa1s9KMwnafAbpBpCU8s3rKo0H_2ErjdMnq-eTqDyxURRdgA9NfJ9cOqx6iVPPAqcPc_pKEicysp2MBBcIwQZX2ph27qqRHhFjex1NOPEOR1Bu1PU1W4fRIfix3OGLGq1pzL_DHFFA4BVeQiPT49sZyYSqYPo4qmtnTiHZdg" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">Power Tiller</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Heavy Duty</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">Multi-purpose agricultural machinery designed for efficient land preparation and transportation.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/power-tiller">
                            View Details
                            <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</Link>
</div>
</div>
{/* Card 3: Manikam Radiators */}
<div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="Manikam Radiators" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw_x_q3LQ-gGLelRQVW6oNO8P68I9w7qPaKpc4JgCE8zh9pAjVLX5qRMOCiZVT1eutUCTrH-p9VrkOYwCu4_ErGvcgGUZ_eHXLnF5LkIbFkhwCnEmjTnTJga72jKWk0ZvxC8rp8tbIeT45U0f2k4jdWRaQ9UHEmNLn7KZFy0XflTib6MOvTJgNQ0H3SRWp-XFb-eTKQuy9byLWE8ZGSX9S5KUjvfHnvoJZhNuV8pVgSIDgWO2MX6gnyOheaAnzDApYOZkbr31n3yvcDg" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">Manikam Radiators</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Performance</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">Heavy-duty industrial cooling solutions for high-performance agricultural machinery.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/manikam-radiators">
                            View Details
                            <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</Link>
</div>
</div>
{/* Card 4: Power Reaper */}
<div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="Power Reaper" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY_uy57PCcRuVYt8cM-j6uQMdwHSm6u6PASkKwVvK6PyC5sPC29uARxpSEmvTnObAGoRx0JktoOixZTDhi2jx85IKYrlg4IYTO73eOuLVKjL97zECF5aGqU7XGJhPgHqvVLOEQAY8-0JFYhZUalyhQJd2Evo0DfMpsXKprKxxXPFLisbI65VrHG3-bY9rCiJP186Ff1BQ2AuFW7_7SNEwx_6gLINPHsP7Jyt0wLHbvyUPxBXFXsT1n80yItBU8PUgCegMMP7md7ypr0g" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">Power Reaper</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Harvesting</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">Automated harvesting solutions for high-yield efficiency in various crop types.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/power-reaper">
                            View Details
                            <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</Link>
</div>
</div>
{/* Card 5: NBC Bearings */}
<div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="NBC Bearings" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW2XZ_p31OQ4Zj5YlF3cIoQcoKXqiiOS_tdHuPSB6gvXe5CvGb9UoBBWeSnKpxxwmkzca392wWCOzsWWsl6NY2iq3JEgTCHE7tAQg_YDXPcAxbkYlD2JlC5V7m_yWHBaZeIMb8hEDXVpMwBsrKz9vwui1mrSFgERyIP2VnaA9UOx2cuDZl-DlYKsgXHFLtDvSqhd3D9YihuN7noe447xvmodX8reI1btJwomBE2EIa5HmqIpyZ5m8rj1hqUtel2AAegtrPDjfcHn_HBA" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">NBC Bearings</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Precision</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">World-class friction-reduction solutions for all rotating machinery and equipment.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/nbc-bearings">View Details<span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></Link></div>
</div><div className="group bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden product-card-hover transition-all duration-300">
<div className="aspect-[4/3] bg-surface-container overflow-hidden">
<img alt="Power Tiller Spares" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBucIKBNmN_Z7L9MU54_Da9r9yBAIHOxG7b99USrISnJ2klixFt59T2RCDogS8fwm0OACZmN49b0lLkQ8IvGazFtWq4myVxWs4-KNXzovLhz6lyfAUjK54MomsA3kMGSctcr4zxvG5o_mFIMRZG4xGSncducxqpiADu4UcqJWH5qHhHvcWfFMDlsoa-JJ32UnYCI3ZMYhUoiIm4dDD_OV5izyrkAs5Ipl5lccQpk695pMYLtqCiltMmBaxJy-H1jGBti3PcXAdSgcGkVQ" />
</div>
<div className="p-6">
<div className="flex justify-between items-start mb-2">
<h2 className="font-headline-md text-xl">Power Tiller Spares</h2>
<span className="bg-primary/10 text-primary px-2 py-1 rounded text-[10px] font-bold uppercase">Industrial Grade</span>
</div>
<p className="text-on-surface-variant text-sm mb-6 line-clamp-2">Precision-engineered engine and drive-train components for VST and Kamco power tillers, ensuring maximum reliability and field performance.</p>
<Link className="flex items-center text-primary font-bold text-label-sm group-hover:underline decoration-2 underline-offset-4" href="/products/power-tiller-spares">
                            View Details
                            <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
</Link>
</div>
</div></div>
{/* Pagination/Load More */}
<div className="mt-16 flex justify-center">
</div>
</section>
</main>
{/* Footer */}
<footer className="w-full py-12 bg-surface-container-highest mt-12">
<div className="flex flex-col md:flex-row justify-between items-start px-8 max-w-7xl mx-auto gap-12">
<div className="space-y-6 max-w-sm">
<div className="font-headline text-xl text-on-surface font-bold uppercase tracking-tight">Universal Agro</div>
<p className="text-on-surface-variant font-body-md">Empowering the agricultural and industrial sectors with precision engineering and reliable spare parts since 2000</p>

</div>
<div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
<div>
<h5 className="font-bold mb-6 text-on-surface">Products</h5>
<ul className="space-y-3">
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Power Tillers</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Spare Parts</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Cutting Tools</Link></li>
</ul>
</div>
<div>
<h5 className="font-bold mb-6 text-on-surface">Company</h5>
<ul className="space-y-3">
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="/about">About Us</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Our Dealers</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Careers</Link></li>
</ul>
</div>
<div>
<h5 className="font-bold mb-6 text-on-surface">Resources</h5>
<ul className="space-y-3">
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Support</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Warranty</Link></li>
<li className=""><Link className="text-on-surface-variant hover:text-primary hover:underline decoration-primary transition-all" href="#">Blog</Link></li>
</ul>
</div>
</div>
</div>
<div className="border-t border-outline-variant/30 mt-12 pt-8 max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-xs text-on-surface-variant uppercase tracking-widest gap-4">
<p className="">© &nbsp;UNIVERSAL AGRO INDUSTRIAL. ALL RIGHTS RESERVED.</p>
<div className="flex space-x-6">
<Link className="hover:text-primary transition-colors" href="#">Privacy Policy</Link>
<Link className="hover:text-primary transition-colors" href="#">Terms of Service</Link>
<Link className="hover:text-primary transition-colors" href="#">Cookies</Link>
</div>
</div>
</footer>




































        </div>
    );
}
