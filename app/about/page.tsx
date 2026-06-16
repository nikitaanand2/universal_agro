// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Simple scroll interaction for the navbar
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('py-2');
                header.classList.remove('py-4');
            } else {
                header.classList.add('py-4');
                header.classList.remove('py-2');
            }
        });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* TopNavBar */}
<header className="fixed top-0 w-full z-50 bg-surface/90 dark:bg-surface-dim/90 backdrop-blur-md shadow-sm border-b border-outline-variant/60">
<nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto transition-all duration-300 ease-out">
<div className="font-headline text-2xl font-bold text-primary dark:text-primary-fixed-dim">Universal Agro</div>
<div className="hidden md:flex items-center space-x-8"><Link className="font-body text-label-md text-on-surface-variant hover:text-primary dark:text-on-secondary-fixed-variant transition-colors" href="/">Home</Link><Link className="font-body text-label-md text-primary dark:text-primary-fixed-dim border-b-2 border-primary pb-1 font-bold" href="/about">About Us</Link><Link className="font-body text-label-md text-on-surface-variant hover:text-primary dark:text-on-secondary-fixed-variant transition-colors" href="/products">Products</Link><Link className="font-body text-label-md text-on-surface-variant hover:text-primary dark:text-on-secondary-fixed-variant transition-colors" href="/#contact">Contact</Link></div>

</nav>
</header>
<main className="pt-16">
{/* Hero Section */}
<section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover" data-alt="A wide cinematic shot of a vast golden wheat field at sunset with high-end modern agricultural machinery operating in the distance. The lighting is warm and ethereal, casting long shadows and highlighting the dusty sienna tones of the earth. The sky is a mix of burnt orange and soft linen colors, creating a premium industrial yet natural atmosphere consistent with a luxury engineering brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOlQSno9-ot3dL6LVmqzESgpktU7ptffBA7_MHM1zZWnFK-OFAsc7OMeFVvt3jEGvEmgDbLMoPy9wGHD0iPg1yGSVqd0zkWQ8ZhLEEyQQsi9tbgfnnbEv2reIsulXuT37L_2HerVzcyBWShT6qL97IjXmZ58QmXcl5iuq6cCgf3SOFyMUEPPiWBDSGVjNfNnl2F7uOoSSuB-dRmXqK_cbbOUt2g_TbzNX0mjFmZLk6pX8IyL3LMYrK73skokDZj12MmIZOROOU0hIUJQ" />
<div className="absolute inset-0 hero-gradient"></div>
</div>
<div className="relative z-10 text-center px-6 max-w-4xl">
<h1 className="font-headline text-5xl md:text-7xl text-white mb-6 leading-tight"><br /></h1>

