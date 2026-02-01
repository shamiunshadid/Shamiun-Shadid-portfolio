// 'use client';

// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { RoughNotation, RoughNotationGroup } from 'react-rough-notation';

// const Hero = () => {
//   const [isMounted, setIsMounted] = useState(false);
  
//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   const highlightColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];
//   const professions = ['Developer.', 'Designer.', 'Creator.', 'Problem Solver.'];

//   return (
//     <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//         {/* Text Content */}
//         <div className="order-2 lg:order-1 text-center lg:text-left">
//           <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-white mb-6 leading-tight">
//             Hi, I'm <span className="text-blue-600 dark:text-blue-400">Your Name</span>
//             <br />
//             {isMounted && (
//               <RoughNotationGroup show={true}>
//                 {professions.map((profession, index) => (
//                   <RoughNotation
//                     key={index}
//                     type="highlight"
//                     color={highlightColors[index % highlightColors.length]}
//                     iterations={1}
//                     animationDuration={800}
//                     padding={[2, 4]}
//                     multiline={true}
//                   >
//                     <span className="block mt-2">{profession}</span>
//                   </RoughNotation>
//                 ))}
//               </RoughNotationGroup>
//             )}
//           </h1>
          
//           <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
//             I build exceptional digital experiences that are fast, accessible, and visually appealing. 
//             Currently focused on creating innovative solutions with modern technologies.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
//             <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
//               View My Work
//             </button>
//             <button className="border-2 border-gray-800 dark:border-white text-gray-800 dark:text-white hover:bg-gray-800 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
//               Download CV
//             </button>
//           </div>

//           {/* Social Links */}
//           <div className="flex justify-center lg:justify-start gap-6 mt-8">
//             {['github', 'linkedin', 'twitter'].map((platform) => (
//               <a 
//                 key={platform}
//                 href="#" 
//                 className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 transform hover:scale-110"
//                 aria-label={`Follow me on ${platform}`}
//               >
//                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
//                 </svg>
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Image Section */}
//         <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
//           <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
//             <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transform rotate-6 transition-transform duration-700 hover:rotate-12"></div>
//             <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl transform hover:scale-105 transition-transform duration-500">
//               <Image
//                 src="/images/your-photo.jpg" // Replace with your image path
//                 alt="Your Name - Developer and Designer"
//                 fill
//                 priority
//                 sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
//                 className="object-cover"
//                 placeholder="blur"
//                 blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMk9SQ3S4DdMkA=="
//               />
//             </div>
            
//             {/* Floating elements for visual interest */}
//             <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-80 animate-bounce"></div>
//             <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-400 rounded-full opacity-60 animate-pulse"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


// import Image from 'next/image'
// import React from 'react'

// const Hero = () => {
//   return (
//     <div className='max-w-4xl mx-auto bg-neutral-800 p-4'>
//       <div className='flex justify-between'>
//       <h1 className='text-left text-4xl'>SHAMIUN SHADID</h1>
//       <div className='w-[100px] h-[100px] bg-neutral-700'>
//         {/* <Image src="/" width={70} height={70} alt='shadid image'/> */}
//       </div>
//       </div>
//       <h2>Description</h2>
//     </div>
//   )
// }

// export default Hero







'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'Full Stack Developer',
    'React Specialist',
    'Next.js Expert',
    'Problem Solver',
    'UI/UX Enthusiast'
  ];

  useEffect(() => {
    const currentRole = roles[currentIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, roles]);

  return (
    <section className="py-16 lg:py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          
          {/* Text Content - Left Side */}
          <div className="flex-1 text-center lg:text-left">
            {/* Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
             
                SHAMIUN SHADID
             
            </h1>

            {/* Typing Effect */}
            <div className="h-12 mb-6">
              <p className="text-xl sm:text-2xl text-gray-300">
                I'm a{' '}
                <span className="text-blue-400 font-semibold border-r-2 border-blue-400 ">
                  {displayText}
                </span>
              </p>
            </div>

            {/* Description with Hover Cards */}
            <div className="space-y-4 mb-8">
              <p className="text-lg text-gray-400 leading-relaxed">
                Passionate about creating{' '}
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <span className="text-purple-400 cursor-pointer hover:text-purple-300 transition-colors underline decoration-dotted">
                      digital experiences
                    </span>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80 bg-gray-900 border-gray-700">
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-white">Web & Mobile Apps</h4>
                      <p className="text-sm text-gray-300">
                        Building responsive, accessible, and performant applications that users love.
                      </p>
                    </div>
                  </HoverCardContent>
                </HoverCard>{' '}
                that solve real-world problems. Currently focused on{' '}
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <span className="text-green-400 cursor-pointer hover:text-green-300 transition-colors underline decoration-dotted">
                      modern technologies
                    </span>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80 bg-gray-900 border-gray-700">
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-white">Tech Stack</h4>
                      <p className="text-sm text-gray-300">
                        Next.js, React, TypeScript, Tailwind CSS, Node.js, and modern web technologies.
                      </p>
                    </div>
                  </HoverCardContent>
                </HoverCard>{' '}
                and delivering exceptional user experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                View Projects
              </button>
              <button className="border-2 border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                Contact Me
              </button>
            </div>
          </div>

          {/* Image - Right Side */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Background Glow Effect */}
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition-all duration-300 "></div>
              
              {/* Image Container */}
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-gray-800 group-hover:border-gray-600 transition-all duration-300">
                <Image
                  src="/images/your-photo.jpg" // Replace with your image
                  alt="Your Name - Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 192px, 224px"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaUMk9SQ3S4DdMkA=="
                />
              </div>

              {/* LinkedIn Badge */}
              {/* <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -bottom-2 -right-2 bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg group"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-75 group-hover:opacity-100"></div>
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;