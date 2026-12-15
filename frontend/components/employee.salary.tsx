import { formatCurrency } from '../helpers/formatCurrency'
import { Detail } from './detail'
import { Route as EmployeeRoute } from '#/routes/employee/salary'
import { formatDate } from '../helpers/formatDate';
const EmployeeSalary = () => {
    const { user } = EmployeeRoute.useRouteContext();
    if(!user) return;
    return (

        <div className="space-y-7">

            {/* Today's Salary */}
            <section>
                <div className="mb-5 flex items-center justify-around">
                    <h3 className="text-xs font-semibold tracking-[0.16em] text-neutral-500 dark:text-neutral-400 text-center">
                        TODAY'S SALARY
                    </h3>
                    <span className="text-base text-neutral-400 dark:text-neutral-500">
                        Current month
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-5">
                    <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Monthly salary
                        </p>
                        <p className="mt-1 text-xl font-medium tracking-tight text-neutral-950 dark:text-white">
                            {formatCurrency(user.employeeSalary as number)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Daily salary
                        </p>
                        <p className="mt-1 text-xl font-medium tracking-tight text-neutral-950 dark:text-white">
                            {formatCurrency(user.dailySalary as number)}
                        </p>
                    </div>
                </div>

                <div className="my-5 border-t border-neutral-200 dark:border-neutral-800" />

                <div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Net payable salary
                        for {user.daysWorked} worked days
                    </p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-green-500">
                        {formatCurrency(user.remainingSalary as number)}
                    </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Before deductions
                        </p>
                        <p className="mt-1 text-base font-medium text-neutral-900 dark:text-neutral-100">
                            {formatCurrency(user.payableSalary as number)}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Late deductions
                        </p>
                        <p className="mt-1 text-base font-medium text-neutral-900 dark:text-neutral-100">
                            −{formatCurrency(user.totalDeductionAmount as number)}
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
                    Payable salary is calculated from recorded working days after applicable late deductions.
                </p>
            </section>

            <div className="border-t border-neutral-200 dark:border-neutral-800" />

            {/* Account Activity */}
            <section className='border-b dark:border-neutral-700 not-dark:border-black py-3'>
                <h3 className="mb-4 text-xs font-semibold tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    ACCOUNT ACTIVITY
                </h3>

                <div className="grid grid-cols-2 gap-5">
                    <Detail
                        label="Account created"
                        value={formatDate(user.createdAt as Date)}
                    />
                    <Detail
                        label="Last updated"
                        value={formatDate(user.updatedAt as Date)}
                    />
                </div>
            </section>
            <div>
                <p className='text-[10px] dark:text-neutral-400 uppercase tracking-wider text-center'>Note &rarr; Salary is calculated on ascending basis & only present days are calculated</p>
            </div>
        </div>

    )
}

export default EmployeeSalary