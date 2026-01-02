import { useState } from "react";
import { type TaxRecord, useTaxes } from "../../hooks/useTaxes";
import { EditTaxModal } from "../Modal/EditTaxModal";
import { DataTable } from "../Table/DataTable";
import { getColumns } from "../Table/columns";



export function Dashboard() {
    const { data: taxes = [], isLoading, isError } = useTaxes();
    const [editingTax, setEditingTax] = useState<TaxRecord | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEdit = (tax: TaxRecord) => {
        setEditingTax(tax);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTax(null);
    };

    const columns = getColumns(handleEdit);

    if (isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex h-screen items-center justify-center text-red-500">
                Failed to load data. Please try again later.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8 font-['Be_Vietnam_Pro']">
            <div className="mx-auto max-w-7xl space-y-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Tax Records</h1>
                    <p className="text-gray-500">Manage and view tax filings.</p>
                </div>

                <DataTable columns={columns} data={taxes} />

                <EditTaxModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    tax={editingTax}
                />
            </div>
        </div>
    );
}

