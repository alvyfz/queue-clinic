import type { AppwriteException } from 'node-appwrite'

export function isIphone(): boolean {
  return /iPhone/i.test(navigator.userAgent)
}

export function isDesktop(): boolean {
  return window.innerWidth >= 1024
}

export const getErrorMessage = (error: AppwriteException) => {
  return error.message || 'Terjadi kesalahan, mohon coba lagi nanti.'
}

export const formatToRupiah = (value: number) => {
  return value ? 'Rp' + value.toLocaleString('id-ID') : '-'
}

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
