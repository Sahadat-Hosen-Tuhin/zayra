import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ImagePlus, LoaderCircle, Plus, X } from 'lucide-react'
import {
  adminApi,
  getAdminApiError,
  type AdminProduct,
  type ProductImage,
  type ProductSizeType,
  type ProductTag,
} from '../../lib/admin-api'

interface AdminProductFormProps {
  brandOptions: string[]
  product?: AdminProduct
  typeOptions: string[]
  onSaved: (product: AdminProduct) => void
}

interface ProductFields {
  name: string
  description: string
  sku: string
  sections: string[]
  type: string
  price: string
  salePrice: string
  saleStartsAt: string
  saleEndsAt: string
  costPrice: string
  sizeType: ProductSizeType
  fabric: string
  fit: string
  careInstructions: string
  ageRange: string
  modelHeight: string
  modelSize: string
  construction: '' | 'stitched' | 'unstitched'
  status: 'active' | 'draft'
  featured: boolean
  tags: ProductTag[]
}

interface ProductColorInput {
  name: string
  hex: string
  imageIndex?: number
  imageUrl?: string | null
}

interface LocalImage {
  file?: File
  previewUrl: string
}

interface VariantInput {
  stock: string
  extraPrice: string
}

const sectionOptions = ['Men', 'Women', "Kid's"]
const productTypeOptions = [
  'T-Shirt',
  'Shirt',
  'Pants',
  'Set',
  'Three Piece',
  'Saree',
  'Lehenga',
  'Jacket',
]
const sizePresets: Record<ProductSizeType, string[]> = {
  alphabet: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  number: ['28', '30', '32', '34', '37', '38', '39', '40'],
  'kids-age': ['2-3Y', '4-5Y', '6-7Y'],
  'free-size': ['Free Size'],
  custom: [],
}
const maxGalleryImages = 5
const maxSizeOptions = 20
const maxColorOptions = 10
const maxImageBytes = 8 * 1024 * 1024
const inputClass =
  'h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100'
const textAreaClass =
  'min-h-28 w-full resize-y rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100'

function createInitialFields(product?: AdminProduct): ProductFields {
  return {
    name: product?.name ?? '',
    description: product?.description ?? '',
    sku: product?.sku ?? '',
    sections: product?.sections ?? [],
    type: product?.type ?? product?.category ?? '',
    price: product ? String(product.price) : '',
    salePrice: product?.salePrice == null ? '' : String(product.salePrice),
    saleStartsAt: product?.saleStartsAt?.slice(0, 10) ?? '',
    saleEndsAt: product?.saleEndsAt?.slice(0, 10) ?? '',
    costPrice: product?.costPrice == null ? '' : String(product.costPrice),
    sizeType: product?.sizeType ?? 'alphabet',
    fabric: product?.fabric ?? '',
    fit: product?.fit ?? '',
    careInstructions: product?.careInstructions?.join('\n') ?? '',
    ageRange: product?.ageRange ?? '',
    modelHeight: product?.modelHeight == null ? '' : String(product.modelHeight),
    modelSize: product?.modelSize ?? '',
    construction: product?.construction ?? '',
    status: product?.status ?? 'draft',
    featured: product?.featured ?? false,
    tags: product?.tags ?? [],
  }
}

function variantKey(size: string, colorName: string): string {
  return JSON.stringify([size, colorName.toLowerCase()])
}

function getProductImages(product?: AdminProduct): LocalImage[] {
  if (!product) return []
  if (product.images?.length) {
    return product.images.map((image: ProductImage) => ({ previewUrl: image.url }))
  }
  return product.imageUrl ? [{ previewUrl: product.imageUrl }] : []
}

function getPrimaryImageIndex(product?: AdminProduct): number {
  const primaryIndex = product?.images?.findIndex((image) => image.isPrimary) ?? -1
  return primaryIndex >= 0 ? primaryIndex : 0
}

