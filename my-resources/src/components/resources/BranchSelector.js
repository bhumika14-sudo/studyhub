import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function BranchSelector({
    branches,
    selectedBranch,
    setSelectedBranch,
    selectedYear,
    setSelectedYear,
    selectedSemester,
    setSelectedSemester,
    getSemesterFromYear
}) {
    return (
        <Card className="border-none shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6 space-y-6">
                {/* Branch Selection */}
                <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Select Branch</h3>
                    <div className="flex flex-wrap gap-2">
                        {branches.map((branch) => (
                            <Button
                                key={branch}
                                variant={selectedBranch === branch ? "default" : "outline"}
                                className={`${selectedBranch === branch
                                        ? "bg-gradient-to-r from-green-600 to-green-700 text-white"
                                        : "hover:bg-green-50 hover:border-green-300"
                                    }`}
                                onClick={() => setSelectedBranch(branch)}
                            >
                                {branch}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Year Selection */}
                <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Select Year</h3>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map((year) => (
                            <Button
                                key={year}
                                variant={selectedYear === year ? "default" : "outline"}
                                className={`${selectedYear === year
                                        ? "bg-gradient-to-r from-green-600 to-green-700 text-white"
                                        : "hover:bg-green-50 hover:border-green-300"
                                    }`}
                                onClick={() => {
                                    setSelectedYear(year);
                                    setSelectedSemester(getSemesterFromYear(year)[0]);
                                }}
                            >
                                {year}{year === 1 ? 'st' : year === 2 ? 'nd' : year === 3 ? 'rd' : 'th'} Year
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Semester Selection */}
                <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Select Semester</h3>
                    <div className="flex gap-2">
                        {getSemesterFromYear(selectedYear).map((sem) => (
                            <Button
                                key={sem}
                                variant={selectedSemester === sem ? "default" : "outline"}
                                className={`${selectedSemester === sem
                                        ? "bg-gradient-to-r from-green-600 to-green-700 text-white"
                                        : "hover:bg-green-50 hover:border-green-300"
                                    }`}
                                onClick={() => setSelectedSemester(sem)}
                            >
                                Semester {sem}
                            </Button>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}