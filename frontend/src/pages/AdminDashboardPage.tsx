import axios from 'axios'
import { useEffect, useState } from 'react'
import {
  Boxes,
  ChartNoAxesCombined,
  CirclePlus,
  FileText,
  Layers3,
  LoaderCircle,
  LogOut,
  Package,
  Pencil,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AdminProductForm from '../components/admin/AdminProductForm'
import AdminBlogForm from '../components/admin/AdminBlogForm'
import AdminBlogList from '../components/admin/AdminBlogList'
import ProfileSetupModal from '../components/admin/ProfileSetupModal'
import {
  adminApi,
  getAdminApiError,
  type AdminProduct,
  type AdminBlog,
  type AdminProfile,
} from '../lib/admin-api'

type DashboardTab =
  | 'overview'
  | 'products'
  | 'add-product'
  | 'edit-product'
  | 'blogs'
  | 'add-blog'
  | 'edit-blog'

const navItems: { id: DashboardTab; label: string; icon: typeof ChartNoAxesCombined }[] = [
  { id: 'overview', label: 'Overview', icon: ChartNoAxesCombined },
  { id: 'products', label: 'Products', icon: Boxes },
  { id: 'blogs', label: 'Blogs', icon: FileText },
  { id: 'add-product', label: 'Add product', icon: CirclePlus },
  { id: 'add-blog', label: 'Write a blog post', icon: CirclePlus },
]

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const [admin, setAdmin] = useState<AdminProfile | null>(null)
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [blogs, setBlogs] = useState<AdminBlog[]>([])
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview')
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null)
  const [editingBlog, setEditingBlog] = useState<AdminBlog | null>(null)
  const [profileStep, setProfileStep] = useState<'name' | 'avatar' | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [noticeIsWarning, setNoticeIsWarning] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    let active = true

    async function loadDashboard() {
      try {
        const [profileResponse, productsResponse, blogsResponse] = await Promise.all([
          adminApi.get<AdminProfile>('/admin/auth/me'),
          adminApi.get<{ products: AdminProduct[] }>('/admin/products'),
          adminApi.get<{ blogs: AdminBlog[] }>('/admin/blogs'),
        ])

        if (!active) return
        setAdmin(profileResponse.data)
        setProducts(productsResponse.data.products)
        setBlogs(blogsResponse.data.blogs)
        if (!profileResponse.data.displayName) setProfileStep('name')
        else if (!profileResponse.data.avatarUrl) setProfileStep('avatar')
      } catch (requestError) {
        if (!active) return
        if (axios.isAxiosError(requestError) && requestError.response?.status === 401) {
          navigate('/admin/login', { replace: true })
          return
        }
        setError(getAdminApiError(requestError, 'Could not load the admin dashboard.'))
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadDashboard()
    return () => {
      active = false
    }
  }, [navigate])

  async function logout() {
    setIsLoggingOut(true)
    setError('')
    try {
      await adminApi.post('/admin/auth/logout')
      navigate('/admin/login', { replace: true })
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not log out. Try again.'))
      setIsLoggingOut(false)
    }
  }

  function handleProfileUpdated(profile: AdminProfile) {
    setAdmin(profile)
    if (!profile.displayName) setProfileStep('name')
    else if (!profile.avatarUrl) setProfileStep('avatar')
    else setProfileStep(null)
  }

  function handleProductCreated(product: AdminProduct) {
    setProducts((current) => [product, ...current])
    setEditingProduct(null)
    setActiveTab('products')
  }

  function handleEditProduct(product: AdminProduct) {
    setEditingProduct(product)
    setActiveTab('edit-product')
  }

  function handleProductUpdated(product: AdminProduct) {
    setProducts((current) =>
      current.map((existing) => (existing._id === product._id ? product : existing)),
    )
    setEditingProduct(null)
    setActiveTab('products')
  }

  function handleEditBlog(blog: AdminBlog) {
    setEditingBlog(blog)
    setActiveTab('edit-blog')
  }

  function handleBlogSaved(blog: AdminBlog, warning?: string) {
    setBlogs((current) => {
      const exists = current.some((existing) => existing._id === blog._id)
      return exists
        ? current.map((existing) => (existing._id === blog._id ? blog : existing))
        : [blog, ...current]
    })
    setEditingBlog(null)
    setNotice(warning ?? 'Blog post saved.')
    setNoticeIsWarning(Boolean(warning))
    setActiveTab('blogs')
  }

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-100 text-neutral-500">
        <LoaderCircle className="animate-spin" size={28} />
      </main>
    )
  }

  const pageTitle = {
    overview: 'Overview',
    products: 'Products',
    'add-product': 'Add a product',
    'edit-product': 'Edit product',
    blogs: 'Blog posts',
    'add-blog': 'Write a blog post',
    'edit-blog': 'Edit blog post',
  }[activeTab]
  const brandOptions = [
    ...new Set(
      products
        .map((product) => product.brand?.trim())
        .filter((brand): brand is string => Boolean(brand)),
    ),
  ]
  const typeOptions = [
    ...new Set(
      products
        .map((product) => product.type || product.category)
        .filter((type): type is string => Boolean(type)),
    ),
  ]

  return (
    <div className="min-h-screen bg-stone-100 text-neutral-950">
      <div className="min-h-screen md:pl-64">
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-stone-200 bg-white p-6 md:flex">
          <a className="text-xl font-bold tracking-tight" href="/">
            ZAYRA<span className="text-neutral-400">.</span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-400">
              Admin studio
            </span>
          </a>
          <p className="mb-3 mt-12 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
            Workspace
          </p>
          <nav aria-label="Admin navigation" className="space-y-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                className={`flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium transition ${
                  activeTab === id
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 hover:bg-stone-100 hover:text-neutral-950'
                }`}
                key={id}
                onClick={() => setActiveTab(id)}
                type="button"
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl bg-stone-100 p-4">
            <p className="text-xs font-semibold">Need help?</p>
            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Manage products, blog posts, and images from this workspace.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-stone-200 bg-white/95 px-4 backdrop-blur sm:px-8">
            <div className="md:hidden">
              <p className="font-bold tracking-tight">ZAYRA</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                Admin studio
              </p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold">
                  Hello, {admin?.displayName || 'Admin'}
                </p>
                <p className="text-xs text-neutral-500">{admin?.email}</p>
              </div>
              <div className="h-10 w-10 overflow-hidden rounded-full bg-stone-200">
                {admin?.avatarUrl ? (
                  <img
                    alt={`${admin.displayName || 'Admin'} profile`}
                    className="h-full w-full object-cover"
                    src={admin.avatarUrl}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-neutral-500">
                    <Package size={18} />
                  </div>
                )}
              </div>
              <button
                aria-label="Log out"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-neutral-600 transition hover:bg-stone-100 hover:text-neutral-950 disabled:opacity-50"
                disabled={isLoggingOut}
                onClick={() => void logout()}
                type="button"
              >
                {isLoggingOut ? (
                  <LoaderCircle className="animate-spin" size={17} />
                ) : (
                  <LogOut size={17} />
                )}
              </button>
            </div>
          </header>

          <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
                  Store management
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">{pageTitle}</h1>
              </div>
              {activeTab === 'edit-product' ? (
                <button
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-neutral-700 transition hover:bg-stone-50"
                  onClick={() => {
                    setEditingProduct(null)
                    setActiveTab('products')
                  }}
                  type="button"
                >
                  Cancel edit
                </button>
              ) : activeTab === 'edit-blog' ? (
                <button
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-neutral-700 transition hover:bg-stone-50"
                  onClick={() => {
                    setEditingBlog(null)
                    setActiveTab('blogs')
                  }}
                  type="button"
                >
                  Cancel edit
                </button>
              ) : activeTab !== 'add-product' && activeTab !== 'add-blog' && (
                <button
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
                  onClick={() => setActiveTab(activeTab === 'blogs' ? 'add-blog' : 'add-product')}
                  type="button"
                >
                  <CirclePlus size={17} />
                  {activeTab === 'blogs' ? 'Write a blog post' : 'Add product'}
                </button>
              )}
            </div>

            {notice && (
              <p
                className={`mb-6 rounded-xl px-4 py-3 text-sm ${
                  noticeIsWarning
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-emerald-50 text-emerald-800'
                }`}
                role="status"
              >
                {notice}
              </p>
            )}

            {error && (
              <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            {activeTab === 'overview' && (
              <section aria-label="Store overview">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <StatCard
                    icon={Boxes}
                    label="Total products"
                    value={String(products.length)}
                  />
                  <StatCard
                    icon={Layers3}
                    label="Categories"
                    value={String(
                      new Set(
                        products
                          .map((product) => product.type || product.category)
                          .filter((type): type is string => Boolean(type)),
                      ).size,
                    )}
                  />
                  <StatCard
                    icon={Package}
                    label="Items in stock"
                    value={String(products.reduce((total, product) => total + product.stock, 0))}
                  />
                  <StatCard
                    icon={FileText}
                    label="Published blog posts"
                    value={String(blogs.filter((blog) => blog.status === 'published').length)}
                  />
                </div>
                <ProductList
                  onEdit={handleEditProduct}
                  products={products.slice(0, 5)}
                />
                <div className="mt-8">
                  <AdminBlogList blogs={blogs.slice(0, 3)} onEdit={handleEditBlog} />
                </div>
              </section>
            )}

            {activeTab === 'products' && (
              <ProductList onEdit={handleEditProduct} products={products} />
            )}
            {activeTab === 'blogs' && (
              <AdminBlogList blogs={blogs} onEdit={handleEditBlog} />
            )}
            {activeTab === 'add-product' && (
              <AdminProductForm
                brandOptions={brandOptions}
                onSaved={handleProductCreated}
                typeOptions={typeOptions}
              />
            )}
            {activeTab === 'edit-product' && editingProduct && (
              <AdminProductForm
                brandOptions={brandOptions}
                key={editingProduct._id}
                onSaved={handleProductUpdated}
                product={editingProduct}
                typeOptions={typeOptions}
              />
            )}
            {activeTab === 'add-blog' && (
              <AdminBlogForm
                onCancel={() => setActiveTab('blogs')}
                onSaved={handleBlogSaved}
              />
            )}
            {activeTab === 'edit-blog' && editingBlog && (
              <AdminBlogForm
                blog={editingBlog}
                key={editingBlog._id}
                onCancel={() => {
                  setEditingBlog(null)
                  setActiveTab('blogs')
                }}
                onSaved={handleBlogSaved}
              />
            )}
          </main>
        </div>
      </div>

      {admin && profileStep && (
        <ProfileSetupModal
          admin={admin}
          onProfileUpdated={handleProfileUpdated}
          step={profileStep}
        />
      )}
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof ChartNoAxesCombined
  label: string
  value: string
}) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">{label}</p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-100 text-neutral-700">
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>
    </article>
  )
}

function ProductList({
  products,
  onEdit,
}: {
  products: AdminProduct[]
  onEdit: (product: AdminProduct) => void
}) {
  if (products.length === 0) {
    return (
      <section className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
        <Package className="mx-auto text-neutral-400" size={28} />
        <h2 className="mt-3 text-base font-semibold">No products yet</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Add your first product to see it listed here.
        </p>
      </section>
    )
  }

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
        <h2 className="font-semibold">Recent products</h2>
        <span className="text-xs text-neutral-500">{products.length} shown</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {products.map((product) => (
          <article
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-200/50"
            key={product._id}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
              <img
                alt={product.name}
                className="h-full w-full object-cover"
                loading="lazy"
                src={product.imageUrl}
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                {product.status && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${
                      product.status === 'active'
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-white/90 text-neutral-600'
                    }`}
                  >
                    {product.status}
                  </span>
                )}
                {product.featured && (
                  <span className="rounded-full bg-neutral-950 px-2.5 py-1 text-[11px] font-semibold text-white">
                    Featured
                  </span>
                )}
              </div>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-5">
                    {product.name}
                  </h3>
                  <p className="mt-1 truncate text-xs text-neutral-500">
                    {[product.brand, product.sections?.join(', '), product.type || product.category]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
                <button
                  aria-label={`Edit ${product.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-200 text-neutral-600 transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                  onClick={() => onEdit(product)}
                  type="button"
                >
                  <Pencil size={15} />
                </button>
              </div>
              <div className="flex items-end justify-between border-t border-stone-100 pt-3">
                <div>
                  {product.salePrice != null && (
                    <p className="text-xs text-neutral-400 line-through">
                      ${product.price.toFixed(2)}
                    </p>
                  )}
                  <p className="text-sm font-semibold">
                    ${(product.salePrice ?? product.price).toFixed(2)}
                  </p>
                </div>
                <p className="text-xs text-neutral-500">{product.stock} in stock</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
