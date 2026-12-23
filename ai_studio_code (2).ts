export async function switchTemplateMonthBuffer(
  templateBuffer: ArrayBuffer,
  targetMonthName: string,
  clearExistingAttendance: boolean
): Promise<ArrayBuffer> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(templateBuffer);
  workbook.calcProperties.fullCalcOnLoad = true;

  for (const sheetName of BRANCH_SHEETS) {
    const ws = workbook.getWorksheet(sheetName);
    if (!ws) continue;

    // Master cell dari merge B1:D1
    ws.getCell('B1').value = targetMonthName;

    if (clearExistingAttendance) {
      for (let rowNum = 4; rowNum <= 13; rowNum++) {
        for (let day = 1; day <= 31; day++) {
          const cell = ws.getCell(rowNum, 1 + day);
          cell.value = null;
          cell.fill = { type: 'pattern', pattern: 'none' };
        }
      }
    }
  }

  const rawOut = (await workbook.xlsx.writeBuffer()) as ArrayBuffer;
  return preserveDynamicArrayMetadata(templateBuffer, rawOut);
}