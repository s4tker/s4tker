export interface Duration {
  readonly Years: number;
  readonly Months: number;
  readonly Days: number;
}

export const ZeroDuration: Duration = {
  Years: 0,
  Months: 0,
  Days: 0,
};

// suma meses respetando fin de mes (31 ene + 1 mes = 28/29 feb)
function AddMonths(Base: Date, Count: number): Date {
  const Result = new Date(Base.getTime());
  const Day = Result.getDate();
  Result.setDate(1);
  Result.setMonth(Result.getMonth() + Count);
  const LastDay = new Date(Result.getFullYear(), Result.getMonth() + 1, 0).getDate();
  Result.setDate(Math.min(Day, LastDay));
  return Result;
}

// tiempo de calendario entre dos fechas: años y meses reales, el resto en dias
export function CalcDuration(From: Date, To: Date): Duration {
  if (To.getTime() <= From.getTime()) return ZeroDuration;

  let TotalMonths =
    (To.getFullYear() - From.getFullYear()) * 12 + (To.getMonth() - From.getMonth());
  if (AddMonths(From, TotalMonths).getTime() > To.getTime()) TotalMonths--;

  const Anchor = AddMonths(From, TotalMonths);

  return {
    Years: Math.floor(TotalMonths / 12),
    Months: TotalMonths % 12,
    Days: Math.floor((To.getTime() - Anchor.getTime()) / 86400000),
  };
}