function getInitialVariantValues(product?: AdminProduct): Record<string, VariantInput> {
  return Object.fromEntries(
    (product?.variants ?? []).map((variant) => [
      variantKey(variant.size, variant.colorName),
      { stock: String(variant.stock), extraPrice: String(variant.extraPrice) },
    ]),
  )
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="space-y-5 border-b border-stone-100 pb-7 last:border-0 last:pb-0">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm text-neutral-500">{description}</p>}
      </div>
      {children}
    </section>
  )
}

function Field({
  label,
  children,
  className = '',
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <label className={`block space-y-2 text-sm font-medium ${className}`}>
      {label}
      {children}
    </label>
  )
}

export default function AdminProductForm({
  brandOptions,
  product,
  typeOptions,
  onSaved,
}: AdminProductFormProps) {
  const [fields, setFields] = useState(() => createInitialFields(product))
  const [customTypeEnabled, setCustomTypeEnabled] = useState(false)
  const [customType, setCustomType] = useState('')
  const [brandSelection, setBrandSelection] = useState(
    product?.brand && brandOptions.includes(product.brand) ? product.brand : '__new__',
  )
  const [newBrand, setNewBrand] = useState(
    product?.brand && !brandOptions.includes(product.brand) ? product.brand : '',
  )
  const [sizes, setSizes] = useState(
    product?.sizes ?? [...sizePresets[product?.sizeType ?? 'alphabet']],
  )
  const [sizeDraft, setSizeDraft] = useState('')
  const [colors, setColors] = useState<ProductColorInput[]>(() =>
    (product?.colors ?? []).map((color) => ({
      name: color.name,
      hex: color.hex,
      imageUrl: color.imageUrl,
    })),
  )
  const [colorNameDraft, setColorNameDraft] = useState('')
  const [colorHexDraft, setColorHexDraft] = useState('#111111')
  const [variantValues, setVariantValues] = useState<Record<string, VariantInput>>(() =>
    getInitialVariantValues(product),
  )
  const [galleryImages, setGalleryImages] = useState<LocalImage[]>(() =>
    getProductImages(product),
  )
  const [primaryImageIndex, setPrimaryImageIndex] = useState(() =>
    getPrimaryImageIndex(product),
  )
  const [sizeChartImage, setSizeChartImage] = useState<LocalImage | null>(() =>
    product?.sizeChartImage?.url
      ? { previewUrl: product.sizeChartImage.url }
      : null,
  )
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const galleryPreviewUrls = useRef<string[]>([])
  const sizeChartPreviewUrl = useRef<string | null>(null)
  const galleryInput = useRef<HTMLInputElement | null>(null)
  const sizeChartInput = useRef<HTMLInputElement | null>(null)

  useEffect(
    () => () => {
      galleryPreviewUrls.current.forEach((url) => URL.revokeObjectURL(url))
      if (sizeChartPreviewUrl.current) URL.revokeObjectURL(sizeChartPreviewUrl.current)
    },
    [],
  )

  function updateField<Key extends keyof ProductFields>(
    key: Key,
    value: ProductFields[Key],
  ) {
    setFields((current) => ({ ...current, [key]: value }))
  }

  function setGalleryFiles(files: File[]) {
    galleryPreviewUrls.current.forEach((url) => URL.revokeObjectURL(url))
    if (galleryInput.current) galleryInput.current.value = ''
    const nextImages = files.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }))
    galleryPreviewUrls.current = nextImages.map((image) => image.previewUrl)
    setGalleryImages(nextImages)
    setPrimaryImageIndex(0)
    setColors((current) =>
      current.map((color) => ({ ...color, imageIndex: undefined, imageUrl: null })),
    )
  }

  function handleGalleryChange(fileList: FileList | null) {
    const files = Array.from(fileList ?? [])
    if (files.length > maxGalleryImages) {
      setError(`Choose no more than ${maxGalleryImages} gallery images.`)
      if (galleryInput.current) galleryInput.current.value = ''
      return
    }
    if (files.some((file) => file.size > maxImageBytes)) {
      setError('Each image must be 8 MB or smaller.')
      if (galleryInput.current) galleryInput.current.value = ''
      return
    }
    setError('')
    setGalleryFiles(files)
  }

  function handleSizeChartChange(file: File | undefined) {
    if (file && file.size > maxImageBytes) {
      setError('The size chart image must be 8 MB or smaller.')
      if (sizeChartInput.current) sizeChartInput.current.value = ''
      return
    }

    setError('')
    if (sizeChartInput.current) sizeChartInput.current.value = ''
    if (sizeChartPreviewUrl.current) {
      URL.revokeObjectURL(sizeChartPreviewUrl.current)
    }
    if (!file) {
      sizeChartPreviewUrl.current = null
      setSizeChartImage(null)
      return
    }

    const previewUrl = URL.createObjectURL(file)
    sizeChartPreviewUrl.current = previewUrl
    setSizeChartImage({ file, previewUrl })
  }

  function changeSizeType(sizeType: ProductSizeType) {
    updateField('sizeType', sizeType)
    setSizes([...sizePresets[sizeType]])
    setSizeDraft('')
  }

  function addSizes(rawSizes = sizeDraft) {
    const newSizes = rawSizes
      .split(',')
      .map((size) => size.trim())
      .filter(Boolean)

    if (newSizes.length === 0) return
    const uniqueSizes = new Set(sizes.map((size) => size.toLowerCase()))
    const additions = newSizes.filter((size) => {
      const normalized = size.toLowerCase()
      if (uniqueSizes.has(normalized)) return false
      uniqueSizes.add(normalized)
      return true
    })
    if (
      sizes.length + additions.length > maxSizeOptions ||
      (sizes.length + additions.length) * colors.length > 200
    ) {
      setError(`A product can have up to ${maxSizeOptions} sizes and 200 variants.`)
      return
    }

    setError('')
    setSizes((current) => [...current, ...additions])
    setSizeDraft('')
  }

  function addColor() {
    const name = colorNameDraft.trim()
    if (!name) {
      setError('Enter a color name before adding it.')
      return
    }
    if (colors.some((color) => color.name.toLowerCase() === name.toLowerCase())) {
      setError('Color names must be unique.')
      return
    }
    if (
      colors.length >= maxColorOptions ||
      sizes.length * (colors.length + 1) > 200
    ) {
      setError(`A product can have up to ${maxColorOptions} colors and 200 variants.`)
      return
    }

    setError('')
    setColors((current) => [...current, { name, hex: colorHexDraft }])
    setColorNameDraft('')
  }

  function toggleSection(section: string) {
    const sections = fields.sections.includes(section)
      ? fields.sections.filter((current) => current !== section)
      : [...fields.sections, section]
    updateField('sections', sections)
  }

  function toggleTag(tag: ProductTag) {
    const isSelected = fields.tags.includes(tag)
    updateField(
      'tags',
      isSelected ? fields.tags.filter((current) => current !== tag) : [...fields.tags, tag],
    )
    if (tag === 'sale' && isSelected) {
      updateField('salePrice', '')
      updateField('saleStartsAt', '')
      updateField('saleEndsAt', '')
    }
  }

  function updateVariant(
    size: string,
    colorName: string,
    key: keyof VariantInput,
    value: string,
  ) {
    const keyForVariant = variantKey(size, colorName)
    setVariantValues((current) => ({
      ...current,
      [keyForVariant]: {
        stock: current[keyForVariant]?.stock ?? '0',
        extraPrice: current[keyForVariant]?.extraPrice ?? '0',
        [key]: value,
      },
    }))
  }

  function resetForm() {
    setFields(createInitialFields())
    setCustomTypeEnabled(false)
    setCustomType('')
    setBrandSelection('__new__')
    setNewBrand('')
    setSizes(sizePresets.alphabet)
    setSizeDraft('')
    setColors([])
    setColorNameDraft('')
    setColorHexDraft('#111111')
    setVariantValues({})
    setGalleryFiles([])
    setPrimaryImageIndex(0)
    handleSizeChartChange(undefined)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (fields.sections.length === 0) {
      setError('Choose at least one section.')
      return
    }
    if (sizes.length === 0 || colors.length === 0) {
      setError('Add at least one size and one color before publishing.')
      return
    }
    if (
      fields.sizeType === 'free-size'
        ? sizes.length !== 1 || sizes[0] !== 'Free Size'
        : sizes.includes('Free Size')
    ) {
      setError('The selected size type does not match the size options.')
      return
    }
    if (galleryImages.length === 0 && !product) {
      setError('Choose at least one product image.')
      return
    }

    const brand = brandSelection === '__new__' ? newBrand.trim() : brandSelection
    const type = customTypeEnabled ? customType.trim() : fields.type
    if (!brand || !type) {
      setError('Choose or enter a brand and product type.')
      return
    }

    if (fields.tags.includes('sale')) {
      const salePrice = Number(fields.salePrice)
      if (!fields.salePrice || !Number.isFinite(salePrice) || salePrice <= 0) {
        setError('Enter a valid sale price.')
        return
      }
      if (salePrice >= Number(fields.price)) {
        setError('Sale price must be lower than the regular price.')
        return
      }
      if (
        fields.saleStartsAt &&
        fields.saleEndsAt &&
        fields.saleStartsAt > fields.saleEndsAt
      ) {
        setError('Sale end date must be on or after the start date.')
        return
      }
    }

    const careInstructions = fields.careInstructions
      .split('\n')
      .map((instruction) => instruction.trim())
      .filter(Boolean)
    if (
      careInstructions.length > 15 ||
      careInstructions.some((instruction) => instruction.length > 200)
    ) {
      setError('Use up to 15 care instructions, with no more than 200 characters each.')
      return
    }

    setError('')
    setIsSaving(true)

    const variants = sizes.flatMap((size) =>
      colors.map((color) => {
        const values = variantValues[variantKey(size, color.name)]
        return {
          size,
          colorName: color.name,
          colorHex: color.hex,
          stock: Number(values?.stock ?? 0),
          extraPrice: Number(values?.extraPrice ?? 0),
        }
      }),
    )

    const productData = {
      name: fields.name,
      description: fields.description,
      sku: fields.sku,
      brand,
      sections: fields.sections,
      type,
      tags: fields.tags,
      price: Number(fields.price),
      salePrice: fields.tags.includes('sale') ? Number(fields.salePrice) : undefined,
      saleStartsAt: fields.saleStartsAt || undefined,
      saleEndsAt: fields.saleEndsAt || undefined,
      costPrice: fields.costPrice ? Number(fields.costPrice) : undefined,
      sizeType: fields.sizeType,
      sizes,
      colors: colors.map((color) => ({
        name: color.name,
        hex: color.hex,
        imageIndex: color.imageIndex,
        imageUrl: color.imageUrl,
      })),
      variants,
      primaryImageIndex,
      fabric: fields.fabric || undefined,
      fit: fields.fit || undefined,
      careInstructions,
      ageRange: fields.ageRange || undefined,
      modelHeight: fields.modelHeight ? Number(fields.modelHeight) : undefined,
      modelSize: fields.modelSize || undefined,
      construction: fields.construction || undefined,
      status: fields.status,
      featured: fields.featured,
    }
    const formData = new FormData()
    formData.append('data', JSON.stringify(productData))
    galleryImages.forEach(({ file }) => {
      if (file) formData.append('images', file)
    })
    if (sizeChartImage?.file) {
      formData.append('sizeChartImage', sizeChartImage.file)
    }

    let savedProduct: AdminProduct | undefined
    try {
      const { data } = product
        ? await adminApi.patch<{ product: AdminProduct }>(
            `/admin/products/${product._id}`,
            formData,
          )
        : await adminApi.post<{ product: AdminProduct }>('/admin/products', formData)
      savedProduct = data.product
      if (!product) resetForm()
    } catch (requestError) {
      setError(
        getAdminApiError(requestError, 'Could not save the product. Please try again.'),
      )
    } finally {
      setIsSaving(false)
    }
    if (savedProduct) onSaved(savedProduct)
  }

  const selectedType = customTypeEnabled ? customType : fields.type
  const hasSaleTag = fields.tags.includes('sale')
  const canConfigureConstruction = ['Three Piece', 'Lehenga'].includes(selectedType)
  const canUploadSizeChart =
    fields.construction === 'stitched' ||
    (fields.sizeType !== 'free-size' && !canConfigureConstruction)
  const availableBrands = [...new Set(brandOptions)].sort((a, b) => a.localeCompare(b))
  const availableTypes = [...new Set([...productTypeOptions, ...typeOptions])]

  return (
    <form
      className="space-y-8 rounded-3xl border border-stone-200 bg-white p-5 sm:p-8"
      onSubmit={handleSubmit}
    >
      <FormSection
        description="Product title, description, brand, and a unique inventory code."
        title={product ? 'Edit basic information' : 'Basic information'}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field className="sm:col-span-2" label="Product name">
            <input
              autoComplete="off"
              className={inputClass}
              maxLength={120}
              minLength={2}
              onChange={(event) => updateField('name', event.target.value)}
              required
              value={fields.name}
            />
          </Field>
          <Field label="SKU / product code">
            <input
              className={inputClass}
              maxLength={64}
              onChange={(event) => updateField('sku', event.target.value.toUpperCase())}
              placeholder="TP-001"
              required
              value={fields.sku}
            />
          </Field>
          <Field label="Brand">
            <select
              className={inputClass}
              onChange={(event) => setBrandSelection(event.target.value)}
              value={brandSelection}
            >
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
              <option value="__new__">Add a new brand</option>
            </select>
          </Field>
          {brandSelection === '__new__' && (
            <Field label="New brand name">
              <input
                className={inputClass}
                maxLength={80}
                onChange={(event) => setNewBrand(event.target.value)}
                required
                value={newBrand}
              />
            </Field>
          )}
        </div>
        <Field label="Description">
          <textarea
            className={textAreaClass}
            maxLength={3000}
            minLength={5}
            onChange={(event) => updateField('description', event.target.value)}
            required
            value={fields.description}
          />
        </Field>
      </FormSection>

      <FormSection
        description="Sections describe the audience; type describes what the product is."
        title="Category"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <fieldset className="space-y-3">
            <legend className="text-sm font-medium">Section (choose all that apply)</legend>
            <div className="flex flex-wrap gap-2">
              {sectionOptions.map((section) => (
                <label
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
                    fields.sections.includes(section)
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-stone-200 text-neutral-700'
                  }`}
                  key={section}
                >
                  <input
                    checked={fields.sections.includes(section)}
                    className="sr-only"
                    onChange={() => toggleSection(section)}
                    type="checkbox"
                  />
                  {section}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-3">
            <Field label="Product type">
              <select
                className={inputClass}
                onChange={(event) => {
                  if (event.target.value === '__custom__') {
                    setCustomTypeEnabled(true)
                    updateField('type', '')
                    updateField('construction', '')
                    setCustomType('')
                  } else {
                    setCustomTypeEnabled(false)
                    setCustomType('')
                    updateField('type', event.target.value)
                    updateField('construction', '')
                  }
                }}
                required
                value={customTypeEnabled ? '__custom__' : fields.type}
              >
                <option value="">Select a type</option>
                {availableTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
                <option value="__custom__">Add a new type</option>
              </select>
            </Field>
            {customTypeEnabled && (
              <Field label="New product type">
                <input
                  className={inputClass}
                  maxLength={60}
                  minLength={2}
                  onChange={(event) => setCustomType(event.target.value)}
                  required
                  value={customType}
                />
              </Field>
            )}
          </div>
        </div>
        {fields.sections.includes("Kid's") && (
          <Field label="Kids' age range (optional)">
            <input
              className={inputClass}
              maxLength={40}
              onChange={(event) => updateField('ageRange', event.target.value)}
              placeholder="2-3Y, 4-5Y"
              value={fields.ageRange}
            />
          </Field>
        )}
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Product flags</legend>
          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm">
              <input
                checked={fields.tags.includes('new-arrival')}
                onChange={() => toggleTag('new-arrival')}
                type="checkbox"
              />
              New arrival
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                checked={hasSaleTag}
                onChange={() => toggleTag('sale')}
                type="checkbox"
              />
              On sale
            </label>
          </div>
        </fieldset>
      </FormSection>

      <FormSection
        description="Sale pricing and dates are optional. Cost price is only visible in the admin API."
        title="Pricing"
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <Field label="Regular price">
            <input
              className={inputClass}
              min="0.01"
              onChange={(event) => updateField('price', event.target.value)}
              required
              step="0.01"
              type="number"
              value={fields.price}
            />
          </Field>
          {hasSaleTag && (
            <>
              <Field label="Sale price">
                <input
                  className={inputClass}
                  min="0.01"
                  onChange={(event) => updateField('salePrice', event.target.value)}
                  required
                  step="0.01"
                  type="number"
                  value={fields.salePrice}
                />
              </Field>
              <Field label="Sale starts (optional)">
                <input
                  className={inputClass}
                  onChange={(event) => updateField('saleStartsAt', event.target.value)}
                  type="date"
                  value={fields.saleStartsAt}
                />
              </Field>
              <Field label="Sale ends (optional)">
                <input
                  className={inputClass}
                  onChange={(event) => updateField('saleEndsAt', event.target.value)}
                  type="date"
                  value={fields.saleEndsAt}
                />
              </Field>
            </>
          )}
          <Field label="Cost price (admin only)">
            <input
              className={inputClass}
              min="0"
              onChange={(event) => updateField('costPrice', event.target.value)}
              step="0.01"
              type="number"
              value={fields.costPrice}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        description="Choose a size type, adjust its options, add colors, then set stock for every combination."
        title="Variants, sizes, and stock"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Size type">
            <select
              className={inputClass}
              onChange={(event) => changeSizeType(event.target.value as ProductSizeType)}
              value={fields.sizeType}
            >
              <option value="alphabet">Alphabet (XS–XXL)</option>
              <option value="number">Number (shoe / waist)</option>
              <option value="kids-age">Kids' age</option>
              <option value="free-size">Free size</option>
              <option value="custom">Custom</option>
            </select>
          </Field>
          {canConfigureConstruction && (
            <Field label="Stitching (optional)">
              <select
                className={inputClass}
                onChange={(event) =>
                  updateField(
                    'construction',
                    event.target.value as ProductFields['construction'],
                  )
                }
                value={fields.construction}
              >
                <option value="">Not specified</option>
                <option value="stitched">Stitched</option>
                <option value="unstitched">Unstitched</option>
              </select>
            </Field>
          )}
        </div>

        {fields.sizeType !== 'free-size' && (
          <div className="space-y-3">
            <p className="text-sm font-medium">Size options</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <span
                  className="inline-flex items-center gap-2 rounded-lg bg-stone-100 px-3 py-2 text-sm"
                  key={size}
                >
                  {size}
                  <button
                    aria-label={`Remove size ${size}`}
                    className="text-neutral-500 hover:text-red-700"
                    onClick={() => setSizes((current) => current.filter((value) => value !== size))}
                    type="button"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
              {sizes.length === 0 && (
                <p className="text-sm text-neutral-500">Add one or more size options.</p>
              )}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                className={inputClass}
                onChange={(event) => setSizeDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addSizes()
                  }
                }}
                placeholder="Add custom sizes (comma separated)"
                value={sizeDraft}
              />
              <button
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 text-sm font-medium hover:bg-stone-50"
                onClick={() => addSizes()}
                type="button"
              >
                <Plus size={16} />
                Add sizes
              </button>
            </div>
          </div>
        )}

        {fields.sizeType === 'free-size' && (
          <p className="rounded-xl bg-stone-50 px-4 py-3 text-sm text-neutral-600">
            Free-size products use one inventory option; size-specific choices are hidden.
          </p>
        )}

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_120px_auto]">
            <Field label="Color name">
              <input
                className={inputClass}
                maxLength={40}
                onChange={(event) => setColorNameDraft(event.target.value)}
                placeholder="Black"
                value={colorNameDraft}
              />
            </Field>
            <Field label="Color code">
              <input
                className={`${inputClass} p-1`}
                onChange={(event) => setColorHexDraft(event.target.value)}
                type="color"
                value={colorHexDraft}
              />
            </Field>
            <button
              className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 text-sm font-medium hover:bg-stone-50"
              onClick={addColor}
              type="button"
            >
              <Plus size={16} />
              Add color
            </button>
          </div>

          {colors.length > 0 && (
            <div className="space-y-3">
              {colors.map((color) => (
                <div
                  className="grid gap-3 rounded-xl border border-stone-200 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
                  key={color.name}
                >
                  <div className="flex items-center gap-3 text-sm">
                    <span
                      aria-label={`${color.name} swatch`}
                      className="h-6 w-6 rounded-full border border-stone-300"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="font-medium">{color.name}</span>
                    <span className="text-neutral-500">{color.hex}</span>
                  </div>
                  <label className="space-y-1 text-xs text-neutral-500">
                    Color image (optional)
                    <select
                      className="h-9 w-full rounded-lg border border-stone-200 bg-white px-2 text-sm text-neutral-800"
                      onChange={(event) => {
                        const imageIndex =
                          event.target.value === '' ? undefined : Number(event.target.value)
                        setColors((current) =>
                          current.map((item) =>
                            item.name === color.name ? { ...item, imageIndex } : item,
                          ),
                        )
                      }}
                      value={color.imageIndex ?? ''}
                    >
                      <option value="">Use main image</option>
                      {galleryImages.map((image, index) => (
                        <option key={`${image.file?.name ?? image.previewUrl}-${index}`} value={index}>
                          Image {index + 1}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    aria-label={`Remove ${color.name} color`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-red-50 hover:text-red-700"
                    onClick={() =>
                      setColors((current) => current.filter((item) => item.name !== color.name))
                    }
                    type="button"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {sizes.length > 0 && colors.length > 0 && (
          <div className="overflow-hidden rounded-xl border border-stone-200">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 bg-stone-50 px-4 py-3">
              <h3 className="text-sm font-semibold">Variant stock</h3>
              <p className="text-xs text-neutral-500">
                {sizes.length * colors.length} size and color combinations
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="text-xs text-neutral-500">
                  <tr>
                    <th className="px-4 py-3 font-medium">Size</th>
                    <th className="px-4 py-3 font-medium">Color</th>
                    <th className="px-4 py-3 font-medium">Stock</th>
                    <th className="px-4 py-3 font-medium">Extra price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {sizes.flatMap((size) =>
                    colors.map((color) => {
                      const key = variantKey(size, color.name)
                      const value = variantValues[key] ?? {
                        stock: '0',
                        extraPrice: '0',
                      }
                      return (
                        <tr key={key}>
                          <td className="px-4 py-2.5 font-medium">{size}</td>
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className="h-4 w-4 rounded-full border border-stone-300"
                                style={{ backgroundColor: color.hex }}
                              />
                              {color.name}
                            </span>
                          </td>
                          <td className="px-4 py-2.5">
                            <input
                              aria-label={`${size} ${color.name} stock`}
                              className="h-9 w-24 rounded-lg border border-stone-200 px-2"
                              min="0"
                              onChange={(event) =>
                                updateVariant(size, color.name, 'stock', event.target.value)
                              }
                              required
                              step="1"
                              type="number"
                              value={value.stock}
                            />
                          </td>
                          <td className="px-4 py-2.5">
                            <input
                              aria-label={`${size} ${color.name} extra price`}
                              className="h-9 w-28 rounded-lg border border-stone-200 px-2"
                              min="0"
                              onChange={(event) =>
                                updateVariant(size, color.name, 'extraPrice', event.target.value)
                              }
                              step="0.01"
                              type="number"
                              value={value.extraPrice}
                            />
                          </td>
                        </tr>
                      )
                    }),
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </FormSection>

      <FormSection
        description={
          product
            ? 'Existing images are kept unless you choose a new gallery; selecting images replaces the current gallery.'
            : 'The first selected image is the default main image. You can choose a different one below.'
        }
        title="Images"
      >
        <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-5 py-7 text-center transition hover:border-neutral-700">
          <ImagePlus className="text-neutral-500" size={28} />
          <span className="mt-3 text-sm font-medium">
            {product ? 'Replace product gallery images (optional)' : 'Choose product gallery images'}
          </span>
          <span className="mt-1 text-xs text-neutral-500">
            JPEG, PNG, or WebP · up to {maxGalleryImages} images · 8 MB each
          </span>
          <input
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            multiple
            onChange={(event) => handleGalleryChange(event.target.files)}
            ref={galleryInput}
            type="file"
          />
        </label>

        {galleryImages.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {galleryImages.map((image, index) => (
              <button
                aria-pressed={primaryImageIndex === index}
                className={`overflow-hidden rounded-xl border text-left ${
                  primaryImageIndex === index
                    ? 'border-neutral-950 ring-2 ring-neutral-950'
                    : 'border-stone-200'
                }`}
                key={`${image.file?.name ?? image.previewUrl}-${index}`}
                onClick={() => setPrimaryImageIndex(index)}
                type="button"
              >
                <img
                  alt={`Product gallery preview ${index + 1}`}
                  className="aspect-square w-full object-cover"
                  src={image.previewUrl}
                />
                <span className="block truncate px-2 py-2 text-xs">
                  {primaryImageIndex === index ? 'Main image' : `Image ${index + 1}`}
                </span>
              </button>
            ))}
          </div>
        )}

        {canUploadSizeChart && (
          <Field label="Size chart image (optional)">
            <input
              accept="image/png,image/jpeg,image/webp"
              className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-stone-100 file:px-3 file:py-2 file:text-sm file:font-medium"
              onChange={(event) => handleSizeChartChange(event.target.files?.[0])}
              ref={sizeChartInput}
              type="file"
            />
            {sizeChartImage && (
              <img
                alt="Size chart preview"
                className="mt-3 max-h-56 rounded-xl border border-stone-200 object-contain"
                src={sizeChartImage.previewUrl}
              />
            )}
          </Field>
        )}
      </FormSection>

      <FormSection title="Product details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Fabric / material (optional)">
            <input
              className={inputClass}
              maxLength={120}
              onChange={(event) => updateField('fabric', event.target.value)}
              placeholder="Cotton, georgette, silk…"
              value={fields.fabric}
            />
          </Field>
          <Field label="Fit (optional)">
            <input
              className={inputClass}
              maxLength={120}
              onChange={(event) => updateField('fit', event.target.value)}
              placeholder="Regular fit"
              value={fields.fit}
            />
          </Field>
          <Field label="Model height in cm (optional)">
            <input
              className={inputClass}
              min="1"
              onChange={(event) => updateField('modelHeight', event.target.value)}
              step="0.1"
              type="number"
              value={fields.modelHeight}
            />
          </Field>
          <Field label="Model size worn (optional)">
            <input
              className={inputClass}
              maxLength={32}
              onChange={(event) => updateField('modelSize', event.target.value)}
              placeholder="M"
              value={fields.modelSize}
            />
          </Field>
          <Field label="Status">
            <select
              className={inputClass}
              onChange={(event) =>
                updateField('status', event.target.value as ProductFields['status'])
              }
              value={fields.status}
            >
              <option value="draft">Draft</option>
              <option value="active">Active</option>
            </select>
          </Field>
        </div>
        <Field label="Care instructions (one instruction per line)">
          <textarea
            className={textAreaClass}
            maxLength={3000}
            onChange={(event) => updateField('careInstructions', event.target.value)}
            placeholder={'Machine wash cold\nHang dry'}
            value={fields.careInstructions}
          />
        </Field>
        <label className="flex items-center gap-2 text-sm">
          <input
            checked={fields.featured}
            onChange={(event) => updateField('featured', event.target.checked)}
            type="checkbox"
          />
          Feature this product on the homepage
        </label>
      </FormSection>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-6">
        <p className="text-xs text-neutral-500">
          Product images are uploaded to Cloudinary and optimized for delivery.
        </p>
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSaving}
          type="submit"
        >
          {isSaving && <LoaderCircle className="animate-spin" size={17} />}
          {isSaving
            ? product
              ? 'Saving changes…'
              : 'Saving product…'
            : product
              ? 'Save changes'
              : 'Save product'}
        </button>
      </div>
    </form>
  )
}
