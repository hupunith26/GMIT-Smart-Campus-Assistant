import React from 'react';
import { Calendar, Info } from 'lucide-react';

interface EventsDropdownProps {
    onSelect: (eventName: string) => void;
}

const EventsDropdown: React.FC<EventsDropdownProps> = ({ onSelect }) => {
    return (
        <div className="bg-gray-50 px-4 py-3 text-sm border-b">
            <div className="flex items-center text-teal-800 font-semibold mb-2">
                <Calendar size={16} className="text-teal-600 mr-1.5" />
                <span>GMIT Campus Events & Technical Fests</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-gray-200 text-gray-600 text-xs leading-relaxed">
                <div className="flex items-start gap-2">
                    <Info size={16} className="text-teal-500 mt-0.5 flex-shrink-0" />
                    <div>
                        <p className="font-medium text-gray-800">Event Schedules Coming Soon</p>
                        <p className="mt-1 text-gray-500">
                            Upcoming college fest schedules, technical workshops, and placement drive announcements will be updated here.
                        </p>
                        <a
                            href="https://www.gmit.ac.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-2 text-teal-600 hover:text-teal-800 font-medium hover:underline"
                        >
                            Visit www.gmit.ac.in for the latest circulars →
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventsDropdown;