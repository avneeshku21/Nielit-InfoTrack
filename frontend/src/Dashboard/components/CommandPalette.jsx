import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, BookOpen, PlusCircle, User, ExternalLink, LogOut } from 'lucide-react';
import { useAuth } from "../../context/AuthProvider";
import { API_URL } from "../../config/api.js";
import axios from 'axios';

const COMMANDS = [
  { id: 'Dashboard', group: 'Navigation', icon: LayoutDashboard, label: 'Dashboard', action: 'navigate', section: 'Dashboard' },
  { id: 'MyCourses', group: 'Navigation', icon: BookOpen, label: 'My Courses', action: 'navigate', section: 'MyCourses' },
  { id: 'CreateCourse', group: 'Actions', icon: PlusCircle, label: 'Create Course', action: 'navigate', section: 'CreateCourse' },
  { id: 'MyProfile', group: 'Navigation', icon: User, label: 'My Profile', action: 'navigate', section: 'MyProfile' },
  { id: 'website', group: 'Actions', icon: ExternalLink, label: 'View Public Site', action: 'external', href: '/' },
  { id: 'logout', group: 'Actions', icon: LogOut, label: 'Logout', action: 'logout' },
];

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const { setIsAuthenticated, setProfile } = useAuth();

  const filtered = COMMANDS.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.group.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = async (cmd) => {
    if (cmd.action === 'navigate') {
      onNavigate(cmd.section);
      onClose();
    } else if (cmd.action === 'external') {
      window.open(cmd.href, '_blank');
      onClose();
    } else if (cmd.action === 'logout') {
      try {
        await axios.get(`${API_URL}/api/users/logout`, { withCredentials: true });
      } catch (_) {}
      setProfile(null);
      setIsAuthenticated(false);
      onClose();
      window.location.href = '/';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      if (filtered[selectedIndex]) handleSelect(filtered[selectedIndex]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const groups = [...new Set(filtered.map((c) => c.group))];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search size={18} className="text-slate-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
              />
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No results found</p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((c) => c.group === group);
                  return (
                    <div key={group}>
                      <p className="px-4 py-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                        {group}
                      </p>
                      {groupItems.map((cmd) => {
                        const globalIndex = filtered.indexOf(cmd);
                        return (
                          <button
                            key={cmd.id}
                            onClick={() => handleSelect(cmd)}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                              globalIndex === selectedIndex
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <cmd.icon size={16} className="flex-shrink-0" />
                            {cmd.label}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center gap-4 text-[11px] text-slate-400">
              <span><kbd className="font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="font-mono">↵</kbd> select</span>
              <span><kbd className="font-mono">esc</kbd> close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