</div>
</section>
{/* Our Story Section */}
<section className="py-24 px-8 max-w-7xl mx-auto">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
<div>
<span className="text-primary font-label text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Legacy &amp; Vision</span>
<h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-8">Our Story</h2>
<div className="space-y-6 text-on-surface-variant text-lg leading-relaxed"><p className="">Founded in 2000, Universal Agro has established itself as a trusted leader in the power tiller spare parts industry. What began as a wholesale business has grown into one of India's leading suppliers of premium-quality spare parts suitble for indian and chinese power tillers.</p><p className="">With over 25 years of industry expertise, we are committed to delivering reliable products that support the performance, durability, and efficiency of agricultural machinery. Our extensive product range, combined with consistent quality standards and customer-focused service, has earned the trust of dealers, distributors, service centers, and farmers across the country.</p><p className="">The rapid advancement of agricultural mechanization has significantly increased the demand for farm machinery and high-quality replacement spare parts. While manufacturers primarily focus on producing and supplying machinery, the availability of reliable spare parts often remains limited, leading to operational delays and increased maintenance challenges for farmers.<br /><br />Recognizing this gap, Universal Agro has dedicated its expertise to ensuring the consistent availability of premium-quality power tiller spare parts. By maintaining a comprehensive inventory and delivering dependable products, we help dealers, service centers, and farmers keep their equipment running efficiently, minimizing downtime and maximizing productivity.</p><div><br /></div><div><br /></div><p></p><p className="font-bold">Driven by Quality. Powered by Trust.</p></div>
</div>
<div className="relative">
<div className="aspect-square rounded-xl overflow-hidden shadow-sm">
<img className="w-full h-full object-cover" data-alt="A detailed macro photograph of industrial machine gears and mechanical parts with a warm sun-baked linen finish. The lighting highlights the precision craftsmanship and earthy tones of the metal components. The composition is artistic and minimalist, showing the intersection of heavy engineering and refined design, set against a blurred background of a modern manufacturing facility." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWdKFSxRxUV0ST5_dIXPZXvRepoA0lCJSvZNo9QddQBUgwbwFxNkUME3zUtpaeyAw7YtalRWqigC_uG6KxNC8-rEmEfCxevuDDKH8jrGhGK5m9egXeg297by3bA1NyqhsjaO6l7yTjF1lLhsfqN4DnjjNViHUUWb6CBnE8-Nag0zqf9igm9B5QfL7rESMc60awfbry8pA7spj9Q8Z011dJ4VU3H1rDvQeE2FxrxLU3oTLpckYnXdNyncVurxp2vyo_ZegjVFf5V6YTgA" />
</div>
<div className="absolute -bottom-6 -left-6 bg-primary text-on-primary p-8 rounded-lg shadow-xl hidden md:block">
<p className="font-headline text-4xl font-bold">25+</p>
<p className="font-label text-sm uppercase tracking-wider">Years of Innovation</p>
</div>
</div>
</div>
</section>
{/* Core Values Section */}
<section className="bg-surface-container-low py-24 px-8">
<div className="max-w-7xl mx-auto">
<div className="text-center mb-16">
<h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">Our Foundations</h2>
<p className="text-on-surface-variant max-w-2xl mx-auto">The principles that guide every part we manufacture and every partnership we build.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Value 1 */}
<div className="bg-surface p-10 rounded-xl shadow-[0_2px_16px_rgba(58,48,42,0.04)] border border-outline-variant/60 hover:-translate-y-1 transition-transform duration-300">
<div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-primary">verified_user</span>
</div>
<h3 className="font-headline text-2xl text-on-surface mb-4">Reliability</h3>
<p className="text-on-surface-variant font-body">Engineered for the long haul. Our parts are tested under extreme conditions to ensure consistent performance when it matters most.</p>
</div>
{/* Value 2 */}
<div className="bg-surface p-10 rounded-xl shadow-[0_2px_16px_rgba(58,48,42,0.04)] border border-outline-variant/60 hover:-translate-y-1 transition-transform duration-300">
<div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-primary">precision_manufacturing</span>
</div>
<h3 className="font-headline text-2xl text-on-surface mb-4">Precision</h3>
<p className="text-on-surface-variant font-body">Micro-millimeter accuracy in every component. We believe that true power lies in the perfect fit and seamless mechanical integration.</p>
</div>
{/* Value 3 */}
<div className="bg-surface p-10 rounded-xl shadow-[0_2px_16px_rgba(58,48,42,0.04)] border border-outline-variant/60 hover:-translate-y-1 transition-transform duration-300">
<div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-6">
<span className="material-symbols-outlined text-primary">handshake</span>
</div>
<h3 className="font-headline text-2xl text-on-surface mb-4">Partnership</h3>
<p className="text-on-surface-variant font-body">We don't just sell parts; we fuel businesses. We work closely with distributors to ensure they have the tools to succeed globally.</p>
</div>
</div>
</div>
</section>
{/* Our Impact Section */}
<section className="py-24 px-8 max-w-7xl mx-auto text-center">
<div className="mb-16">
<span className="text-primary font-label text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Proven Results</span>
<h2 className="font-headline text-4xl md:text-5xl text-on-surface">Global Scale, Personal Expertise</h2>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
{/* Impact Card 1 */}
<div className="group relative overflow-hidden rounded-xl bg-primary aspect-[16/9] flex items-center justify-center text-on-primary p-12">
<div className="absolute inset-0 opacity-20 transition-transform duration-700 group-hover:scale-110">
<img className="w-full h-full object-cover" data-alt="A sophisticated industrial laboratory setting with engineer tools and high-performance agricultural parts on a workbench. The lighting is warm and professional, emphasizing a mood of long-standing expertise and high-tech development. The color palette is dominated by burnt sienna and warm linen tones, reflecting the premium engineering legacy of the brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL_2n0dVVXe32GCijQ3aftDn5tHYRwzla-EEnC3r1jcTjFotaqzea7ojfoIRHvJNxXLj65Ie1OlKLe0sLYxmqVAqRcc66JFsyl6i41VCn9MsCIQH-5_djutkPd7bHyhFrksuKGkrO2zFRoctTbLn75cuaCTvK4Mqa1E7kzVkSBX2aOCXkwWFNpkybGORdPJ4kq9PvlbNBzt-huOTRwV0ofg1fX3hkilk_oWJw3L3GYTEvlmSyzhctSCTE-MwRxA_nXQAkR68Mdn04" />
</div>
<div className="relative z-10">
<div className="text-6xl font-headline font-bold mb-4 italic">25+</div>
<p className="text-xl font-body font-medium uppercase tracking-widest">Years of Combined Expertise</p>

</div>
</div>
{/* Impact Card 2 */}

</div>
</section>
{/* CTA Section */}

</main>
{/* Footer */}
<footer className="w-full mt-auto bg-surface-container-low dark:bg-surface-container-lowest border-t border-outline-variant/30">
<div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 max-w-7xl mx-auto gap-6 transition-all duration-300">
<div className="flex flex-col items-center md:items-start gap-2">
<div className="font-headline text-xl font-bold text-on-surface">Universal Agro</div>
<p className="font-body text-label-md text-on-secondary-fixed-variant">© Universal Agro Industrial Solutions. All rights reserved.</p>
</div>
<div className="flex gap-8">
<Link className="font-body text-label-md text-on-secondary-fixed-variant hover:text-primary underline transition-all opacity-100 hover:opacity-80" href="#">Sustainability</Link>
<Link className="font-body text-label-md text-on-secondary-fixed-variant hover:text-primary underline transition-all opacity-100 hover:opacity-80" href="#">Privacy Policy</Link>
<Link className="font-body text-label-md text-on-secondary-fixed-variant hover:text-primary underline transition-all opacity-100 hover:opacity-80" href="#">Compliance</Link>
<Link className="font-body text-label-md text-on-secondary-fixed-variant hover:text-primary underline transition-all opacity-100 hover:opacity-80" href="#">Careers</Link>
</div>
</div>
</footer>


















        </div>
    );
}
