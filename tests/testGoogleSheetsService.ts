import GoogleSheetsService from "#services/GoogleSheetsService/GoogleSheetsService.js";

(async () => {
  try {
    await GoogleSheetsService.pushData(
      { warehouseName: "Тестовый склад", coef: 123, day: "2026-02-24" },
      "stocks_coefs"
    );
    console.log("Строка успешно добавлена в Google Sheet");
  } catch (err) {
    console.error(err);
  }
})();

/** 
 * Запуск: npx ts-node ./tests/testGoogleSheetsService.ts
 * */
