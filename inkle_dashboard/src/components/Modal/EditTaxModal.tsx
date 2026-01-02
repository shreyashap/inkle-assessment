import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { CustomSelect } from '../ui/CustomSelect';
import { Button } from '../ui/Button';
import { type TaxRecord, useCountries, useUpdateTax } from '../../hooks/useTaxes';

const editTaxSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    country: z.string().min(1, 'Country is required'),
});

type EditTaxFormValues = z.infer<typeof editTaxSchema>;

interface EditTaxModalProps {
    isOpen: boolean;
    onClose: () => void;
    tax: TaxRecord | null;
}

export const EditTaxModal = ({ isOpen, onClose, tax }: EditTaxModalProps) => {
    const { data: countries = [] } = useCountries();
    const updateTaxMutation = useUpdateTax();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<EditTaxFormValues>({
        resolver: zodResolver(editTaxSchema),
    });

    const countryValue = watch('country');

    useEffect(() => {
        if (tax) {
            setValue('name', tax.name);
            setValue('country', tax.country);
        } else {
            reset();
        }
    }, [tax, setValue, reset]);

    const onSubmit = async (data: EditTaxFormValues) => {
        if (!tax) return;

        try {
            await updateTaxMutation.mutateAsync({
                id: tax.id,
                name: data.name,
                country: data.country,
            });
            onClose();
        } catch (error) {
            console.error('Failed to update tax record:', error);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit Customer">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full">
                <div className="px-8 py-5 flex flex-col gap-4 flex-1 overflow-y-auto scrollbar-hide">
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
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-[#706A85] text-[12px] tracking-[0.4px] leading-[12px] font-semibold uppercase">
                            Name <span className="text-red-500">*</span>
                        </label>
                        <Input
                            id="name"
                            {...register('name')}
                            placeholder="Customer name"
                            className="bg-[#F3F3F5] border-[#F3F3F5] h-[46px] text-[#110733] shadow-none"
                        />
                        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="country" className="text-[#706A85] text-[12px] tracking-[0.4px] leading-[12px] font-semibold uppercase">
                            Country
                        </label>
                        <CustomSelect
                            id="country"
                            value={countryValue}
                            onChange={(val) => setValue('country', val, { shouldValidate: true })}
                            options={countries.map(c => ({ id: c.id, label: c.name }))}
                            className="bg-[#F3F3F5] border-[#F3F3F5] h-[46px] text-[#110733] shadow-none"
                            placeholder="Select a country"
                        />
                        <input type="hidden" {...register('country')} />
                        {errors.country && <p className="text-sm text-red-500">{errors.country.message}</p>}
                    </div>
                </div>

                <div className="h-[72px] border-t border-gray-100 px-6 py-4 flex items-center justify-end gap-3 rounded-b-lg bg-white shrink-0">
                    <Button
                        type="button"
                        onClick={onClose}
                        className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-none px-4 h-10 font-semibold"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={isSubmitting || updateTaxMutation.isPending}
                        className="bg-[#5622FF] hover:bg-[#4b1ee6] px-6 h-10 font-semibold"
                    >
                        {isSubmitting || updateTaxMutation.isPending ? 'Saving...' : 'Save'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
