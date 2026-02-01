import Navbar from '@/components/Home/Navbar'
import Footer from '@/components/Home/Footer'
import ContactSection from '@/components/Home/ContactSection'
import { Brain, Quote, Lightbulb, BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

// This would typically come from your database
const thoughts = [
  {
    id: 1,
    title: "The Art of Simplicity in Code",
    description: "Why sometimes the most elegant solutions are the ones that do less, not more. Exploring the beauty of minimalism in software architecture and how constraints can spark creativity.",
    category: "Development",
    readTime: "3 min read",
    date: "2024-01-15",
    gradient: "from-blue-400 to-cyan-500"
  },
  {
    id: 2,
    title: "Embracing Creative Constraints",
    description: "How limitations often spark the most innovative solutions and breakthroughs. A look at how some of the best designs emerged from working within boundaries.",
    category: "Creativity",
    readTime: "4 min read",
    date: "2024-01-10",
    gradient: "from-purple-400 to-pink-500"
  },
  {
    id: 3,
    title: "The Psychology of User Experience",
    description: "Understanding how human behavior shapes the way we interact with technology. Deep dive into cognitive principles that every designer should know.",
    category: "Design",
    readTime: "5 min read",
    date: "2023-12-28",
    gradient: "from-orange-400 to-red-500"
  },
  {
    id: 4,
    title: "Learning in Public",
    description: "The power of sharing your journey and growing through transparency. How documenting your learning process can accelerate growth and build community.",
    category: "Growth",
    readTime: "3 min read",
    date: "2023-12-20",
    gradient: "from-green-400 to-emerald-500"
  },
  {
    id: 5,
    title: "The Future of Web Development",
    description: "Where is the industry heading? Exploring emerging trends, technologies, and methodologies that will shape the next decade of web development.",
    category: "Development",
    readTime: "6 min read",
    date: "2023-12-15",
    gradient: "from-indigo-400 to-purple-500"
  },
  {
    id: 6,
    title: "Mindfulness in Programming",
    description: "How practicing mindfulness can improve code quality, reduce burnout, and enhance problem-solving abilities in software development.",
    category: "Growth",
    readTime: "4 min read",
    date: "2023-12-10",
    gradient: "from-teal-400 to-cyan-500"
  },
  {
    id: 7,
    title: "Design Systems That Scale",
    description: "Building maintainable design systems that grow with your product and team. Lessons from scaling design at fast-growing companies.",
    category: "Design",
    readTime: "5 min read",
    date: "2023-12-05",
    gradient: "from-rose-400 to-pink-500"
  },
  {
    id: 8,
    title: "The Ethics of AI in Development",
    description: "Navigating the moral implications of artificial intelligence in software products. Balancing innovation with responsibility.",
    category: "Development",
    readTime: "7 min read",
    date: "2023-11-28",
    gradient: "from-amber-400 to-orange-500"
  }
]

const getCategoryIcon = (category) => {
  const icons = {
    "Development": Brain,
    "Creativity": Lightbulb,
    "Design": BookOpen,
    "Growth": Quote
  };
  return icons[category] || Quote;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

const ThoughtCard = ({ thought }) => {
  const CategoryIcon = getCategoryIcon(thought.category);

  return (
    <Link 
      href={`/thoughts/${thought.id}`}
      className="group block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-gray-300 overflow-hidden h-full"
    >
      <div className="flex flex-col h-full p-6">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-4">
          <div className={`p-2 rounded-lg bg-gradient-to-br ${thought.gradient}`}>
            <CategoryIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            {thought.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors duration-300 leading-tight">
          {thought.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-6 flex-grow line-clamp-3">
          {thought.description}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(thought.date)}</span>
            </div>
            {/* <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{thought.readTime}</span>
            </div> */}
          </div>
          
          <div className="flex items-center gap-1 text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
            <span className="text-sm font-medium">Read</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </Link>
  );
};

const AllThoughtsPage = () => {
  // Group thoughts by category for the filter
  const categories = [...new Set(thoughts.map(thought => thought.category))];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Header Section */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-20">
          <div className="text-center pt-10">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Quote className="w-4 h-4" />
              Personal Insights
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2 py-2">
              Thoughts & Perspectives
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A collection of personal reflections, insights, and perspectives on technology, 
              creativity, design, and personal growth. These are my musings on the things that matter.
            </p>
            
            {/* Stats */}
            {/* <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{thoughts.length}</div>
                <div className="text-gray-500 text-sm">Total Thoughts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{categories.length}</div>
                <div className="text-gray-500 text-sm">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {Math.ceil(thoughts.reduce((acc, thought) => {
                    const minutes = parseInt(thought.readTime);
                    return acc + (isNaN(minutes) ? 0 : minutes);
                  }, 0) / thoughts.length)} min
                </div>
                <div className="text-gray-500 text-sm">Avg. Read Time</div>
              </div>
            </div> */}
          </div>
        </div>

      {/* Thoughts Grid */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {thoughts.map((thought) => (
            <ThoughtCard key={thought.id} thought={thought} />
          ))}
        </div>

        {/* Load More / Newsletter CTA */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-3xl mx-auto">
            <Quote className="w-8 h-8 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              More Thoughts Coming Soon
            </h3>
            <p className="text-gray-600 mb-6">
              I regularly share new insights and perspectives. Check back often or follow me on social media to stay updated.
            </p>
            {/* <Link 
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link> */}
          </div>
        </div>
      </div>

      <ContactSection />
      <Footer />
    </div>
  )
}

export default AllThoughtsPage