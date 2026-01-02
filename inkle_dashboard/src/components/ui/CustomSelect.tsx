import { useState, useRef, useEffect } from 'react';
import { ChevronDown, MapPin, Pencil } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Option {
    id: string;
    label: string;
    [key: string]: any;
}

interface CustomSelectProps {
    options: Option[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    id?: string;
}

export const CustomSelect = ({ options, value, onChange, placeholder = "Select...", className, id }: CustomSelectProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find(opt => opt.label === value);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={containerRef}>
            <button
                type="button"
                id={id}
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex h-[46px] w-full items-center justify-between rounded-md border px-3 py-1 text-sm shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-[#5622FF] disabled:cursor-not-allowed disabled:opacity-50",
                    "bg-[#F3F3F5] border-[#F3F3F5] text-[#110733]", // Default trigger style matching inputs
                    className
                )}
            >
                <span className={clsx(!selectedOption && "text-muted-foreground")}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <ChevronDown className="h-4 w-4 opacity-50" />
            </button>

            {isOpen && (
                <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-100 bg-white shadow-lg py-1 scrollbar-hide">
                    <style>
                        {`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
              `}
                    </style>
                    {options.map((option) => (
                        <div
                            key={option.id}
                            onClick={() => {
                                onChange(option.label);
                                setIsOpen(false);
                            }}
                            className={cn(
                                "relative flex w-full cursor-pointer select-none items-center justify-between py-2.5 px-3 text-sm outline-none hover:bg-gray-50",
                                value === option.label && "font-medium"
                            )}
                        >
                            <div className="flex items-center gap-2 text-[#110733]">
                                <MapPin className="h-4 w-4 text-gray-400" />
                                <span className='text-sm'>{option.label}</span>
                            </div>
                            <Pencil className="h-3 w-3 text-[#5622FF]" />
                        </div>
                    ))}
                    {options.length === 0 && (
                        <div className="py-2.5 px-3 text-sm text-gray-500">No options found.</div>
                    )}
                </div>
            )}
        </div>
    );
};
