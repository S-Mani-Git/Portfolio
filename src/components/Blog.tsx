import { motion, useMotionValue } from "motion/react";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BlogProps {
  theme: "light" | "dark";
}

export function Blog({ theme }: BlogProps) {

  const blogPosts = [
    {
      title: "The Rise of AI Agents in Modern Applications",
      excerpt:
        "AI agents are transforming how software interacts with users and data.",
      image: "./blog1.webp",
      date: "Mar 20, 2026",
      readTime: "5 min read",
    },
    {
      title: "Building Autonomous AI Agents",
      excerpt:
        "AI agents combine machine learning, reasoning, and automation.",
      image: "./blog2.png",
      date: "Mar 20, 2026",
      readTime: "7 min read",
    },
    {
      title: "How AI Agents Will Change Software Development",
      excerpt:
        "From coding assistants to automated workflows.",
      image: "./blog3.jpg",
      date: "Mar 20, 2026",
      readTime: "6 min read",
    },
    {
      title: "Designing Intelligent Systems with AI Agents",
      excerpt:
        "Creating powerful AI agents requires combining data and models.",
      image: "./blog4.jpg",
      date: "Mar 20, 2026",
      readTime: "8 min read",
    },
  ];

  return (
    <section id="blog" className="relative min-h-screen py-20">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className="text-4xl md:text-5xl text-gray-900 dark:text-white mb-12"
        >
          My{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Thoughts
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {blogPosts.map((post, index) => {

            const rotateX = useMotionValue(0);
            const rotateY = useMotionValue(0);

            return (
              <motion.article
                key={index}

                style={{
                  perspective: 1000,
                  rotateX,
                  rotateY
                }}

                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}

                whileHover={{ scale: 1.05 }}

                onMouseMove={(e) => {

                  const rect = e.currentTarget.getBoundingClientRect();

                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;

                  const centerX = rect.width / 2;
                  const centerY = rect.height / 2;

                  rotateX.set((y - centerY) / 20);
                  rotateY.set((centerX - x) / 20);

                }}

                onMouseLeave={() => {

                  rotateX.set(0);
                  rotateY.set(0);

                }}

                className="relative rounded-2xl overflow-hidden group cursor-pointer"
              >

                {/* Image */}
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-white/60">

                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{post.readTime}</span>
                    </div>

                  </div>

                  <h3 className="text-xl text-gray-900 dark:text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 dark:text-white/70 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-blue-500 group-hover:gap-4 transition-all">
                    <span>Read More</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-2 transition-transform"
                    />
                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}