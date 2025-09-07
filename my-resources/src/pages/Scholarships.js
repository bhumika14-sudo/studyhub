import React, { useState, useEffect } from "react";
import { PremiumContent, User } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar, ExternalLink, DollarSign, Lock } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

import PremiumGate from "../components/premium/PremiumGate";

export default function ScholarshipsPage() {
    const [scholarships, setScholarships] = useState([]);
    const [user, setUser] = useState(null);
    const [isPremium, setIsPremium] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkUserAndLoadContent = async () => {
            try {
                const userData = await User.me();
                setUser(userData);
                setIsPremium(userData.is_premium || false);

                if (userData.is_premium) {
                    const data = await PremiumContent.filter({ type: "scholarship" });
                    setScholarships(data);
                }
            } catch (error) {
                setUser(null);
            }
            setIsLoading(false);
        };

        checkUserAndLoadContent();
    }, []);

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-4 md:p-8 flex items-center justify-center">
                <Card className="max-w-md text-center">
                    <CardContent className="p-8">
                        <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Login Required</h3>
                        <p className="text-gray-600 mb-4">Please login to access scholarship information</p>
                        <Button onClick={() => User.loginWithRedirect(window.location.href)}>
                            Login / Sign Up
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (!isPremium) {
        return <PremiumGate featureName="Scholarships" />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center">
                            <Award className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Scholarships
                        </h1>
                    </div>
                    <p className="text-gray-600 text-lg">
                        Discover funding opportunities for your education
                    </p>
                </motion.div>

                {/* Scholarships Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoading ? (
                        Array(6).fill(0).map((_, i) => (
                            <Card key={i} className="animate-pulse">
                                <CardHeader>
                                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <div className="h-4 bg-gray-200 rounded"></div>
                                        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : scholarships.length > 0 ? (
                        scholarships.map((scholarship, index) => (
                            <motion.div
                                key={scholarship.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <CardTitle className="text-lg font-semibold text-gray-900 flex-1">
                                                {scholarship.title}
                                            </CardTitle>
                                            {scholarship.amount && (
                                                <Badge className="bg-green-100 text-green-800 shrink-0">
                                                    <DollarSign className="w-3 h-3 mr-1" />
                                                    {scholarship.amount}
                                                </Badge>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {scholarship.description}
                                        </p>

                                        {scholarship.eligibility && (
                                            <div>
                                                <h4 className="font-medium text-gray-900 mb-1">Eligibility:</h4>
                                                <p className="text-sm text-gray-600">{scholarship.eligibility}</p>
                                            </div>
                                        )}

                                        {scholarship.deadline && (
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Calendar className="w-4 h-4" />
                                                <span>Deadline: {format(new Date(scholarship.deadline), "MMM d, yyyy")}</span>
                                            </div>
                                        )}

                                        {scholarship.link && (
                                            <Button
                                                asChild
                                                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                                            >
                                                <a
                                                    href={scholarship.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-center gap-2"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                    Apply Now
                                                </a>
                                            </Button>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            className="col-span-full text-center py-16"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-gray-600 mb-2">
                                No Scholarships Available
                            </h3>
                            <p className="text-gray-500">
                                New scholarship opportunities will be added soon.
                            </p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}