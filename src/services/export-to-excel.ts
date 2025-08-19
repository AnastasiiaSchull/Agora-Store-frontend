import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * Универсальный экспорт данных в Excel
 * @param data - массив объектов
 * @param fileName - имя итогового файла
 */
export async function exportToExcel<T extends Record<string, any>>(
  data: T[],
  fileName: string = 'export.xlsx'
) {
  if (!data || data.length === 0) {
    console.warn('No data for export');
    return;
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Sheet 1');

  // Автоматически создаём заголовки на основе ключей первого объекта
  worksheet.columns = Object.keys(data[0]).map((key) => ({
    header: key,
    key,
    width: 25,
  }));

  // Заполняем строки
  data.forEach((item) => {
    worksheet.addRow(item);
  });

  // Генерация и сохранение файла
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type:
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8',
  });

  saveAs(blob, fileName);
}
