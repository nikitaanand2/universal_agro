// @ts-nocheck
"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Page() {

    useEffect(() => {
        const runScript = () => {
            // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.gallery-card').forEach(card => {
        observer.observe(card);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('close-lightbox');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentIdxText = document.getElementById('current-idx');
    const totalIdxText = document.getElementById('total-idx');
    
    let currentIndex = 0;
    const galleryItems = Array.from(document.querySelectorAll('.gallery-card img'));
    totalIdxText.textContent = galleryItems.length;

    function openLightbox(index) {
        currentIndex = parseInt(index);
        updateLightboxContent();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function updateLightboxContent() {
        const targetImg = galleryItems[currentIndex];
        lightboxImg.src = targetImg.src;
        currentIdxText.textContent = currentIndex + 1;
        
        // Simple animation trigger for image switch
        lightboxImg.classList.remove('animate-scale-up');
        void lightboxImg.offsetWidth; // trigger reflow
        lightboxImg.classList.add('animate-scale-up');
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        lightboxImg.src = '';
        document.body.style.overflow = '';
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateLightboxContent();
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxContent();
    }

    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', () => {
            openLightbox(card.getAttribute('data-index'));
        });
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });
    
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.id === 'lightbox-content') {
            closeLightbox();
        }
    });
        };
        const timeout = setTimeout(runScript, 100);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className="bg-background text-on-background font-body w-full overflow-x-hidden min-h-screen">
            
{/* TopNavBar */}
<header className="w-full sticky top-0 z-50 bg-surface dark:bg-surface-dim border-b border-outline-variant/60 dark:border-outline/30 shadow-sm">
<nav className="flex justify-between items-center h-20 px-8 max-w-screen-2xl mx-auto">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="agriculture">agriculture</span>
<span className="font-headline text-2xl font-bold text-primary dark:text-primary-fixed-dim tracking-tight">Universal Agro</span>
</div>
<div className="hidden md:flex items-center space-x-8">
<Link className="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary transition-colors font-body text-sm" href="/">Home</Link>
<Link className="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary transition-colors font-body text-sm" href="/about">About Us</Link>
<Link className="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary transition-colors font-body text-sm" href="/products">Products</Link>
<Link className="text-primary dark:text-primary-fixed-dim font-bold border-b-2 border-primary font-body text-sm" href="/gallery">Gallery</Link>
<Link className="text-on-surface-variant dark:text-on-secondary-fixed-variant hover:text-primary transition-colors font-body text-sm" href="/#contact">Contact</Link>
</div>
</nav>
</header>
<main>
{/* Hero Section */}
<section className="relative py-24 overflow-hidden bg-surface-container-lowest">
<div className="max-w-screen-2xl mx-auto px-8 relative z-10">
<div className="max-w-3xl">
<span className="text-primary font-body text-xs uppercase tracking-[0.2em] mb-4 block font-bold">Industrial Portfolio</span>
<h1 className="font-headline text-6xl md:text-8xl text-on-surface leading-[1.05] mb-8">
                    Industrial Excellence <br /><span className="italic text-outline">in Action</span>
</h1>
<p className="font-body text-lg text-on-surface-variant leading-relaxed mb-12 max-w-xl">
                    Discover our comprehensive range of agricultural and industrial solutions. From field-tested tillers to precision-engineered components, our machinery is built for the most demanding environments.
                </p>
