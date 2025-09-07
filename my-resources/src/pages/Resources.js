import React, { useState, useEffect, useCallback } from "react";
import { Course, Resource } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    BookOpen,
    FileText,
    Download,
    Youtube,
    GraduationCap,
    Calendar,
    ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import BranchSelector from "../components/resources/BranchSelector";
import SubjectCard from "../components/resources/SubjectCard";
import ResourceViewer from "../components/resources/ResourceViewer";

const BRANCHES = ["CSE-AI", "CSE", "IT", "AI/ML", "ECE-AI", "ECE", "Mathematical and Computing"];

export default function ResourcesPage() {
    const [selectedBranch, setSelectedBranch] = useState("CSE");
    const [selectedYear, setSelectedYear] = useState(1);
    const [selectedSemester, setSelectedSemester] = useState(1);
    const [courses, setCourses] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const loadCourses = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await Course.filter({
                branch: selectedBranch,
                year: selectedYear,
                semester: selectedSemester
            });
            setCourses(data);
        } catch (error) {
            console.error("Error loading courses:", error);
        }
        setIsLoading(false);
    }, [selectedBranch, selectedYear, selectedSemester]);

    useEffect(() => {
        loadCourses();
    }, [loadCourses]);

    const getSemesterFromYear = (year) => {
        return year === 1 ? [1, 2] :
            year === 2 ? [3, 4] :
                year === 3 ? [5, 6] : [7, 8];
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-3 mb-4"
                    >
                        <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Academic Resources
                        </h1>
                    </motion.div>
                    <p className="text-gray-600 text-lg">
                        Access notes, tutorials, previous year questions, and study materials
                    </p>
                </div>

                {/* Branch and Year Selection */}
                <BranchSelector
                    branches={BRANCHES}
                    selectedBranch={selectedBranch}
                    setSelectedBranch={setSelectedBranch}
                    selectedYear={selectedYear}
                    setSelectedYear={setSelectedYear}
                    selectedSemester={selectedSemester}
                    setSelectedSemester={setSelectedSemester}
                    getSemesterFromYear={getSemesterFromYear}
                />

                {/* Subject Grid */}
                <div className="mt-8">
                    <div className="flex items-center gap-2 mb-6">
                        <Calendar className="w-5 h-5 text-green-600" />
                        <h2 className="text-xl font-semibold">
                            {selectedBranch} - Year {selectedYear}, Semester {selectedSemester}
                        </h2>
                    </div>

                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Array(6).fill(0).map((_, i) => (
                                    <Card key={i} className="animate-pulse">
                                        <CardHeader className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="h-20 bg-gray-200 rounded"></div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        ) : courses.length > 0 ? (
                            <motion.div
                                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {courses.map((course, index) => (
                                    <SubjectCard
                                        key={course.id}
                                        course={course}
                                        onClick={() => setSelectedSubject(course)}
                                        index={index}
                                    />
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                className="text-center py-16"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                                    No Subjects Available
                                </h3>
                                <p className="text-gray-500">
                                    Subjects for this semester will be added soon.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Resource Viewer Modal */}
                <ResourceViewer
                    subject={selectedSubject}
                    onClose={() => setSelectedSubject(null)}
                />
            </div>
        </div>
    );
}