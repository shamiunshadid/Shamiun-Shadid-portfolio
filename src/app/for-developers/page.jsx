import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Navbar";
import ContactSection from "@/components/Home/ContactSection";
import { Zap, Calendar, Clock, ArrowRight, Code, BookOpen, Terminal, Database } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Sample data - this would typically come from your database
const resources = [
  {
    id: 1,
    imageUrl: "/img1.jpg",
    title: "Building Scalable React Components",
    description: "Learn how to create reusable and maintainable React components that scale with your application. We'll cover best practices, patterns, and real-world examples.",
    category: "React",
    readTime: "8 min read",
    date: "2024-01-15",
    difficulty: "Intermediate",
    tags: ["Components", "Best Practices", "Performance"]
  },
  {
    id: 2,
    imageUrl: "/img2.png",
    title: "Mastering Next.js 14 Server Actions",
    description: "Deep dive into the new Server Actions feature and how it revolutionizes full-stack development. Learn how to build faster, more secure applications.",
    category: "Next.js",
    readTime: "12 min read",
    date: "2024-01-10",
    difficulty: "Advanced",
    tags: ["Server Components", "Full-Stack", "Performance"]
  },
  {
    id: 3,
    imageUrl: "/img3.png",
    title: "CSS Grid vs Flexbox: When to Use What",
    description: "A practical guide to choosing the right CSS layout method for your specific use case. Includes real-world examples and performance considerations.",
    category: "CSS",
    readTime: "6 min read",
    date: "2024-01-05",
    difficulty: "Beginner",
    tags: ["Layout", "Responsive", "Best Practices"]
  },
  {
    id: 4,
    imageUrl: "/img1.jpg",
    title: "Optimizing Website Performance",
    description: "Essential techniques and tools to make your websites blazing fast and SEO-friendly. From code splitting to image optimization.",
    category: "Performance",
    readTime: "10 min read",
    date: "2023-12-28",
    difficulty: "Intermediate",
    tags: ["Optimization", "SEO", "Core Web Vitals"]
  },
  {
    id: 5,
    imageUrl: "/img3.png",
    title: "TypeScript Best Practices for Large Applications",
    description: "Scalable TypeScript patterns and practices that help maintain code quality in large codebases. Learn from enterprise-level implementations.",
    category: "TypeScript",
    readTime: "15 min read",
    date: "2023-12-20",
    difficulty: "Advanced",
    tags: ["Type Safety", "Scalability", "Enterprise"]
  },
  {
    id: 6,
    imageUrl: "/img2.png",
    title: "Database Design Patterns for Web Applications",
    description: "Essential database patterns and optimization techniques for modern web applications. Covers both SQL and NoSQL approaches.",
    category: "Database",
    readTime: "11 min read",
    date: "2023-12-15",
    difficulty: "Intermediate",
    tags: ["SQL", "NoSQL", "Architecture"]
  }
];

const getCategoryIcon = (category) => {
  const icons = {
    "React": Code,
    "Next.js": Terminal,
    "CSS": BookOpen,
    "Performance": Zap,
    "TypeScript": Code,
    "Database": Database
  };
  return icons[category] || BookOpen;
};

const getDifficultyColor = (difficulty) => {
  const colors = {
    "Beginner": "from-green-500 to-emerald-500",
    "Intermediate": "from-blue-500 to-cyan-500",
    "Advanced": "from-purple-500 to-pink-500"
  };
  return colors[difficulty] || "from-gray-500 to-gray-600";
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

const DeveloperCard = ({ resource }) => {
  const CategoryIcon = getCategoryIcon(resource.category);

  return (
    <Link 
      href={`/blog/${resource.id}`}
      className="group block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-300 overflow-hidden h-full"
    >
      <div className="flex flex-col h-full">
        {/* Image Container */}
        <div className="aspect-video relative overflow-hidden bg-gray-100">
          <Image 
            src={resource.imageUrl} 
            fill 
            alt={resource.title}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 right-3 flex items-center gap-2 bg-white/70 backdrop-blur-[3px] px-3 py-1.5 rounded-full">
            <CategoryIcon className="w-3 h-3 text-gray-600" />
            <span className="text-xs font-medium text-gray-700">{resource.category}</span>
          </div>

          {/* Difficulty Badge */}
          {/* <div className={`absolute top-3 right-3 bg-gradient-to-r ${getDifficultyColor(resource.difficulty)} text-white px-3 py-1.5 rounded-full text-xs font-medium`}>
            {resource.difficulty}
          </div> */}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors duration-300 line-clamp-2 leading-tight">
            {resource.title}
          </h2>
          
          <p className="text-gray-600 leading-relaxed mb-4 flex-grow line-clamp-3">
            {resource.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-4">
            {resource.tags.slice(0, 3).map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
              >
                {tag}
              </span>
            ))}
            {resource.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-md text-xs">
                +{resource.tags.length - 3}
              </span>
            )}
          </div>

          {/* Meta Information */}
          <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(resource.date)}</span>
              </div>
              {/* <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{resource.readTime}</span>
              </div> */}
            </div>
            
            <div className="flex items-center gap-1 text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
              <span className="text-sm font-medium">Read</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

const DeveloperResourcesPage = () => {
  const categories = [...new Set(resources.map(resource => resource.category))];
  const totalReadTime = resources.reduce((acc, resource) => {
    const minutes = parseInt(resource.readTime);
    return acc + (isNaN(minutes) ? 0 : minutes);
  }, 0);

  return (
    <div className="">
      <Navbar />
      
      {/* Enhanced Header Section */}
      {/* <div className="bg-white border-b border-gray-200"> */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6  mt-20">
          <div className="text-center pt-10">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Developer Resources
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
              Tutorials & Guides
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Step-by-step tutorials, technical deep dives, and practical guides for modern web development. 
              Learn from real-world projects and industry best practices.
            </p>
            
            {/* Stats */}
            {/* <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{resources.length}</div>
                <div className="text-gray-500 text-sm">Total Articles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{categories.length}</div>
                <div className="text-gray-500 text-sm">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{totalReadTime}+</div>
                <div className="text-gray-500 text-sm">Minutes of Content</div>
              </div>
            </div> */}
          </div>
        </div>
      {/* </div> */}

      {/* Resources Grid */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources.map((resource) => (
            <DeveloperCard key={resource.id} resource={resource} />
          ))}
        </div>

        {/* Newsletter CTA */}
        {/* <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <Code className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">
              Stay Updated with New Content
            </h3>
            <p className="text-blue-100 mb-6 max-w-md mx-auto">
              Get notified when I publish new tutorials, guides, and development resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div> */}
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default DeveloperResourcesPage;