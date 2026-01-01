import Image from 'next/image';
import { SearchForm } from './SearchForm';

export function Hero() {
  return (
    <div className="w-full px-4 py-12 md:px-10 md:py-20 flex justify-center">
      <div className="max-w-[960px] w-full flex flex-col gap-10">
        <div className="@container">
          <div className="relative flex min-h-[480px] flex-col gap-8 overflow-hidden rounded-xl bg-slate-900 text-center items-center justify-center p-8 md:p-16 shadow-xl">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 opacity-40">
                <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0VLR3x-3gh1-YlzS3iLMtV6BrIrg0MZ-5yjfhQCnYVlWWZoGZYYeo9wzQEpzRq1xJKsUzNNzfQNui_QH1cmHhCGz5i5DEvXgYpnR57g81rOrfI1-IBsHzPm1IMtSf6o44w-t8lKhXkNe9oZDO8q8yJQB4gdZo2ivVQGv06M97j-v_y4HfyeuEde0xvnt5eMMa2UFOaEG48owoyCIlVx9zXVQGpdyf8RftMVTdxX1MpYtBhv3wM0QvtfH61D-yct8Oimb3_tG_zwo8"
                    alt="Abstract colorful confetti particles on dark background"
                    fill
                    className="object-cover"
                    priority
                />
            </div>
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900/90"></div>
            
            {/* Hero Content */}
            <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl">
                Public Birthday Finder
              </h1>
              <h2 className="text-slate-200 text-lg font-medium leading-relaxed md:text-xl">
                Discover exactly how many years, months, days, and seconds your friends have been alive.
              </h2>
            </div>
            
            {/* Search Component */}
            <SearchForm />
          </div>
        </div>
      </div>
    </div>
  );
}
