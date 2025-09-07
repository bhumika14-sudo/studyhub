import React, { useState, useEffect } from "react";
import { User } from "@/entities/User";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    BookOpen,
    Calculator,
    Award,
    Briefcase,
    Trophy,
    Users,
    Star,
    GraduationCap,
    TrendingUp
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [isPremium, setIsPremium] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            try {
                const userData = await User.me();
                setUser(userData);
                setIsPremium(userData.is_premium || false);
            } catch (error) {
                setUser(null);
            }
        };
        checkUser();
    }, []);

    const freeFeatures = [
        {
            title: "Academic Resources",
            description: "Access notes, tutorials, and study materials for all subjects",
            icon: BookOpen,
            url: createPageUrl("Resources"),
            color: "from-green-500 to-green-600"
        },
        {
            title: "CGPA Calculator",
            description: "Calculate your Cumulative Grade Point Average easily",
            icon: Calculator,
            url: createPageUrl("CGPACalculator"),
            color: "from-blue-500 to-blue-600"
        }
    ];

    const premiumFeatures = [
        {
            title: "Scholarships",
            description: "Discover funding opportunities for your education",
            icon: Award,
            url: createPageUrl("Scholarships"),
            color: "from-yellow-500 to-orange-500"
        },
        {
            title: "Internships",
            description: "Find internship opportunities to boost your career",
            icon: Briefcase,
            url: createPageUrl("Internships"),
            color: "from-purple-500 to-purple-600"
        },
        {
            title: "Hackathons",
            description: "Participate in coding competitions and challenges",
            icon: Trophy,
            url: createPageUrl("Hackathons"),
            color: "from-red-500 to-pink-500"
        },
        {
            title: "Senior Guidance",
            description: "Connect with experienced seniors for mentorship",
            icon: Users,
            url: createPageUrl("SeniorsGuidance"),
            color: "from-indigo-500 to-indigo-600"
        },
        {
            title: "Opportunities",
            description: "Exclusive career and learning opportunities",
            icon: Star,
            url: createPageUrl("Opportunities"),
            color: "from-amber-500 to-yellow-500"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-green-800">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
                    <motion.div
                        className="text-center text-white"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                                <GraduationCap className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">
                            Welcome to StudyHub
                        </h1>
                        <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
                            Your one-stop platform for academic resources, career guidance, and opportunities
                        </p>
                        {user ? (
                            <motion.div
                                className="text-center"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <p className="text-lg text-green-100 mb-4">
                                    Welcome back, {user.full_name || 'Student'}!
                                </p>
                                {!isPremium && (
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
                                        <p className="text-sm text-green-100 mb-3">
                                            Unlock all premium features for just ₹9
                                        </p>
                                        <Button className="bg-white text-green-700 hover:bg-gray-100">
                                            <Star className="w-4 h-4 mr-2" />
                                            Upgrade to Premium
                                        </Button>
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <Button
                                size="lg"
                                className="bg-white text-green-700 hover:bg-gray-100 px-8 py-3 text-lg"
                                onClick={() => User.loginWithRedirect(window.location.href)}
                            >
                                Get Started Free
                            </Button>
                        )}
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-16">
                {/* Free Features */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Free Resources
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Access these features completely free
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {freeFeatures.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                            >
                                <Link to={feature.url}>
                                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm group cursor-pointer">
                                        <CardHeader>
                                            <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                                <feature.icon className="w-8 h-8 text-white" />
                                            </div>
                                            <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                                                {feature.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-gray-600 text-lg">
                                                {feature.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Premium Features */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="text-center mb-10">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                                Premium Features
                            </h2>
                            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1">
                                ₹9 only
                            </Badge>
                        </div>
                        <p className="text-gray-600 text-lg">
                            Unlock exclusive opportunities and career guidance
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {premiumFeatures.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                            >
                                <Link to={feature.url}>
                                    <Card className={`h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm group cursor-pointer ${!isPremium ? 'opacity-75' : ''}`}>
                                        <CardHeader>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                                    <feature.icon className="w-6 h-6 text-white" />
                                                </div>
                                                {!isPremium && (
                                                    <Badge className="bg-amber-500 text-white">Premium</Badge>
                                                )}
                                            </div>
                                            <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                                                {feature.title}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-gray-600">
                                                {feature.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}