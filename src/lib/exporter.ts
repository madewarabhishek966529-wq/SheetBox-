import type { Row } from '@/types/sheetbox';

const save = (href: string, name: string) => {
  const a = document.createElement('a');
  a.href = href; a.download = name; a.click();
};
export async function exportCsv(rows: Row[], name: string) {
  const { default: Papa } = await import('papaparse');
  const url = URL.createObjectURL(new Blob(['\ufeff' + Papa.unparse(rows, { escapeFormulae: true })], { type: 'text/csv' }));
  save(url, `${name}.csv`);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export async function exportXlsx(rows: Row[], name: string) {
  const XLSX = await import('xlsx');
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), 'Data');
  XLSX.writeFile(wb, `${name}.xlsx`);
}
export async function exportSnapshot(el: HTMLElement, name: string, kind: 'png' | 'pdf') {
  const { default: html2canvas } = await import('html2canvas');
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: getComputedStyle(document.body).backgroundColor });
  const img = canvas.toDataURL('image/png');
  if (kind === 'png') return save(img, `${name}.png`);
  const { jsPDF } = await import('jspdf');
  const w = canvas.width / 2, h = canvas.height / 2;
  const pdf = new jsPDF({ orientation: w > h ? 'landscape' : 'portrait', unit: 'px', format: [w, h] });
  pdf.addImage(img, 'PNG', 0, 0, w, h);
  pdf.save(`${name}.pdf`);
}
