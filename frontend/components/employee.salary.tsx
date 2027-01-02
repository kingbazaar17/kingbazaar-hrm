import { formatCurrency } from '../helpers/formatCurrency'
import { Detail } from './detail'
import { Route as EmployeeRoute } from '#/routes/employee/salary'
import { formatDate } from '../helpers/formatDate';
const EmployeeSalary = () => {
    const { user } = EmployeeRoute.useRouteContext();
    if (!user) return;
    return (
        <div className="space-y-7 sm:space-y-8">

            {/* Today's Salary */}
            <section className="relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-gradient-to-br from-white via-blue-50/40 to-violet-50/50 p-4 shadow-sm shadow-blue-500/5 dark:border-white/[0.08] dark:from-[#111827] dark:via-[#111827] dark:to-[#17152b] sm:p-6">

                {/* Ambient glow */}
                <div className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-500/10" />
                <div className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-rose-400/10 blur-3xl dark:bg-rose-500/10" />

                <div className="relative">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <div className="h-7 w-1 rounded-full bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500" />
                            <h3 className="text-xs font-bold tracking-[0.16em] text-neutral-700 dark:text-neutral-200">
                                TODAY'S SALARY
                            </h3>
                        </div>

                        <span className="rounded-full border border-blue-200/70 bg-blue-50/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                            Current month
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-5">
                        <div className="rounded-xl border border-blue-100/80 bg-white/70 p-3.5 dark:border-blue-400/10 dark:bg-blue-400/[0.04] sm:p-4">
                            <p className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
                                Monthly salary
                            </p>
                            <p className="mt-2 break-words text-lg font-bold tracking-tight text-neutral-900 dark:text-white sm:text-xl">
                                {formatCurrency(user.employeeSalary as number)}
                            </p>
                        </div>

                        <div className="rounded-xl border border-violet-100/80 bg-white/70 p-3.5 dark:border-violet-400/10 dark:bg-violet-400/[0.04] sm:p-4">
                            <p className="text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
                                Daily salary
                            </p>
                            <p className="mt-2 break-words text-lg font-bold tracking-tight text-neutral-900 dark:text-white sm:text-xl">
                                {formatCurrency(user.dailySalary as number)}
                            </p>
                        </div>
                    </div>

                    <div className="my-6 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-white/10" />

                    {/* Net payable */}
                    <div className="rounded-xl border border-emerald-200/60 bg-gradient-to-br from-emerald-50/80 via-white/70 to-teal-50/60 p-4 dark:border-emerald-400/15 dark:from-emerald-400/[0.09] dark:via-emerald-400/[0.03] dark:to-teal-400/[0.06] sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs font-semibold tracking-wide text-neutral-600 dark:text-neutral-300">
                                NET PAYABLE SALARY
                            </p>
                            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                                {user.daysWorked} worked days
                            </span>
                        </div>

                        <p className="mt-3 break-words text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 sm:text-4xl">
                            {formatCurrency(user.remainingSalary as number)}
                        </p>
                        <p className="mt-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                            Your calculated salary after applicable deductions
                        </p>
                    </div>

                    {/* Salary breakdown */}
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5">
                        <div className="rounded-xl border border-neutral-200/80 bg-white/60 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.025] sm:p-4">
                            <div className="mb-2 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                                <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                                    Before deductions
                                </p>
                            </div>
                            <p className="break-words text-base font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-lg">
                                {formatCurrency(user.payableSalary as number)}
                            </p>
                        </div>

                        <div className="rounded-xl border border-rose-200/60 bg-rose-50/40 p-3.5 dark:border-rose-400/10 dark:bg-rose-400/[0.04] sm:p-4">
                            <div className="mb-2 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                                <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                                    Late deductions
                                </p>
                            </div>
                            <p className="break-words text-base font-bold tracking-tight text-rose-600 dark:text-rose-400 sm:text-lg">
                                −{formatCurrency(user.totalDeductionAmount as number)}
                            </p>
                        </div>
                    </div>

                    <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                        <span className="mt-0.5 text-blue-500">ⓘ</span>
                        Payable salary is calculated from recorded working days after applicable late deductions.
                    </p>
                </div>
            </section>

            {/* Account Activity */}
            <section className="rounded-2xl border border-neutral-200/80 bg-white/70 p-4 dark:border-white/[0.08] dark:bg-[#111827]/70 sm:p-5">
                <div className="mb-5 flex items-center gap-2.5">
                    <div className="h-7 w-1 rounded-full bg-gradient-to-b from-rose-500 to-violet-500" />
                    <h3 className="text-xs font-bold tracking-[0.16em] text-neutral-700 dark:text-neutral-200">
                        ACCOUNT ACTIVITY
                    </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
                    <div className="rounded-xl border border-neutral-200/70 bg-neutral-50/70 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.025] sm:p-4">
                        <Detail
                            label="Account created"
                            value={formatDate(user.createdAt as Date)}
                        />
                    </div>

                    <div className="rounded-xl border border-neutral-200/70 bg-neutral-50/70 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.025] sm:p-4">
                        <Detail
                            label="Last updated"
                            value={formatDate(user.updatedAt as Date)}
                        />
                    </div>
                </div>
            </section>

            {/* Salary note */}
            <div className="rounded-xl border border-violet-200/50 bg-gradient-to-r from-blue-50/60 via-violet-50/60 to-rose-50/60 px-4 py-3 dark:border-violet-400/10 dark:from-blue-400/[0.04] dark:via-violet-400/[0.06] dark:to-rose-400/[0.04]">
                <p className="text-center text-[10px] font-medium leading-relaxed tracking-wide text-neutral-500 dark:text-neutral-400 sm:text-[11px]">
                    <span className="font-bold text-violet-600 dark:text-violet-400">NOTE</span>
                    <span className="mx-2 text-neutral-300 dark:text-neutral-600">→</span>
                    Salary is calculated on an ascending basis, and only present days are calculated.
                </p>
            </div>

        </div>

    )
}

export default EmployeeSalary