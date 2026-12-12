import { useEffect, useState, type FormEvent } from 'react'
import { ImagePlus, LoaderCircle, UserRound } from 'lucide-react'
import {
  adminApi,
  getAdminApiError,
  type AdminProfile,
} from '../../lib/admin-api'

interface ProfileSetupModalProps {
  admin: AdminProfile
  step: 'name' | 'avatar'
  onProfileUpdated: (profile: AdminProfile) => void
}

export default function ProfileSetupModal({
  admin,
  step,
  onProfileUpdated,
}: ProfileSetupModalProps) {
  const [displayName, setDisplayName] = useState(admin.displayName ?? '')
  const [image, setImage] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSaving(true)

    try {
      const { data } = await adminApi.patch<AdminProfile>('/admin/auth/profile', {
        displayName,
      })
      onProfileUpdated({ ...admin, ...data })
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not save your name. Try again.'))
    } finally {
      setIsSaving(false)
    }
  }

  async function saveAvatar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!image) {
      setError('Choose a profile image to continue.')
      return
    }

    setError('')
    setIsSaving(true)
    const formData = new FormData()
    formData.append('image', image)

    try {
      const { data } = await adminApi.post<AdminProfile>(
        '/admin/auth/avatar',
        formData,
      )
      onProfileUpdated({ ...admin, ...data })
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not upload your image. Try again.'))
    } finally {
      setIsSaving(false)
    }
  }

  function handleImageChange(file: File | undefined) {
    setError('')
    setImage(file ?? null)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/50 p-4">
      <section
        aria-labelledby="profile-setup-title"
        aria-modal="true"
        className="w-full max-w-[460px] rounded-3xl bg-white p-7 shadow-2xl sm:p-9"
        role="dialog"
      >
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-neutral-800">
          {step === 'name' ? <UserRound size={22} /> : <ImagePlus size={22} />}
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
          Complete your admin profile
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight" id="profile-setup-title">
          {step === 'name' ? 'What should we call you?' : 'Add your profile photo'}
        </h2>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          {step === 'name'
            ? 'Your name will appear in the dashboard greeting.'
            : 'Your photo will stay in your dashboard as a round profile image.'}
        </p>

        {step === 'name' ? (
          <form className="mt-7 space-y-5" onSubmit={saveName}>
            <label className="block space-y-2 text-sm font-medium">
              Admin name
              <input
                autoFocus
                className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100"
                maxLength={60}
                minLength={2}
                onChange={(event) => setDisplayName(event.target.value)}
                required
                value={displayName}
              />
            </label>
            {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
            <button
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 text-sm font-semibold text-white disabled:opacity-60"
              disabled={isSaving}
              type="submit"
            >
              {isSaving && <LoaderCircle className="animate-spin" size={17} />}
              {isSaving ? 'Saving…' : 'Continue'}
            </button>
          </form>
        ) : (
          <form className="mt-7 space-y-5" onSubmit={saveAvatar}>
            <label className="mx-auto flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-stone-300 bg-stone-50 text-neutral-400 transition hover:border-neutral-700">
              {previewUrl ? (
                <img alt="Profile preview" className="h-full w-full object-cover" src={previewUrl} />
              ) : (
                <ImagePlus size={30} />
              )}
              <input
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                onChange={(event) => handleImageChange(event.target.files?.[0])}
                required
                type="file"
              />
            </label>
            <p className="text-center text-xs text-neutral-500">
              PNG, JPEG, or WebP · up to 8 MB
            </p>
            {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
            <button
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 text-sm font-semibold text-white disabled:opacity-60"
              disabled={isSaving}
              type="submit"
            >
              {isSaving && <LoaderCircle className="animate-spin" size={17} />}
              {isSaving ? 'Uploading…' : 'Save profile photo'}
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
