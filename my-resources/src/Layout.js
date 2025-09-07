import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
    BookOpen,
    Calculator,
    Award,
    Briefcase,
    Trophy,
    Users,
    Star,
    Menu,
    X
} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
    SidebarFooter,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User } from "@/entities/User";

const navigationItems = [
    {
        title: "Resources",
        url: createPageUrl("Resources"),
        icon: BookOpen,
    },
    {
        title: "CGPA Calculator",
        url: createPageUrl("CGPACalculator"),
        icon: Calculator,
    }
];

// const premiumItems = [
//     {
//         title: "Scholarships",
//         url: createPageUrl("Scholarships"),
//         icon: Award,
//     },
//     {
//         title: "Internships",
//         url: createPageUrl("Internships"),
//         icon: Briefcase,
//     },
//     {
//         title: "Hackathons",
//         url: createPageUrl("Hackathons"),
//         icon: Trophy,
//     },
//     {
//         title: "Senior Guidance",
//         url: createPageUrl("SeniorsGuidance"),
//         icon: Users,
//     },
//     {
//         title: "Opportunities",
//         url: createPageUrl("Opportunities"),
//         icon: Star,
//     }
// ];

export default function Layout({ children, currentPageName }) {
    const location = useLocation();
    const [user, setUser] = React.useState(null);
    const [isPremium, setIsPremium] = React.useState(false);

    React.useEffect(() => {
        const checkUser = async () => {
            try {
                const userData = await User.me();
                setUser(userData);
                setIsPremium(userData.is_premium || false);
            } catch (error) {
                // User not logged in
                setUser(null);
            }
        };
        checkUser();
    }, []);

    const handleLogin = async () => {
        await User.loginWithRedirect(window.location.href);
    };

    const handleLogout = async () => {
        await User.logout();
        setUser(null);
        window.location.reload(); // Reload to reflect changes
    };

    return (
        <div className="min-h-screen bg-white">
            <style>
                {`
          :root {
            --primary-green: #0f4c3a;
            --light-green: #16a34a;
            --accent-green: #22c55e;
            --hover-green: #15803d;
          }
        `}
            </style>

            <SidebarProvider>
                <div className="min-h-screen flex w-full">
                    <Sidebar className="border-r border-gray-200 bg-white">
                        <SidebarHeader className="border-b border-gray-200 p-4">
                            <Link to={createPageUrl('Dashboard')} className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center">
                                    <BookOpen className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-gray-900">StudyHub</h2>
                                    <p className="text-xs text-gray-500">College Resources</p>
                                </div>
                            </Link>
                        </SidebarHeader>

                        <SidebarContent className="p-2">
                            <SidebarGroup>
                                <SidebarGroupLabel className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2 py-2">
                                    Free Resources
                                </SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {navigationItems.map((item) => (
                                            <SidebarMenuItem key={item.title}>
                                                <SidebarMenuButton
                                                    to={item.url}
                                                    isActive={location.pathname === item.url}
                                                    className="hover:bg-green-50 hover:text-green-700 transition-colors duration-200 rounded-lg mb-1"
                                                >
                                                    <item.icon className="w-4 h-4" />
                                                    <span className="font-medium">{item.title}</span>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>

                            {/* <SidebarGroup>
                                <SidebarGroupLabel className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2 py-2 flex items-center gap-2">
                                    Premium Features
                                    {!isPremium && (
                                        <Badge className="bg-amber-100 text-amber-800 text-xs">₹9</Badge>
                                    )}
                                </SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {premiumItems.map((item) => (
                                            <SidebarMenuItem key={item.title}>
                                                <SidebarMenuButton
                                                    to={item.url}
                                                    isActive={location.pathname === item.url}
                                                    className={`hover:bg-green-50 hover:text-green-700 transition-colors duration-200 rounded-lg mb-1 ${!isPremium ? 'opacity-60' : ''}`}
                                                >
                                                    <item.icon className="w-4 h-4" />
                                                    <span className="font-medium">{item.title}</span>
                                                    {!isPremium && <Badge className="ml-auto bg-amber-500 text-white text-xs">Pro</Badge>}
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>*/}
                        </SidebarContent> 

                        <SidebarFooter className="border-t border-gray-200 p-4">
                            {user ? (
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <span className="text-green-700 font-medium text-sm">
                                                {user.full_name ? user.full_name[0].toUpperCase() : 'U'}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 text-sm truncate">
                                                {user.full_name || 'User'}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                        </div>
                                    </div>
                                    {!isPremium && (
                                        <Button
                                            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                                            size="sm"
                                        >
                                            Upgrade to Premium ₹9
                                        </Button>
                                    )}
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </Button>
                                </div>
                            ) : (
                                <Button
                                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                                    onClick={handleLogin}
                                >
                                    Login / Sign Up
                                </Button>
                            )}
                        </SidebarFooter>
                    </Sidebar>

                    <main className="flex-1 flex flex-col">
                        <header className="bg-white border-b border-gray-200 px-6 py-4 md:hidden">
                            <div className="flex items-center gap-4">
                                <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
                                <h1 className="text-xl font-bold text-gray-900">StudyHub</h1>
                            </div>
                        </header>

                        <div className="flex-1 overflow-auto bg-white">
                            {children}
                        </div>
                    </main>
                </div>
            </SidebarProvider>
        </div>
    );
}