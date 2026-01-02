"use client";

import { getOptimizedImageUrl } from "../../../lib/cloudinary";
import Image from "next/image";

export default function CloudinaryTestPage() {
    const testPublicId = "sample"; // Standard Cloudinary test image
    const optimizedUrl = getOptimizedImageUrl(testPublicId, 800);

    return (
        <div className="p-8 flex flex-col items-center gap-6">
            <h1 className="text-3xl font-bold">Cloudinary Optimization Test</h1>

            <div className="border p-4 rounded-lg bg-slate-50">
                <p className="text-sm font-mono break-all max-w-xl">
                    <span className="font-bold text-blue-600">Generated URL:</span> {optimizedUrl}
                </p>
            </div>

            <div className="relative w-[300px] h-[300px] border-4 border-dashed border-slate-300 rounded-xl overflow-hidden shadow-2xl">
                {/* We use standard <img> here to inspect the URL easier in verification if needed, 
            but for the test we'll use Next.js Image to simulate real usage */}
                <Image
                    src={optimizedUrl}
                    alt="Cloudinary Test"
                    fill
                    className="object-cover"
                    unoptimized // Disable Next.js local optimization as we want Cloudinary's
                />
            </div>

            <ul className="list-disc text-sm text-slate-600 space-y-1">
                <li>Check if URL contains <code className="bg-slate-100 px-1">f_auto</code> and <code className="bg-slate-100 px-1">q_auto</code></li>
                <li>Inspect network tab to ensure format is <code className="bg-slate-100 px-1">avif</code> or <code className="bg-slate-100 px-1">webp</code></li>
            </ul>
        </div>
    );
}
