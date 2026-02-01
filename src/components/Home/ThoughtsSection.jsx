// "use client"

// import { useState } from 'react';
// import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
// import { 
//   HeartHandshake, 
//   GraduationCap, 
//   Home, 
//   Stethoscope, 
//   Utensils,
//   Users,
//   ArrowRight,
//   Sparkles
// } from 'lucide-react';





// const ThoughtsSection = () => {
//   const [activeService, setActiveService] = useState(null);


//   const services = [
//      {
//       id: 1,
//       icon: HeartHandshake,
//       title: "Emergency Relief",
//       description: "Immediate assistance for families affected by disasters, conflicts, and emergencies with food, shelter, and medical aid.",
//       features: ["Food Distribution", "Temporary Shelter", "Medical Support", "Psychological Care"],
//       stats: { helped: "50K+", locations: "25+", success: "98%" },
//       gradient: "from-red-400 to-orange-500",
//       color: "red"
//     },
//     {
//       id: 2,
//       icon: GraduationCap,
//       title: "Education Support",
//       description: "Creating learning opportunities for underprivileged children through schools, materials, and scholarship programs.",
//       features: ["School Construction", "Scholarships", "Learning Materials", "Teacher Training"],
//       stats: { helped: "35K+", locations: "40+", success: "95%" },
//       gradient: "from-blue-400 to-purple-500",
//       color: "blue"
//     },
//     {
//       id: 3,
//       icon: GraduationCap,
//       title: "Education Support",
//       description: "Creating learning opportunities for underprivileged children through schools, materials, and scholarship programs.",
//       features: ["School Construction", "Scholarships", "Learning Materials", "Teacher Training"],
//       stats: { helped: "35K+", locations: "40+", success: "95%" },
//       gradient: "from-blue-400 to-purple-500",
//       color: "blue"
//     },
//     {
//       id: 4,
//       icon: GraduationCap,
//       title: "Education Support",
//       description: "Creating learning opportunities for underprivileged children through schools, materials, and scholarship programs.",
//       features: ["School Construction", "Scholarships", "Learning Materials", "Teacher Training"],
//       stats: { helped: "35K+", locations: "40+", success: "95%" },
//       gradient: "from-blue-400 to-purple-500",
//       color: "blue"
//     },
//   ]


//   return (
//     <div className="max-w-3xl mx-auto p-4 mt-10">
//       <h1 className="text-3xl font-bold mb-10">Thoughts</h1>
//       {/* <ProjectCard /> */}
//        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {services.map((service, index) => (
//             <ThoughtsCard
//               key={service.id}
//               service={service}
//               index={index}
//               isActive={activeService === service.id}
//               onHover={setActiveService}
//             />
//           ))}
//         </div>
//     </div>
//   );
// };


// function ThoughtsCard({ service, index, isActive, onHover }) {
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const maskImage = useMotionTemplate`radial-gradient(50px at ${mouseX}px ${mouseY}px, white, transparent)`;

//   return (
//     <motion.div
//       className="relative group"
//       onMouseEnter={() => onHover(service.id)}
//       onMouseLeave={() => onHover(null)}
//       onMouseMove={(e) => {
//         const rect = e.currentTarget.getBoundingClientRect();
//         mouseX.set(e.clientX - rect.left);
//         mouseY.set(e.clientY - rect.top);
//       }}
//     >

//       {/* Main Card */}
//       <motion.div
//         className="relative bg-white rounded-xl p-6 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
//       >

//         {/* Content */}
//         <div className="relative z-10">

//           {/* Title */}
//           <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
//             {service.title}
//           </h3>

//           {/* Description */}
//           <p className="text-gray-600 leading-relaxed mb-2 text-sm">
//             {service.description}
//           </p>

//         </div>

//         {/* Decorative Elements */}
//         {/* <div className={`absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-red-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} /> */}
//       </motion.div>
//     </motion.div>
//   );
// }


// export default ThoughtsSection;




"use client"

import { useState } from 'react';
import { Brain, Quote, Lightbulb, BookOpen, MoveRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const InsightsSection = () => {
  const [activeThought, setActiveThought] = useState(null);

  const thoughts = [
    {
      id: 1,
      title: "The Art of Simplicity in Code",
      description: "Why sometimes the most elegant solutions are the ones that do less, not more.",
      category: "Development",
      readTime: "3 min read",
      date: "2024-01",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      id: 2,
      title: "Embracing Creative Constraints",
      description: "How limitations often spark the most innovative solutions and breakthroughs.",
      category: "Creativity",
      readTime: "4 min read",
      date: "2024-01",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      id: 3,
      title: "The Psychology of User Experience",
      description: "Understanding how human behavior shapes the way we interact with technology.",
      category: "Design",
      readTime: "5 min read",
      date: "2023-12",
      gradient: "from-orange-400 to-red-500"
    },
    {
      id: 4,
      title: "Learning in Public",
      description: "The power of sharing your journey and growing through transparency.",
      category: "Growth",
      readTime: "3 min read",
      date: "2023-12",
      gradient: "from-green-400 to-emerald-500"
    },
  ];

  const getCategoryIcon = (category) => {
    const icons = {
      "Development": Brain,
      "Creativity": Lightbulb,
      "Design": BookOpen,
      "Growth": Quote
    };
    return icons[category] || Quote;
  };

  return (
    <div className="max-w-3xl mx-auto p-4 mt-16">
      {/* Header */}
      <div className=" mb-8">
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Thoughts & Perspectives
        </h2>
      </div>

      {/* Thoughts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {thoughts.map((thought, index) => {
          const CategoryIcon = getCategoryIcon(thought.category);
          return (
            <ThoughtCard
              key={thought.id}
              thought={thought}
              index={index}
              CategoryIcon={CategoryIcon}
              isActive={activeThought === thought.id}
              onHover={setActiveThought}
            />
          );
        })}
      </div>

      {/* View All Link */}
      <div className="text-center mt-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-300 group"
        >
          Browse all insights
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            <MoveRight size={"18"} />
          </span>
        </Link>
      </div>
    </div>
  );
};

function ThoughtCard({ thought, index, CategoryIcon, isActive, onHover }) {



  return (
    <Link 
      href={`/insights/${thought.id}`}
      className="block group"
    >

      {/* Main Card */}
      <div className="relative bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col group-hover:border-gray-300">
        

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          
          {/* Category Badge */}
          <div className="flex items-center gap-2 mb-4">
            <div className={`p-1.5 rounded-lg bg-gradient-to-br ${thought.gradient}`}>
              <CategoryIcon className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {thought.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300 leading-tight">
            {thought.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
            {thought.description}
          </p>

          {/* Meta Information */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-500">
              {thought.date}
            </span>
            <div className="flex items-center gap-1 text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
              <span className="text-xs font-medium">Read</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
            </div>
          </div>
        </div>

        {/* Hover Indicator */}
        <div className={`absolute top-4 right-4 w-2 h-2 bg-gradient-to-r ${thought.gradient} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>
    </Link>
  );
}

export default InsightsSection;