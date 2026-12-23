  const handleSwitchMonth = async (targetMonth: string, clearData: boolean) => {
    if (!workingBuffer || !workingTemplate) return;
    setIsBusy(true);
    try {
      const nextBuf = await switchTemplateMonthBuffer(workingBuffer, targetMonth, clearData);
      await saveTemplateWorkbook('working_template', workingTemplate.fileName, nextBuf);
      setWorkingBuffer(nextBuf);
      setWorkingTemplate(await parseMainTemplate(workingTemplate.fileName, nextBuf));
      setPendingEdits({});
      setStatusBanner({
        type: 'ok',
        text: `Bulan aktif diubah ke ${targetMonth} ${workingTemplate.branches.PANJAITAN.year}.`,
      });
    } finally {
      setIsBusy(false);
    }
  };

  const handleBulkFillBranchPresent = (skipSundays: boolean) => {
    if (!currentBranchData) return;
    const maxDays = getDaysInMonth(currentBranchData.year, currentBranchData.monthNumber);
    let queued = 0;

    for (const emp of currentBranchData.employees) {
      for (let d = 1; d <= maxDays; d++) {
        if (skipSundays && isSunday(currentBranchData.year, currentBranchData.monthNumber, d)) {
          continue;
        }
        const oldVal = emp.existingDays[d] ?? '';
        // Hanya isi sel yang masih kosong agar tidak menimpa data yang sudah ada tanpa sengaja
        if (oldVal === '') {
          queueCellChange(activeBranch, emp.rowNumber, emp.name, d, oldVal, 'H');
          queued++;
        }
      }
    }

    setStatusBanner({
      type: 'ok',
      text: `${queued} sel kosong di ${activeBranch} ditandai H (HADIR) di preview.`,
    });
  };