'use client';

import { X, Plus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProjectSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
    return (
        <>
            {/* Overlay backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50"
                    onClick={onClose}
                />
            )}

            {/* Sidebar panel */}
            <div
                className={cn(
                    'fixed top-0 left-0 z-40 h-screen w-80 flex flex-col',
                    'bg-card border-r border-border',
                    'dark:bg-card dark:border-border',
                    'transition-transform duration-300 ease-in-out',
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-border">
                    <h2 className="text-lg font-semibold text-foreground dark:text-foreground">
                        Projects
                    </h2>
                    <button
                        onClick={onClose}
                        className={cn(
                            'p-1 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors',
                            'dark:hover:bg-accent dark:hover:text-accent-foreground'
                        )}
                        aria-label="Close sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex-1 overflow-hidden">
                    <Tabs defaultValue="my-projects" className="flex flex-col h-full">
                        <TabsList className="w-full rounded-none border-b border-border">
                            <TabsTrigger value="my-projects" className="flex-1">
                                My Projects
                            </TabsTrigger>
                            <TabsTrigger value="shared" className="flex-1">
                                Shared
                            </TabsTrigger>
                        </TabsList>

                        {/* Tab content */}
                        <div className="flex-1 overflow-y-auto">
                            <TabsContent value="my-projects" className="p-4 h-full">
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <p className="text-muted-foreground dark:text-muted-foreground">
                                        No projects yet
                                    </p>
                                </div>
                            </TabsContent>

                            <TabsContent value="shared" className="p-4 h-full">
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <p className="text-muted-foreground dark:text-muted-foreground">
                                        No shared projects
                                    </p>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>

                {/* New Project button */}
                <div className="p-4 border-t border-border">
                    <Button
                        className="w-full"
                        onClick={() => {
                            // Handler for new project creation
                            console.log('Create new project');
                        }}
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        New Project
                    </Button>
                </div>
            </div>
        </>
    );
}
