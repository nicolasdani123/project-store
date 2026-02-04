import { db } from "./db.helper";

export async function getDbNow(): Promise<Date> {
  const result = await db.$queryRaw<{ now: Date }[]>`
    SELECT NOW() as now
  `;

  if (!result.length) {
    throw new Error("Não foi possível obter a data do BD");
  }
  
  console.log(result[0].now)
  return result[0].now;
}

export default getDbNow;