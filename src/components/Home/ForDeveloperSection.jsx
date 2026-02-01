
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Code,
  Terminal,
  MoveRight,
} from "lucide-react";

const blogs = [
  {
    id: 1,
    imageUrl: "/img1.jpg",
    title: "Building Scalable React Components",
    description:
      "Learn how to create reusable and maintainable React components that scale with your application.",
    category: "React",
    date: "2024-01-15",
  },
  {
    id: 2,
    imageUrl: "/img2.png",
    title: "Mastering Next.js 14 Server Actions",
    description:
      "Deep dive into the new Server Actions feature and how it revolutionizes full-stack development.",
    category: "Next.js",
    date: "2024-01-10",
  },
];

// const getDifficultyColor = (difficulty) => {
//   const colors = {
//     Beginner: "from-green-400 to-emerald-500",
//     Intermediate: "from-blue-400 to-cyan-500",
//     Advanced: "from-purple-400 to-pink-500",
//   };
//   return colors[difficulty] || "from-gray-400 to-gray-500";
// };

const getCategoryIcon = (category) => {
  const icons = {
    React: Code,
    "Next.js": Terminal,
    CSS: BookOpen,
    Performance: Clock,
  };
  return icons[category] || BookOpen;
};



const DeveloperCard = ({ blog }) => {
  const CategoryIcon = getCategoryIcon(blog.category);

  return (
    <Link
      href={`/blog/${blog.id}`}
      className="group block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-300 overflow-hidden"
    >
      <div className="flex flex-col h-full">
        {/* Image Container */}
        <div className="aspect-video relative overflow-hidden bg-gray-100">
          <Image
            src={blog.imageUrl}
            fill
            alt={blog.title}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Category Badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/70 backdrop-blur-[3px] px-2 py-1 rounded-full">
            <CategoryIcon className="w-3 h-3 text-gray-600" />
            <span className="text-xs font-medium text-gray-700">
              {blog.category}
            </span>
          </div>

          {/* Difficulty Badge */}
          {/* <div
            className={`absolute top-3 right-3 bg-gradient-to-r ${getDifficultyColor(
              blog.difficulty
            )} text-white px-2 py-1 rounded-full text-xs font-medium`}
          >
            {blog.difficulty}
          </div> */}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h2 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300 line-clamp-2 leading-tight">
            {blog.title}
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow line-clamp-2">
            {blog.description}
          </p>

          {/* Meta Information */}
          <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              {/* <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{blog.readTime}</span>
              </div> */}
            </div>

            <div className="flex items-center gap-1 text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
              <span className="text-xs font-medium">Read</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};



const DeveloperResourcesSection = () => {
  return (
    <div className="max-w-3xl mx-auto p-4 mt-16">
      {/* Header */}
      <div className=" mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Tutorials & Guides
        </h2>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <DeveloperCard key={blog.id} blog={blog} />
        ))}
      </div>

      {/* View All Link */}
      <div className="text-center mt-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-300 group"
        >
          View All Articles
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            <MoveRight size={"18"} />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default DeveloperResourcesSection;
