import React from "react";
import Link from "next/link";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  MessageCircleMore,
  Mail,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground font-sans">
      <Navbar />

      <main className="min-h-screen pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind? Looking to partner or work together? Drop a message and let's talk about it.
            </p>
          </div>

          <div className="flex flex-col gap-12 lg:gap-20">
            {/* Left Column: Contact Info */}
            <div className="space-y-8 max-w-3xl mx-auto">
              <div>
                <h2 className="text-2xl font-semibold mb-2">
                  My Contact Channels
                </h2>
                <p className="text-muted-foreground">
                  I'm always open to discussing new projects, creative ideas or
                  opportunities to be part of your visions.
                </p>
              </div>

              {/* WhatsApp Button - As Requested */}
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                  Quick Chat
                </h3>
                <Link
                  href="https://wa.me/+8801837599622?text=Hey,%20I%20want%20to%20discuss%20about%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 font-medium"
                >
                  <MessageCircleMore size={24} />
                  Chat on WhatsApp
                </Link>
              </div>

              {/* Direct Email */}
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                  Email
                </h3>
                <Link
                  href="mailto:shamiunshadid@gmail.com"
                  className="flex items-center gap-3 p-4 rounded-xl border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-medium">shamiunshadid@gmail.com</p>
                    <p className="text-sm text-muted-foreground">
                      Send me a detailed message
                    </p>
                  </div>
                </Link>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-4">
                  Follow
                </h3>
                <div className="flex gap-4">
                  <Link
                    href="https://github.com/Shamiun" // Replace with actual if known or keep placeholder
                    target="_blank"
                    className="p-3 rounded-full bg-card border hover:border-primary hover:text-primary transition-all duration-300 shadow-sm"
                  >
                    <Github size={20} />
                  </Link>
                  <Link
                    href="https://linkedin.com/in/shamiun-shadid" // Replace with actual if known
                    target="_blank"
                    className="p-3 rounded-full bg-card border hover:border-primary hover:text-primary transition-all duration-300 shadow-sm"
                  >
                    <Linkedin size={20} />
                  </Link>
                  <Link
                    href="https://twitter.com/shamiunshadid" // Replace with actual if known
                    target="_blank"
                    className="p-3 rounded-full bg-card border hover:border-primary hover:text-primary transition-all duration-300 shadow-sm"
                  >
                    <Twitter size={20} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="bg-card p-8 rounded-2xl border shadow-sm">
              <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
              <form>
                <FieldSet>
                  <FieldGroup className="space-y-6">
                    <Field>
                      <FieldLabel htmlFor="name">Full Name</FieldLabel>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        className="bg-background"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="email">Email Address</FieldLabel>
                      <Input
                        type="email"
                        id="email"
                        placeholder="john@example.com"
                        className="bg-background"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="message">Project Details</FieldLabel>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project, needs, and timeline..."
                        rows={5}
                        className="bg-background resize-none"
                      />
                    </Field>

                    <Button size="lg" className="w-full text-base py-6">
                      Send Message
                    </Button>
                  </FieldGroup>
                </FieldSet>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
