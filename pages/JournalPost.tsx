import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, User, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';

export const JournalPost: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<BlogPost | null>(null);

    useEffect(() => {
        const foundPost = BLOG_POSTS.find(p => p.id === id);
        if (foundPost) {
            setPost(foundPost);
        }
        window.scrollTo(0, 0);
    }, [id]);

    if (!post) {
        return (
            <div className="min-h-screen pt-32 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">Post not found</h2>
                <Link to="/journal" className="text-[#D4AF37] hover:underline">Return to Journal</Link>
            </div>
        );
    }

    return (
        <article className="bg-[#FAFAFA] min-h-screen pb-20">
            {/* Hero Header */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-6 max-w-4xl mx-auto mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="bg-[#D4AF37]/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 inline-block border border-[#D4AF37]/30">
                            {post.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center justify-center gap-6 text-sm font-light text-white/80">
                            <span className="flex items-center gap-2">
                                <Calendar size={16} /> {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <User size={16} /> Zara Editor
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock size={16} /> 5 min read
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Content Body */}
            <div className="max-w-3xl mx-auto -mt-20 relative z-10 px-6">
                <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl">
                    <Link to="/journal" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#1A1A1A] mb-8 font-medium text-sm transition-colors">
                        <ArrowLeft size={16} /> Back to Journal
                    </Link>

                    <div className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-p:text-gray-500 prose-p:font-light prose-a:text-[#D4AF37] max-w-none">
                        <p className="text-xl leading-relaxed text-[#1A1A1A] font-medium mb-8">
                            {post.snippet}
                        </p>

                        {/* Placeholder Content since we only have snippet in constants */}
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                        <p>
                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <h2 className="text-3xl mt-10 mb-6">Designing the Details</h2>
                        <p>
                            Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.
                        </p>
                        <blockquote className="border-l-4 border-[#D4AF37] pl-6 py-2 italic text-2xl text-[#1A1A1A] my-10 font-display">
                            "True luxury lies in the details that others overlook."
                        </blockquote>
                        <p>
                            Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est. Quisque id mi. Ut tincidunt tincidunt erat.
                        </p>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-center">
                        <div className="flex gap-2">
                            {['Design', 'Events', 'Inspiration'].map(tag => (
                                <span key={tag} className="text-xs bg-gray-50 px-3 py-1 rounded-full text-gray-400">#{tag}</span>
                            ))}
                        </div>
                        <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-[#D4AF37] transition-colors">
                            <Share2 size={16} /> Share
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
};
