import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { getCompanyGradient } from '@/utils/jobHelpers'

const CompanyAvatar = ({ logo, name = "Company", className = "w-12 h-12 rounded-xl" }) => {
    const initial = (name || "C").trim().charAt(0).toUpperCase();
    return (
        <Avatar className={`${className} border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800 shrink-0`}>
            <AvatarImage src={logo} alt={name} className="object-cover" />
            <AvatarFallback className={`rounded-xl bg-gradient-to-br ${getCompanyGradient(name)} text-white font-bold`}>
                {initial}
            </AvatarFallback>
        </Avatar>
    )
}

export default CompanyAvatar
