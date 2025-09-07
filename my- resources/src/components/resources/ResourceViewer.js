import React, { useState, useEffect, useCallback } from "react";
import { Resource } from "@/entities/all";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Youtube, 
  BookOpen, 
  PenTool,
  ExternalLink
} from "lucide-react";

const RESOURCE_TYPES = [
  { id: "notes", label: "Notes", icon: FileText },
  { id: "tutorial_sheets", label: "Tutorial Sheets", icon: PenTool },
  { id: "previous_year_questions", label: "Previous Year Questions", icon: BookOpen },
  { id: "books", label: "Books", icon: BookOpen },
  { id: "youtube_links", label: "YouTube Links", icon: Youtube }
];

export default function ResourceViewer({ subject, onClose }) {
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadResources = useCallback(async () => {
    if (!subject) return;
    
    setIsLoading(true);
    try {
      const data = await Resource.filter({ course_id: subject.id });
      setResources(data);
    } catch (error) {
      console.error("Error loading resources:", error);
    }
    setIsLoading(false);
  }, [subject]);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  const getResourcesByType = (type) => {
    return resources.filter(resource => resource.type === type);
  };

  const getYouTubeEmbedUrl = (url) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : null;
  };

  if (!subject) return null;

  return (
    <Dialog open={!!subject} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <BookOpen className="w-6 h-6 text-green-600" />
            {subject.subject_name}
          </DialogTitle>
          <div className="flex gap-2 mt-2">
            <Badge>{subject.branch}</Badge>
            <Badge>Year {subject.year}</Badge>
            <Badge>Semester {subject.semester}</Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="notes" className="mt-4">
          <TabsList className="grid w-full grid-cols-5">
            {RESOURCE_TYPES.map((type) => (
              <TabsTrigger key={type.id} value={type.id} className="text-xs">
                <type.icon className="w-4 h-4 mr-1" />
                {type.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {RESOURCE_TYPES.map((type) => (
            <TabsContent key={type.id} value={type.id} className="mt-6">
              <div className="space-y-4">
                {isLoading ? (
                  <div className="space-y-3">
                    {Array(3).fill(0).map((_, i) => (
                      <Card key={i} className="animate-pulse">
                        <CardContent className="p-4">
                          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <>
                    {getResourcesByType(type.id).length > 0 ? (
                      getResourcesByType(type.id).map((resource) => (
                        <Card key={resource.id} className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-lg flex items-center gap-2">
                                <type.icon className="w-5 h-5 text-green-600" />
                                {resource.title}
                              </CardTitle>
                              {resource.unit && (
                                <Badge variant="outline">Unit {resource.unit}</Badge>
                              )}
                            </div>
                            {resource.description && (
                              <p className="text-gray-600">{resource.description}</p>
                            )}
                          </CardHeader>
                          <CardContent>
                            <div className="flex gap-3">
                              {resource.file_url && (
                                <Button 
                                  asChild
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <a 
                                    href={resource.file_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                  >
                                    <Download className="w-4 h-4 mr-2" />
                                    Download
                                  </a>
                                </Button>
                              )}
                              {resource.youtube_url && (
                                <Button 
                                  variant="outline"
                                  asChild
                                >
                                  <a 
                                    href={resource.youtube_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                  >
                                    <Youtube className="w-4 h-4 mr-2" />
                                    Watch Video
                                  </a>
                                </Button>
                              )}
                            </div>
                            {resource.youtube_url && type.id === "youtube_links" && (
                              <div className="mt-4">
                                <iframe
                                  width="100%"
                                  height="200"
                                  src={getYouTubeEmbedUrl(resource.youtube_url)}
                                  title={resource.title}
                                  frameBorder="0"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="rounded-lg"
                                ></iframe>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <type.icon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">
                          No {type.label} Available
                        </h3>
                        <p className="text-gray-500">
                          {type.label} for this subject will be added soon.
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}