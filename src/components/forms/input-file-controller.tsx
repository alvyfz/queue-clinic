import { Controller } from 'react-hook-form'
import { Button, Input } from '@heroui/react'
import { useEffect, useRef, useState } from 'react'
import { File as FileIcon, UploadCloud, X } from 'lucide-react'
import type { ChangeEvent } from 'react'
import type { Control, FieldValues, Path } from 'react-hook-form'

// Definisikan tipe untuk props, memperluas fungsionalitas
interface InputFileControllerProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  label?: string
  accept?: string // example: 'image/*, .pdf'
  isRequired?: boolean
}

export function InputFileController<T extends FieldValues>({
  name,
  control,
  label,
  accept,
  isRequired,
}: InputFileControllerProps<T>) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const [preview, setPreview] = useState<string | null>(null)
        const fileValue = field.value as File | null

        // Efek untuk membuat dan membersihkan URL preview
        useEffect(() => {
          if (fileValue && fileValue instanceof File) {
            // Cek apakah file adalah gambar untuk preview
            if (fileValue.type.startsWith('image/')) {
              const objectUrl = URL.createObjectURL(fileValue)
              setPreview(objectUrl)
              // Cleanup function untuk menghindari memory leak
              return () => URL.revokeObjectURL(objectUrl)
            }
          }
          // Jika bukan file atau bukan gambar, hapus preview
          setPreview(null)
        }, [fileValue])

        // Handler untuk perubahan input file
        const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
          const file = e.target.files?.[0]
          field.onChange(file || null) // Serahkan File object ke react-hook-form
        }

        // Handler untuk menghapus file
        const handleRemoveFile = () => {
          field.onChange(null)
          if (inputRef.current) {
            inputRef.current.value = '' // Reset input file DOM
          }
        }

        return (
          <div className="w-full">
            {label && (
              <label
                className={`block font-medium text-left mb-2 ${fieldState.error ? 'text-danger' : 'text-accent'} ${preview ? 'text-xs' : 'text-sm'}`}
              >
                {label}
                {isRequired && <span className="text-danger">*</span>}
              </label>
            )}
            <div
              className={`relative bg-surface-secondary hover:bg-surface-hover rounded-xl px-3 py-2 text-center transition-colors
                ${fieldState.error ? 'border-danger' : ''}
                ${fileValue ? 'h-auto' : 'h-32'} `}
            >
              <div className="flex items-center justify-center">
                {fileValue ? (
                  // Tampilan setelah file dipilih
                  <div className="relative w-full max-w-50">
                    {preview ? (
                      <img src={preview} alt="Preview" width={200} />
                    ) : (
                      // Preview untuk file non-gambar
                      <div className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-md">
                        <FileIcon className="w-10 h-10 text-field-placeholder" />
                        <span className="mt-2 text-sm text-field-placeholder break-all">
                          {fileValue.name}
                        </span>
                      </div>
                    )}
                    {/* Tombol Hapus File */}
                    <Button
                      isIconOnly
                      size="sm"
                      variant="danger-soft"
                      className="absolute -top-2.5 -right-2.5 rounded-full z-10"
                      onPress={handleRemoveFile}
                    >
                      <X size={16} />
                    </Button>
                  </div>
                ) : (
                  // Tampilan untuk upload
                  <div
                    className="flex flex-col items-center cursor-pointer"
                    onClick={() => inputRef.current?.click()}
                  >
                    <UploadCloud className="w-8 mt-4 h-8 text-muted" />
                    <p className="mt-2 text-sm text-muted">
                      Klik untuk mengunggah atau seret file
                    </p>
                    <p className="text-xs text-muted">{accept}</p>
                  </div>
                )}

                {/* Input file yang disembunyikan */}
                <Input
                  ref={inputRef}
                  type="file"
                  accept={accept}
                  onChange={handleFileChange}
                  className="hidden"
                  aria-hidden="true"
                />
              </div>
            </div>
            {/* Pesan Error */}
            {fieldState.error && (
              <p className="mt-1 text-xs text-danger">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
