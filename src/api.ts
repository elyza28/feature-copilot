export async function fetchProjectMetrics() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        projects: [
          {
            nombre: 'Proyecto Alpha',
            tareasCompletadas: 45,
            bugsReportados: 8,
            horasRegistradas: 120.5,
          },
          {
            nombre: 'Proyecto Beta',
            tareasCompletadas: 32,
            bugsReportados: 5,
            horasRegistradas: 95.25,
          },
          {
            nombre: 'Proyecto Gamma',
            tareasCompletadas: 58,
            bugsReportados: 12,
            horasRegistradas: 150.75,
          },
        ],
      });
    }, 1000);
  });
}
