import json
import urllib.request
import re
import os
import ssl

SCREENS = {
    'f2ba323a55244bcfba4b0421914a02e0': {
        'path': '/Users/nikita_anand/universal_agro/app/products/lateral-stone-cutting/page.tsx',
        'url': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1NDRkMDY5ZmUwMWIwMWVlNWM2ODQyMDQ3OTUzEgsSBxCZzMTq3gEYAZIBIwoKcHJvamVjdF9pZBIVQhM3NjI5MDY4NTUwODU3MzgxNjM0&filename=&opi=89354086'
    },
    '57db11b528cb43a6876c4472e30fa390': {
        'path': '/Users/nikita_anand/universal_agro/app/products/power-tiller/page.tsx',
        'url': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzkxZGRjNDY0YmFkMzQ3OWFiMGQ0ZTk1YTZkOTliNjJkEgsSBxCZzMTq3gEYAZIBIwoKcHJvamVjdF9pZBIVQhM3NjI5MDY4NTUwODU3MzgxNjM0&filename=&opi=89354086'
    },
    '38d5e3d22afd44cd9aad88cfe140689a': {
        'path': '/Users/nikita_anand/universal_agro/app/products/manikam-radiators/page.tsx',
        'url': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzljM2JhZTdiNmY5ZjRhMDlhZDQ4MTFlY2VlOWVhYTkzEgsSBxCZzMTq3gEYAZIBIwoKcHJvamVjdF9pZBIVQhM3NjI5MDY4NTUwODU3MzgxNjM0&filename=&opi=89354086'
    },
    '48982c57c2dc4753bbd70a2ea2d06ee4': {
        'path': '/Users/nikita_anand/universal_agro/app/products/power-reaper/page.tsx',
        'url': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1NDRkYTJkZjcwMzAwMmE5YTdhMDk2MzFiOTg3EgsSBxCZzMTq3gEYAZIBIwoKcHJvamVjdF9pZBIVQhM3NjI5MDY4NTUwODU3MzgxNjM0&filename=&opi=89354086'
    },
    '30433ef0827343de92acfc41843aefc3': {
        'path': '/Users/nikita_anand/universal_agro/app/products/power-tiller-spares/page.tsx',
        'url': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1NDRkYTUyYjBkOGYwNzc5ODQxZWU1MTFmZDkyEgsSBxCZzMTq3gEYAZIBIwoKcHJvamVjdF9pZBIVQhM3NjI5MDY4NTUwODU3MzgxNjM0&filename=&opi=89354086'
    }
}

def clean_jsx(html):
    html = re.sub(r'class=', 'className=', html)
    html = re.sub(r'for=', 'htmlFor=', html)
    html = re.sub(r'<!--.*?-->', '', html, flags=re.DOTALL)
    html = re.sub(r'style="[^"]*"', '', html)
    # Self-closing tags
    for tag in ['img', 'input', 'br', 'hr', 'meta', 'link']:
        html = re.sub(rf'<{tag}([^>]*?)(?<!/)>', rf'<{tag}\1 />', html)
    
    # Fix Links
    html = re.sub(r'<a([^>]*)>(.*?)</a>', r'<Link\1>\2</Link>', html, flags=re.DOTALL)
    
    # Empty href links inside buttons etc
    html = re.sub(r'href=""', 'href="#"', html)
    
    return html

def fetch_and_build():
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE

    for screen_id, data in SCREENS.items():
        print(f"Fetching {screen_id}...")
        url = data['url']
        file_path = data['path']
        
        try:
            req = urllib.request.Request(url)
            with urllib.request.urlopen(req, context=ctx) as html_res:
                html_content = html_res.read().decode('utf-8')
                
                # Extract body
                body_match = re.search(r'<body[^>]*>(.*?)</body>', html_content, re.DOTALL | re.IGNORECASE)
                if body_match:
                    html_content = body_match.group(1)
                
                jsx_content = clean_jsx(html_content)
                
                # Fix links inside the HTML
                jsx_content = jsx_content.replace('href="web application/stitch/projects/7629068550857381634/screens/f2ba323a55244bcfba4b0421914a02e0"', 'href="/products/lateral-stone-cutting"')
                jsx_content = jsx_content.replace('href="web application/stitch/projects/7629068550857381634/screens/57db11b528cb43a6876c4472e30fa390"', 'href="/products/power-tiller"')
                jsx_content = jsx_content.replace('href="web application/stitch/projects/7629068550857381634/screens/38d5e3d22afd44cd9aad88cfe140689a"', 'href="/products/manikam-radiators"')
                jsx_content = jsx_content.replace('href="web application/stitch/projects/7629068550857381634/screens/48982c57c2dc4753bbd70a2ea2d06ee4"', 'href="/products/power-reaper"')
                jsx_content = jsx_content.replace('href="web application/stitch/projects/7629068550857381634/screens/30433ef0827343de92acfc41843aefc3"', 'href="/products/power-tiller-spares"')
                
                # Navbar fix
                jsx_content = jsx_content.replace('href="#products"', 'href="/products"')
                jsx_content = jsx_content.replace('href="#contact"', 'href="/#contact"')
                jsx_content = jsx_content.replace('href="#about"', 'href="/about"')

                # Format Component
                component = f"""// @ts-nocheck
"use client";
import React from "react";
import Link from "next/link";

export default function ProductPage() {{
    return (
        <div className="bg-background min-h-screen text-on-background">
            {jsx_content}
        </div>
    );
}}
"""
                os.makedirs(os.path.dirname(file_path), exist_ok=True)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(component)
                print(f"Built {file_path}")
        except Exception as e:
            print(f"Error fetching {screen_id}: {e}")

if __name__ == "__main__":
    fetch_and_build()
