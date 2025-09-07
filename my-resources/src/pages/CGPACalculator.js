
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, Plus, Trash2, BarChart3, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const GRADE_POINTS = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'P': 4,
  'F': 0
};

export default function CGPACalculatorPage() {
  const [semesters, setSemesters] = useState([
    {
      id: 1,
      name: "Semester 1",
      subjects: [
        { name: "", credits: "", grade: "", gradePoints: 0 }
      ]
    }
  ]);
  const [currentCGPA, setCurrentCGPA] = useState(0);
  const [totalCredits, setTotalCredits] = useState(0);

  const calculateCGPA = useCallback(() => {
    let totalGradePoints = 0;
    let totalCreds = 0;

    semesters.forEach(semester => {
      semester.subjects.forEach(subject => {
        if (subject.credits && subject.grade && GRADE_POINTS[subject.grade] !== undefined) {
          const credits = parseFloat(subject.credits);
          const gradePoints = GRADE_POINTS[subject.grade];
          totalGradePoints += credits * gradePoints;
          totalCreds += credits;
        }
      });
    });

    const cgpa = totalCreds > 0 ? (totalGradePoints / totalCreds).toFixed(2) : 0;
    setCurrentCGPA(cgpa);
    setTotalCredits(totalCreds);
  }, [semesters]);

  useEffect(() => {
    calculateCGPA();
  }, [calculateCGPA]);

  const addSemester = () => {
    const newSemester = {
      id: Date.now(),
      name: `Semester ${semesters.length + 1}`,
      subjects: [{ name: "", credits: "", grade: "", gradePoints: 0 }]
    };
    setSemesters([...semesters, newSemester]);
  };

  const removeSemester = (semesterId) => {
    setSemesters(semesters.filter(sem => sem.id !== semesterId));
  };

  const addSubject = (semesterId) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: [...sem.subjects, { name: "", credits: "", grade: "", gradePoints: 0 }]
        };
      }
      return sem;
    }));
  };

  const removeSubject = (semesterId, subjectIndex) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          subjects: sem.subjects.filter((_, index) => index !== subjectIndex)
        };
      }
      return sem;
    }));
  };

  const updateSubject = (semesterId, subjectIndex, field, value) => {
    setSemesters(semesters.map(sem => {
      if (sem.id === semesterId) {
        const updatedSubjects = [...sem.subjects];
        updatedSubjects[subjectIndex] = {
          ...updatedSubjects[subjectIndex],
          [field]: value,
          gradePoints: field === 'grade' ? GRADE_POINTS[value] || 0 : updatedSubjects[subjectIndex].gradePoints
        };
        return { ...sem, subjects: updatedSubjects };
      }
      return sem;
    }));
  };

  const getGradeColor = (cgpa) => {
    if (cgpa >= 9) return "text-green-600";
    if (cgpa >= 8) return "text-blue-600";
    if (cgpa >= 7) return "text-yellow-600";
    if (cgpa >= 6) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              CGPA Calculator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Calculate your Cumulative Grade Point Average
          </p>
        </motion.div>

        {/* CGPA Display */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="border-none shadow-lg bg-gradient-to-r from-green-600 to-green-700 text-white">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <BarChart3 className="w-6 h-6" />
                    <span className="text-lg font-medium">Current CGPA</span>
                  </div>
                  <div className="text-4xl font-bold">{currentCGPA}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-lg font-medium">Total Credits</span>
                  </div>
                  <div className="text-4xl font-bold">{totalCredits}</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="text-lg font-medium">Grade Status</span>
                  </div>
                  <Badge 
                    className={`text-lg px-4 py-2 ${
                      currentCGPA >= 9 ? 'bg-green-500' :
                      currentCGPA >= 8 ? 'bg-blue-500' :
                      currentCGPA >= 7 ? 'bg-yellow-500' :
                      currentCGPA >= 6 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                  >
                    {currentCGPA >= 9 ? 'Excellent' :
                     currentCGPA >= 8 ? 'Very Good' :
                     currentCGPA >= 7 ? 'Good' :
                     currentCGPA >= 6 ? 'Average' : 'Needs Improvement'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Semester Cards */}
        <div className="space-y-6">
          <AnimatePresence>
            {semesters.map((semester, index) => (
              <motion.div
                key={semester.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">
                          {semester.name}
                        </Badge>
                      </CardTitle>
                      {semesters.length > 1 && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeSemester(semester.id)}
                          className="text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {semester.subjects.map((subject, subjectIndex) => (
                      <div key={subjectIndex} className="grid md:grid-cols-4 gap-4 p-4 border rounded-lg">
                        <div>
                          <Label>Subject Name</Label>
                          <Input
                            placeholder="e.g., Mathematics"
                            value={subject.name}
                            onChange={(e) => updateSubject(semester.id, subjectIndex, 'name', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Credits</Label>
                          <Input
                            type="number"
                            placeholder="e.g., 4"
                            value={subject.credits}
                            onChange={(e) => updateSubject(semester.id, subjectIndex, 'credits', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Grade</Label>
                          <Select
                            value={subject.grade}
                            onValueChange={(value) => updateSubject(semester.id, subjectIndex, 'grade', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select grade" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(GRADE_POINTS).map(([grade, points]) => (
                                <SelectItem key={grade} value={grade}>
                                  {grade} ({points} points)
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end">
                          {semester.subjects.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeSubject(semester.id, subjectIndex)}
                              className="text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      onClick={() => addSubject(semester.id)}
                      className="w-full hover:bg-green-50 hover:border-green-300"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Subject
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Add Semester Button */}
        <motion.div 
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={addSemester}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Semester
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
