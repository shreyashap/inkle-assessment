import { useState, useRef, useEffect } from 'react';
import { Filter } from 'lucide-react';
import { type Column } from '@tanstack/react-table';

interface CountryFilterProps {
    column: Column<any, unknown>;
}

export const CountryFilter = ({ column }: CountryFilterProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const options = ['India', 'US', 'UK'];


    const filterValue = (column.getFilterValue() as string[]) || [];

    const handleCheckboxChange = (option: string) => {
        let newFilter = [...filterValue];
        if (newFilter.includes(option)) {
            newFilter = newFilter.filter(item => item !== option);
        } else {
            newFilter.push(option);
        }
        column.setFilterValue(newFilter.length ? newFilter : undefined);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="flex items-center justify-between w-full relative" ref={containerRef}>
            <span>Country</span>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(!isOpen);
                }}
                className="p-1 rounded hover:bg-gray-100 transition-colors"
            >
                <Filter className="w-4 h-4 text-[#5622FF]" />
            </button>

            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-100 z-50 p-2 animate-in fade-in zoom-in-95 duration-100">
                    <div className="space-y-1">
                        {options.map((option) => (
                            <label key={option} className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded cursor-pointer text-sm font-normal text-[#110733]">
                                <input
                                    type="checkbox"
                                    checked={filterValue.includes(option)}
                                    onChange={() => handleCheckboxChange(option)}
                                    className="rounded border-gray-300 text-[#5622FF] focus:ring-[#5622FF]"
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
