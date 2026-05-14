'use client';

import { PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorNavbarProps {
    sidebarOpen: boolean;
    onToggleSidebar: () => void;
}

export function EditorNavbar({ sidebarOpen, onToggleSidebar }: EditorNavbarProps) {
    return (
        <nav className={cn(
            'fixed top-0 left-0 right-0 z-40 h-16 flex items-center px-4',
            'bg-card border-b border-border',
            'dark:bg-card dark:border-border'
        )}>
            {/* Left section */}
            <div className="flex items-center">
                <button
                    onClick={onToggleSidebar}
                    className={cn(
                        'p-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors',
                        'dark:hover:bg-accent dark:hover:text-accent-foreground'
                    )}
                    aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
                >
                    {sidebarOpen ? (
                        <PanelLeftOpen className="w-5 h-5" />
                    ) : (
                        <PanelLeftClose className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Center section */}
            <div className="flex-1" />

            {/* Right section (empty for now) */}
            <div />
        </nav>
    );
}
