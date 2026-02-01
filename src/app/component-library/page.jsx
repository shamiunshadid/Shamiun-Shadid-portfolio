"use client";

import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import ContactSection from "@/components/Home/ContactSection";
import {
  Copy,
  Check,
  Search,
  Code2,
  Zap,
  Palette,
  Layout,
  ArrowRight,
  Filter,
} from "lucide-react";
import { useState } from "react";

// Sample components data
const components = [
  {
    id: 1,
    name: "Animated Button",
    description: "A sleek button with hover animations and multiple variants",
    category: "Buttons",
    language: "tsx",
    code: `import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AnimatedButtonProps {
  children: React.ReactNode
  variant?: "default" | "secondary" | "outline"
  className?: string
}

export function AnimatedButton({ 
  children, 
  variant = "default", 
  className 
}: AnimatedButtonProps) {
  return (
    <Button
      variant={variant}
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        "hover:scale-105 hover:shadow-lg",
        "before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white before:to-transparent",
        "before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
    </Button>
  )
}`,
    tags: ["animation", "button", "gradient"],
    usage: "Perfect for CTAs and interactive elements",
  },
  {
    id: 2,
    name: "Gradient Card",
    description: "A card component with gradient border and hover effects",
    category: "Cards",
    language: "tsx",
    code: `import { cn } from "@/lib/utils"

interface GradientCardProps {
  children: React.ReactNode
  className?: string
  gradient?: string
}

export function GradientCard({ 
  children, 
  className,
  gradient = "from-blue-500 to-purple-600"
}: GradientCardProps) {
  return (
    <div className={cn(
      "group relative p-6 bg-white rounded-xl",
      "border border-gray-200 hover:shadow-xl transition-all duration-300",
      className
    )}>
      {/* Gradient Border Effect */}
      <div className={cn(
        "absolute inset-0 rounded-xl bg-gradient-to-r",
        gradient,
        "opacity-0 group-hover:opacity-5 transition-opacity duration-300",
        "-z-10"
      )} />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}`,
    tags: ["card", "gradient", "hover"],
    usage: "Great for feature cards and project displays",
  },
  {
    id: 3,
    name: "Loading Spinner",
    description: "A smooth, customizable loading spinner component",
    category: "Feedback",
    language: "tsx",
    code: `import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function LoadingSpinner({ 
  size = "md", 
  className 
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  }

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-gray-300 border-t-blue-600",
        sizeClasses[size],
        className
      )}
    />
  )
}`,
    tags: ["loading", "spinner", "animation"],
    usage: "Use for async operations and loading states",
  },
  {
    id: 4,
    name: "Code Snippet",
    description: "A component to display code with syntax highlighting",
    category: "Display",
    language: "tsx",
    code: `import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CodeSnippetProps {
  code: string
  language?: string
  className?: string
}

export function CodeSnippet({ 
  code, 
  language = 'typescript',
  className 
}: CodeSnippetProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn(
      "relative bg-gray-900 rounded-lg overflow-hidden",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
        <span className="text-sm text-gray-300 font-mono">
          {language}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1 text-sm text-gray-300 hover:text-white transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      
      {/* Code */}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-100 font-mono">
          {code}
        </code>
      </pre>
    </div>
  )
}`,
    tags: ["code", "syntax", "copy"],
    usage: "Perfect for documentation and component demos",
  },
  {
    id: 5,
    name: "Tooltip",
    description: "A simple tooltip component with positioning",
    category: "Overlay",
    language: "tsx",
    code: `import { useState } from 'react'
import { cn } from '@/lib/utils'

interface TooltipProps {
  children: React.ReactNode
  content: string
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export function Tooltip({ 
  children, 
  content, 
  position = 'top' 
}: TooltipProps) {
  const [visible, setVisible] = useState(false)

  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
  }

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      
      {visible && (
        <div className={cn(
          'absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg whitespace-nowrap',
          'animate-in fade-in-0 zoom-in-95',
          positionClasses[position]
        )}>
          {content}
          {/* Arrow */}
          <div className={cn(
            'absolute w-2 h-2 bg-gray-900 transform rotate-45',
            position === 'top' && 'top-full left-1/2 -translate-x-1/2 -mt-1',
            position === 'bottom' && 'bottom-full left-1/2 -translate-x-1/2 -mb-1',
            position === 'left' && 'left-full top-1/2 -translate-y-1/2 -ml-1',
            position === 'right' && 'right-full top-1/2 -translate-y-1/2 -mr-1'
          )} />
        </div>
      )}
    </div>
  )
}`,
    tags: ["tooltip", "overlay", "positioning"],
    usage: "For additional information on hover",
  },
  {
    id: 6,
    name: "Input with Label",
    description: "A styled input component with floating label",
    category: "Forms",
    language: "tsx",
    code: `import { useState } from 'react'
import { cn } from '@/lib/utils'

interface FloatingInputProps {
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  className?: string
}

export function FloatingInput({
  label,
  type = 'text',
  value,
  onChange,
  className
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          'w-full px-4 py-3 border border-gray-300 rounded-lg',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
          'transition-all duration-200'
        )}
      />
      <label
        className={cn(
          'absolute left-4 transition-all duration-200 pointer-events-none',
          focused || value 
            ? 'top-2 text-xs text-blue-600 font-medium' 
            : 'top-3.5 text-gray-500'
        )}
      >
        {label}
      </label>
    </div>
  )
}`,
    tags: ["input", "form", "floating-label"],
    usage: "Modern form inputs with better UX",
  },
];