<div className="flex items-center gap-4">
<div className="w-12 h-[1px] bg-outline"></div>
<p className="font-body text-sm text-secondary tracking-wide uppercase">Scroll to explore our work</p>
</div>
</div>
</div>
{/* Atmospheric accent */}
<div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
<span className="material-symbols-outlined text-[40rem] text-primary" data-icon="settings_input_component">settings_input_component</span>
</div>
</section>
{/* Gallery Grid */}
<section className="py-24 max-w-screen-2xl mx-auto px-8">
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-grid">
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="0">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4TJDNIsF3-pdhJ0F5xzG209wsNr42Za3D0DQhjjJS3fbHYHFpfdZrC8Tj0yxPFyAN18hlJSIGVJE5AkOZLIf1orH49ozRZuWb0oiE7b70_kcVjNNXZA32kgAtgCYOX7YMxEmQ0aPR6d-bY1Hrkk5DIuEXp7ABHLDOzxYvLgLVxzOWQB68uJ5Ercx0PCJx4yWjmL-GCLaiplYsn6rY7-CSMltXpaD2j3HHLg8z30Jp87e8VR1SHHwf7Zn0bHhnZSPV606pQuntguw" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="1">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDikhfOgf_x4Sk0LC981XjNOmcD_OYA_r4H6XtZHU-cTldL2hxVRGyXuLsaoECCVi4BdiAveqqLV43ReZeF4M4youXTZdgabgVvgPRkIj5EIjJoF0XH_2Oo3MODZFVH8htOvZpa1xVyvbx21RRlendAKuVmUYjc383iKGxIH3693laPEkVJgogkckpBnJRw1yRICRDqRbGvDqcfvYYQ0E-jTZQI4anNpTqd0eoG5va6MusM5HNbbMe4CpaC7bBJVWn7tWMzgSZ7WKY" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="2">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD678ZKoo43-zTpDN9DiCzlWeF8gJOW7FbghXkjiz8fElE3vZdXcA0Pv27A3BEkYIxFy3-bjhnPauHKNxhUuEmHXwX2OW0Vj1h91Xi-NNkZRimsPiP6TEzLQ1bLcfqFRvVXcXqMeJWaxiSqyEpSFxoNaIAioitwioni_kwK74MVNJ7VrLb0FZvU8X_wLVDOcerMG6RmGsYSwNWG3rtQWPPRCJKzXRqKH_7Kicqp1riIFkccodDt5mipQB9ndH9nzZcPy3yV9gNBNUY" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="3">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq0aYe3YjIrMNpLxRx2wDIAYuXe4EgNfQss5ZozgswGBZIT5z8hpejam_o8FUQTU5JyrKSrrxqpNS02L3VQP7cTpczbII-TnWE1C3ptCnm63qpQHbV67PxLwGPB_fvZgFRddFZj6oK859HFb3Rw0nsLQ-Q47TbCAlffTL8u6vv-JhFqfoXlm2GXFvHE2MFvEnN8F2ebfSzrkabkKk6tBi9gkjuSoI1v1_glCpeHaUXdVRiYwdFxB6P6VNSRMmt4lb2XQURZs43X0A" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="4">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV6xVkTxO-1STjSN6-sAXfj90RM3Fqkz_NGYaW2TFHVzBxxB238sls8qisPbwe3b5w9N1Ug02JYGU0qdoT1heeQlCXitenHIjoVFun9VLaNJE1H0Gc3R2IsaZ2ea4vyPIFe8-xVtkyU0qfoncHEeGAONaGWadsLQbQ_sttnRttU2d1rjl1Apn9-g9HyV6dYgDAcq0j_d5jc2YdZIvaTd8cAOjA6SiZ4bCx-z_K_2cqILji5HJm8cLVTi1_6WixINU7LmEau3NfJhI" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="5">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9H5oy-aWlCd25XJmYBx5BP5jeqJUUzulb-TXYp2sP3IVqexXKmlTWUvR_jw87R98llJ4HF3jPWtX5wm-HJpIiieLKkX7kRF900NrWTjRG5LqNl1l-ftlhgI_0yLzUDPVosz594coC7wdroflZaTisNlUHEt4CS5CRm0v6xglRD3is4uf6HMEvyvn-1tohThjyarAHgtlf4zeecWvUyvvMPBv55z9rsd_sxAvorJLTtjDBHVhqRvGPlr-EGN8Cj6Zj7SpAZXW5JTs" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="6">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDghvqegCjm3nQyFU2-wa9bJXTXxpXmC71XMoNqp-yYRxLDlNuk1sjSJU0tSjl1bQb--fNMC5S2Xa-YrHf8iy14C5LUpLlZo9pBgHsixWNkgAk9Qyv4zteLw6nyWIBRAzIb2gEw_3XJ5pokcFQUTgs1xyCo_mondVQ-fecW5ffhpd4xa6MvkO0riKNO_tS_nfZ9eFi82UaxURVztplMB52gs986DUh8wWS8GA7Z1LNgjVHZBppV7TvJIBfC6ARUXqW-0FwYsTS7rkc" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="7">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJwAfRkdIdawI6oI6vpujv0Nx7KYgEhWwgNAV2Tz92GPUS0y8Y7N4lJChdl61DUksk3p9Y5v2z2xf6KwIrEy7RI0AoP3WFJJV8LrkYFonu3pP0I2_VPih_YJWIg3izr3olx2pibdO0WOZrGZ30t2bsGpatCc49-ScKwpIAtUZ0ucNNZyM35wRuxqapUrpwWkottoj7yNBGlx1ZY6K5Uwqx33jLeo7BwxF-Av6dudCQcUQy5L4U3U09Rn2HM9YsmximECgqABwAYlc" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="8">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzUEllqzD62G4IZfN9tPZ0Jaho06YXjYlOFEPVzxNfib5OZgP45NW3n6gdm7TMUXsdZ1pcVDD90kkICmjEwS0mYE7PbjaEEM0LLNDTu-jqI8hVm565AqmupIrjqI8qCnHQDUKZxauj7NJYXDF0u73GT-Xb7sXWgGVSwue5djPDoEB9hQ5u5f-CrJ3d3LWMeCjMOIEKOQ617dXVOOebIjZfwZXSFteKCcAdADs_lxDxQbO6vGuKYZusK5iupyAbY-Xz5ip67PBwVvg" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="9">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcKKgeNPiqjZId7nPHBTc9-fMeFkQMsKj0BiLBcKalqlQPL5YSTwh3EmFhg2S4AXwg1BIVU_kxmV7oEvRHEXgzNDH_c8BRQx3Fjsz2JFCgpoPG4HVyQvyxxZW59P8eKvhBYD0B0WTkLbzSdG_walSBxTGUtN8Rv9DrGvtdBRAWJOIeNeHPrh18DnCrLGFhi8LZ2PFUk20JKF_uNkBBy5KZRCb3-chz3sOSyduUwIeb9GR4HGHcQ65K0zsfc22iUemBTIrdfy8egRI" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="10">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUeHkfMxq99ADLNp9CmuqmZB_ULtkcR3FmKNpLhfdPPQKCyLOCJ2NyR6nFjdHnuasdw_JGkiydOhIVZ_msxJfyH8xiLob37fec2l36SJvlIxHZ4YtFJKTq45GNKDxZV-_nVMUHWSxGCS-eZHw5cAVpjTQfGdBSoEm-SpyQhuohAFv0KdZgGpWK9RWP4y4mT44KvDRrB_NfDjFFPeSLYunyG8c4Kbpud58ooCIxh5ApzIxGn1slREQeDaMERJvyOPlATZCDsQcR0Mw" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="11">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5pMsXHxARL_aIevchfVd7P587EjdvLJQDosRPwLKyYKVTCCFtUQaL75Eow7J7T0qqgKlOG0uqu7a4UKbF-jldMKlAFhES2som1kjw5CBakjPudgNFv9NNZ3nXdYRfhcSe4059hnQbx3O9NeUePg-kEqhvQYwVXYqQPWjEfQqHv3QadxRzZVCJK2hLOq7yjBtq0EcjzGDgC7kwiFvIwg_c49gtiHZAoP7jhb4p3UVlW5ecAYbVg5aezRkJm4nLm1n1vGOlAaKE2cQ" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="12">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD02tf7-qWLo1gpowZi3fjJeusgruZnVV0S6lIcocTm6dw1l2fvinO75QlMKTaAztxYpWwufrOExvYBYq3sxvomNK9mi9gwenNdsnvpvuVXR-aGFDi9qnRL-YKQuAlAPQ-rONJ9lO4Ayz-lfIzknuEy-yI0Snr2jOBByv7lDePvcpC8xPUxINPjq7f9X-YV5bFjpd4i-dfFLoqaQEtLeNP0raD8oy8vVatCKbKBV3EIhQfc8HmpDGjd-ZY_ZU8gJFcAYC8GSm9K96U" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="13">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQieBKsKMQp9Jna3HryiepnIkjvmXk3uC7vHTh0cUWRL9RdltiEI_3c2YVHkK1yyqNjVgrcvcapjDJ6f3olELJfaQl-Ipuu7aehDocnT5mranb9Jb_UH1Ed4r_T1YDthhgY_wLIDG63C0LAYN0vMBoLf_lukJKtesfc-iU6bNVRek38wUSDY9m2pS3JrEjvslCceNqPe2oByBO7sbb9dFmhgcfsmVYdiFnn7PqxjyzvBP5UEV0-E9MFErxlV9bY-upVvisIoZ4IWk" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="14">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAfaX5XLNgO8zA7Y7IFyQEy1DNN2imvEbDT96BDDBPfhDQuXZGe7pE4IZFa8A15nFo_xUgxKH3m4Z5ntNCUmZIFsx9fG6lVKhWS9ozcLHUIhvpjzNIpOd853egUtPZv0KgXZldLGCJimAwwQJkn8rbi_FvgQpzNBtn3JpKvKy8LiE9s5wJJv9iAhOJ0DqHz8KBsldqH1MLuMezA0gKBAD-iFWuqRcYMTX1TYhdiqNEe6-cFc4y-Q8d_tOXKCaCkbURjkOQZhJeBuk" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="15">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKt0prWT655lYhxfgaODIdclz-WIDr1tt6xTlQDoVwFyIUGXkjeIeiDcLk8eisXi8jAdNwZGssm8VGobx3zNnaMlfYIVXZCp9hyDb11tnGLtrIcapAeTG1gjLT66m-F4Tp_hY_NLORg9lhE1HcXLvP-jh1sxH4PfECXD5gR8lqb5mtub6tQxP1c6iUHVojdQ9QnFM7viSkeTVQL9m-mQOfbnmW1zvJvcHSHIEH5zQTHfeHedvPv642VtRbHwo-WVV8uxaAAEqJ2tc" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="16">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw1imOwqNM6MjHubInnp3q-NaQsikfxPWPb80xq5gvr00Rb9Cwbf2ix0NWzEgnjP-10JIWggIE97XN6-Q-_f295lYvjOjztR5UlB7t9JyuMnPsRYTP8pGuXxL6Ev-D_Sz0GNjt7rpegrp8LqCzXR_jUctu8KvCW2zGNN20k_5e7iG_wIseXb7K1pLFG2elm1igwRHjbl8ntJN-khmBq0OynbqlaiRlSFsEZEXrjrR48lSWO1FoerZKWLI7x9S8ng9kN_TMmxcCfSk" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="17">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDck_kNU0ohWHjM8wB22Ckt6zDclbuaT961w4dj7SIgItY5WjY0Lqw94Tt2_1jTPEnX8jC2ySQTzidf5pGxm968cWcLKyZ1llBT8VLsc9bvMx-MWIqbOZ3tGhI41KElHlZbZmJ_McFzbHNpsloRyFYknnetJ4RyE32Ml9OQ0p94RwrgBBFzQbtH-3dTxCX5cLVs1JToTmqcL97ipYtINJ4Kthlme-BaDB5ICIyavEoIDB1mSVq5ZmvY6PlkaYD2fm999oPO5UYD7GY" />
</div>
<div className="group relative overflow-hidden rounded-xl bg-surface-container-low soft-shadow gallery-card transition-all duration-1000 aspect-square cursor-pointer opacity-100 translate-y-0" data-index="18">
<img alt="Industrial Component" className="w-full h-full object-cover transition-transform duration-700 ease-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-7e-7yBHrDGvzjqVdER_IRgF5Epi70N3UDWumEaiMj8s0B1AEUjh9afW3qVukJVSli0wI2wUBetPiw2TIEN4T33Zw5EtHlN7fd74tvJ7pSGfMSPnUtDJlUM29AL9usEHuUJec0mpxCDomm_9IC4yvfE_6QnpLdLP4C8PoXDRq1fyBR3KKe79BDRwnyBf91M3gErF1UMpqAQMjb5tZuneqUFONvqrSQdV3iPzvVv0cBf8q6SHKVDWpIfI8O8rNRnXYnK7BojBP2qc" />
</div>
</div>
</section>
</main>
{/* Lightbox Modal */}
<div className="fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-on-surface/95 backdrop-blur-md animate-fade-in" id="lightbox">
{/* Close Button */}
<button aria-label="Close lightbox" className="absolute top-6 right-6 text-white hover:text-primary transition-all p-2 z-[110] bg-on-surface/50 rounded-full hover:scale-110" id="close-lightbox">
<span className="material-symbols-outlined text-4xl">close</span>
</button>
{/* Navigation Arrows */}
<button aria-label="Previous image" className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-all p-4 z-[110] bg-on-surface/20 hover:bg-on-surface/40 rounded-full group" id="prev-btn">
<span className="material-symbols-outlined text-5xl md:text-6xl group-hover:-translate-x-1 transition-transform">chevron_left</span>
</button>
<button aria-label="Next image" className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-all p-4 z-[110] bg-on-surface/20 hover:bg-on-surface/40 rounded-full group" id="next-btn">
<span className="material-symbols-outlined text-5xl md:text-6xl group-hover:translate-x-1 transition-transform">chevron_right</span>
</button>
{/* Main Image Container */}
<div className="max-w-7xl w-full flex flex-col items-center justify-center h-full relative" id="lightbox-content">
<img alt="Full size view" className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-scale-up border border-white/10" id="lightbox-image" src="" />
{/* Optional Image Counter/Info */}
<div className="mt-4 text-white/60 font-body text-sm tracking-widest uppercase" id="image-counter">
<span id="current-idx" className="">1</span> / <span id="total-idx" className="">19</span>
</div>
</div>
</div>
{/* Footer */}
<footer className="w-full py-12 bg-surface-container-low dark:bg-surface-container-lowest border-t border-outline-variant/60">
<div className="flex flex-col md:flex-row justify-between items-center px-8 max-w-screen-2xl mx-auto gap-6">
<div className="flex flex-col items-center md:items-start gap-4">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-2xl" data-icon="factory">factory</span>
<span className="font-headline text-xl text-on-surface dark:text-on-surface-variant font-bold">Universal Agro</span>
</div>
<p className="text-on-secondary-container/80 font-body text-xs uppercase tracking-widest text-center md:text-left">© &nbsp;Universal Agro. All rights reserved. Industrial Grade Reliability.</p>
</div>
<div className="flex flex-wrap justify-center gap-8">
<Link className="font-body text-xs uppercase tracking-widest text-on-secondary-container/80 hover:text-primary hover:translate-x-1 transition-all opacity-90 hover:opacity-100" href="#">Privacy Policy</Link>
<Link className="font-body text-xs uppercase tracking-widest text-on-secondary-container/80 hover:text-primary hover:translate-x-1 transition-all opacity-90 hover:opacity-100" href="#">Terms of Service</Link>
<Link className="font-body text-xs uppercase tracking-widest text-on-secondary-container/80 hover:text-primary hover:translate-x-1 transition-all opacity-90 hover:opacity-100" href="#">Service Centers</Link>
<Link className="font-body text-xs uppercase tracking-widest text-on-secondary-container/80 hover:text-primary hover:translate-x-1 transition-all opacity-90 hover:opacity-100" href="#">Distributor Login</Link>
</div>
</div>
</footer>




        </div>
    );
}
