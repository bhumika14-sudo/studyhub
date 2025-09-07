import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, Star, Award, Briefcase, Trophy, Users } from "lucide-react";
import { motion } from "framer-motion";

const PREMIUM_FEATURES = [
    { icon: Award, title: "Scholarships", description: "Access to exclusive scholarship opportunities" },
    { icon: Briefcase, title: "Internships", description: "Premium internship listings and guidance" },
    { icon: Trophy, title: "Hackathons", description: "Information about coding competitions and hackathons" },
    { icon: Users, title: "Senior Guidance", description: "Connect with experienced seniors for mentorship" },
    { icon: Star, title: "Opportunities", description: "Exclusive career and learning opportunities" }
];

export default function PremiumGate({ featureName }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <Lock className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Unlock Premium Features
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Get access to {featureName.toLowerCase()} and all premium content for just ₹9
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="border-none shadow-2xl bg-gradient-to-br from-white to-green-50 overflow-hidden">
                        <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white p-8">
                            <CardTitle className="text-2xl font-bold mb-2">
                                Premium Membership
                            </CardTitle>
                            <div className="text-4xl font-bold mb-2">₹9</div>
                            <Badge className="bg-white/20 text-white text-sm px-3 py-1">
                                One-time payment
                            </Badge>
                        </CardHeader>
                        <CardContent className="p-8">
                            <div className="grid md:grid-cols-2 gap-6 mb-8">
                                {PREMIUM_FEATURES.map((feature, index) => (
                                    <motion.div
                                        key={feature.title}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.3 + index * 0.1 }}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                                            <feature.icon className="w-6 h-6 text-green-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 mb-1">
                                                {feature.title}
                                            </h3>
                                            <p className="text-gray-600 text-sm">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="text-center">
                                <Button
                                    size="lg"
                                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 text-lg font-semibold"
                                >
                                    <Star className="w-5 h-5 mr-2" />
                                    Upgrade to Premium
                                </Button>
                                <p className="text-gray-500 text-sm mt-4">
                                    Secure payment • Instant access • 30-day money-back guarantee
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border">
                        <h3 className="font-semibold text-gray-900 mb-2">
                            Why Choose Premium?
                        </h3>
                        <p className="text-gray-600">
                            Join thousands of students who have unlocked exclusive opportunities,
                            scholarships, and career guidance to accelerate their academic and professional journey.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}