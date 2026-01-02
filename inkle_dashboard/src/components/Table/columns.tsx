import { type ColumnDef } from '@tanstack/react-table';
import type { TaxRecord } from '../../hooks/useTaxes';
import { CountryFilter } from './CountryFilter';
import { SquarePen } from 'lucide-react';


export const getColumns = (onEdit: (tax: TaxRecord) => void): ColumnDef<TaxRecord>[] => [
    {
        accessorKey: 'name',
        header: 'Entity',
        minSize: 96,
        maxSize: 480,
        cell: ({ row }) => <span className="text-[#5622FF]">{row.getValue('name')}</span>,
    },
    {
        accessorKey: 'gender',
        header: 'Gender',
        size: 200,
        cell: ({ row }) => {
            const gender = (row.getValue('gender') as string || '').toLowerCase();

            let badgeClass = "px-3 py-1 rounded-full text-xs font-semibold capitalize inline-flex items-center justify-center min-w-[60px]";
            if (gender === 'male') {
                badgeClass += " bg-[#BF1A2F]/10 text-[#BF1A2F]";
            } else if (gender === 'female') {
                badgeClass += " bg-[#2D7BB9]/10 text-[#2D7BB9]";
            } else {
                badgeClass += " bg-gray-100 text-gray-800";
            }

            return (
                <span className={badgeClass}>
                    {gender}
                </span>
            );
        },
    },
    {
        accessorKey: 'requestDate',
        header: 'Request date',
        size: 166,
        minSize: 96,
        maxSize: 580,
        cell: ({ row }) => {
            const r = row.original;
            const dateStr = r.requestDate || r.date || r.createdAt;

            if (!dateStr) return <span className="text-[#41395C]">-</span>;

            const date = new Date(dateStr);
            const formatted = isNaN(date.getTime())
                ? dateStr
                : new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);

            return <span className="text-[#41395C]">{formatted}</span>;
        },
    },
    {
        accessorKey: 'country',
        header: ({ column }) => <CountryFilter column={column} />,
        size: 162,
        minSize: 96,
        maxSize: 480,
        filterFn: 'arrIncludesSome',
        cell: ({ row }) => <span className="text-[#110733]">{row.getValue('country')}</span>,
    },
    {
        id: 'actions',
        header: '',
        size: 99,
        minSize: 96,
        maxSize: 480,
        cell: ({ row }) => {
            return (
                <div className="flex justify-center w-full">
                    <button
                        onClick={() => onEdit(row.original)}
                        className="p-2 rounded-md transition-colors text-gray-400 hover:text-gray-600"
                    >
                        <SquarePen className="w-[16px] h-[16px]" />
                    </button>
                </div>
            );
        },
    },
];