const categories = [
  "All",
  "Buttons",
  "Cards",
  "Forms",
  "Feedback",
  "Display",
  "Overlay",
];
const languages = ["All", "tsx", "jsx", "css"];

const ComponentCard = ({ component, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(component.code);
    setCopied(true);
    onCopy(component.name);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">
            {component.name}
          </h3>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
            <Code2 className="w-3 h-3" />
            {component.language}
          </span>
        </div>
        <p className="text-gray-600 mb-3">{component.description}</p>
        {/* <div className="flex flex-wrap gap-1">
          {component.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div> */}
      </div>

      {/* Code Section */}
      <div className="relative">
        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors z-10"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          {copied ? "Copied!" : "Copy"}
        </button>

        {/* Code */}
        <div className="bg-gray-900 p-6 overflow-x-auto">
          <pre className="text-sm text-gray-100 font-mono leading-relaxed">
            <code>{component.code}</code>
          </pre>
        </div>
      </div>

      {/* Usage */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          <strong>Usage:</strong> {component.usage}
        </p>
      </div>
    </div>
  );
};

const ComponentsLibraryPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [copiedComponent, setCopiedComponent] = useState("");

  const filteredComponents = components.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || component.category === selectedCategory;
    const matchesLanguage =
      selectedLanguage === "All" || component.language === selectedLanguage;

    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const handleCopy = (componentName) => {
    setCopiedComponent(componentName);
    setTimeout(() => setCopiedComponent(""), 3000);
  };

  return (
    <div className="min-h-screen max-w-3xl mx-auto">
      <Navbar />

      {/* Header */}
      <div className="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Code2 className="w-4 h-4" />
              Components Library
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
              Reusable Components
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A collection of carefully crafted components that you can easily
              copy and use in your projects. Save time and maintain consistency
              across your applications.
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search components by name, description, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

           
            <div className="flex flex-wrap gap-3">
              
              <div className="flex items-center gap-2">
                <Layout className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {languages.map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing {filteredComponents.length} of {components.length}{" "}
              components
            </p>
            {(searchTerm ||
              selectedCategory !== "All" ||
              selectedLanguage !== "All") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSelectedLanguage("All");
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        </div> */}

        {/* Copy Notification */}
        {/* {copiedComponent && (
          <div className="fixed top-20 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-in slide-in-from-right">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Copied {copiedComponent} to clipboard!</span>
            </div>
          </div>
        )} */}

        {/* Components Grid */}
        <div className="grid grid-cols-1 gap-8">
          {filteredComponents.map((component) => (
            <ComponentCard
              key={component.id}
              component={component}
              onCopy={handleCopy}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredComponents.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl p-8 max-w-md mx-auto">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No components found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or filters to find what you're looking
                for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                  setSelectedLanguage("All");
                }}
                className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className=" rounded-2xl p-8 border">
            <Zap className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Want More Components?</h3>
            <p className="text-blue-600 mb-6 max-w-md mx-auto">
              This library is constantly growing. Check back often for new
              components and updates.
            </p>
            <button className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Suggest a Component
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default ComponentsLibraryPage;
