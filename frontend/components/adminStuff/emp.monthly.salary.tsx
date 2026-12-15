const EmpMonthlySalary = () => {
  return (
          <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Monthly Salary History</h2>
          <p className="text-sm text-neutral-500">
            Monthly salary and deduction records.
          </p>
        </div>

        {monthlySalaries.length === 0 ? (
          <div className="rounded-xl border p-6 text-center">
            <p className="text-sm text-neutral-500">
              No salary records found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {monthlySalaries.map((salary: any) => (
              <div
                key={String(salary._id)}
                className="space-y-5 rounded-xl border p-5"
              >
                {/* Month */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {new Date(`${salary.month}-01T00:00:00`).toLocaleDateString(
                        "en-IN",
                        {
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      {salary.employeeId}
                    </p>
                  </div>

                  <span className="rounded-full border px-3 py-1 text-xs">
                    {salary.totalLateDays ?? 0} Late Days
                  </span>
                </div>

                {/* Salary summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-neutral-500">Monthly Salary</p>
                    <p className="text-lg font-semibold">
                      ₹{(salary.monthlySalary ?? 0).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-500">Remaining Salary</p>
                    <p className="text-lg font-semibold">
                      ₹{(salary.remainingSalary ?? 0).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-500">Total Deductions</p>
                    <p className="font-medium">
                      ₹{(salary.totalDeductionAmount ?? 0).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-neutral-500">Grace Days</p>
                    <p className="font-medium">
                      {salary.graceDaysUsed ?? 0} / {salary.graceDaysAllowed ?? 0}
                    </p>
                  </div>
                </div>

                {/* Deduction history */}
                <div className="space-y-3 border-t pt-4">
                  <h4 className="text-sm font-semibold">Deduction History</h4>

                  {!salary.deductions?.length ? (
                    <p className="text-sm text-neutral-500">
                      No deductions recorded.
                    </p>
                  ) : (
                    salary.deductions.map((deduction: any) => (
                      <div
                        key={String(deduction._id)}
                        className="flex items-center justify-between text-sm"
                      >
                        <div>
                          <p className="font-medium">{deduction.workDate}</p>
                          <p className="text-xs text-neutral-500">
                            {deduction.percentage}% deduction
                          </p>
                        </div>

                        <p className="font-medium">
                          ₹{(deduction.amount ?? 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
  )
}

export default EmpMonthlySalary