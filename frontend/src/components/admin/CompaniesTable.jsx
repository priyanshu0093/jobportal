import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar'
import { Button } from '../ui/button'
import { Building2, Edit2, Globe, MapPin } from 'lucide-react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getCompanyGradient } from '@/utils/jobHelpers'

const CompaniesTable = () => {
    const { companies, searchCompanyByText } = useSelector(store => store.company);
    const [filterCompany, setFilterCompany] = useState(companies || []);
    const navigate = useNavigate();

    useEffect(() => {
        const filteredCompany = (companies || []).filter((company) => {
            if (!searchCompanyByText) return true;
            return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
        });
        setFilterCompany(filteredCompany);
    }, [companies, searchCompanyByText]);

    if (!filterCompany || filterCompany.length === 0) {
        return (
            <div className='text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl'>
                <Building2 className='w-10 h-10 mx-auto text-violet-500 mb-3' />
                <p className='font-bold text-slate-800 dark:text-slate-100'>No companies registered yet</p>
                <p className='text-sm text-slate-500 dark:text-slate-400 mt-1'>Create your first company profile to start posting jobs.</p>
                <Button onClick={() => navigate("/admin/companies/create")} className="mt-4 rounded-xl gradient-btn">
                    Register Company
                </Button>
            </div>
        );
    }

    return (
        <div>
            {/* Mobile Card List */}
            <div className='space-y-3 md:hidden'>
                {filterCompany.map((company) => (
                    <div
                        key={company._id}
                        className='p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-3'
                    >
                        <div className='flex items-center gap-3 min-w-0'>
                            <Avatar className="w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0">
                                <AvatarImage src={company.logo} alt={company.name} className="object-cover" />
                                <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(company.name)} text-white font-bold`}>
                                    {company.name?.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className='min-w-0'>
                                <h3 className='font-bold text-slate-900 dark:text-white capitalize truncate'>{company.name}</h3>
                                <p className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5 truncate'>
                                    <MapPin className='w-3 h-3 text-orange-500 shrink-0' />
                                    {company.location || "Location not set"} • {company.createdAt?.split("T")[0]}
                                </p>
                            </div>
                        </div>
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => navigate(`/admin/companies/${company._id}`)}
                            className="rounded-xl shrink-0"
                        >
                            <Edit2 className='w-3.5 h-3.5 mr-1' /> Edit
                        </Button>
                    </div>
                ))}
            </div>

            {/* Desktop Table */}
            <div className='hidden md:block overflow-x-auto'>
                <Table>
                    <TableCaption>A list of your recent registered companies</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Company</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Website</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filterCompany.map((company) => (
                            <TableRow key={company._id}>
                                <TableCell>
                                    <div className='flex items-center gap-3'>
                                        <Avatar className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700">
                                            <AvatarImage src={company.logo} alt={company.name} className="object-cover" />
                                            <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(company.name)} text-white font-bold`}>
                                                {company.name?.charAt(0).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className='font-bold capitalize text-slate-900 dark:text-white'>{company.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-slate-600 dark:text-slate-400">
                                    {company.location || "—"}
                                </TableCell>
                                <TableCell>
                                    {company.website ? (
                                        <a
                                            href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className='inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline'
                                        >
                                            <Globe className='w-3.5 h-3.5' /> Visit
                                        </a>
                                    ) : "—"}
                                </TableCell>
                                <TableCell className="text-slate-500 dark:text-slate-400">
                                    {company.createdAt?.split("T")[0]}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => navigate(`/admin/companies/${company._id}`)}
                                        className="rounded-xl"
                                    >
                                        <Edit2 className='w-3.5 h-3.5 mr-1.5' /> Edit
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

export default CompaniesTable
