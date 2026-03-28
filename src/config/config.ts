export const config = {
  maxFileSize: 3 * 1024 * 1024,
  imageTypes: ['image/jpeg', 'image/png', 'image/webp'],
  attributeOptions: [
    {
      label: 'Warna',
      key: 'color',
    },
    {
      label: 'Ukuran',
      key: 'size',
    },
    {
      label: 'Material',
      key: 'material',
    },
    {
      label: 'Jenis',
      key: 'type',
    },
    {
      label: 'Berat',
      key: 'weight',
    },
  ],
}
