import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Calendar,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Settings,
  Tags,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage.tsx';
import { GENERATED_IMAGES } from '../data/studioContent.ts';
import { logOutFirebase } from '../lib/firebase.ts';
import type {
  AdminProfile,
  Category,
  Consultation,
  Enquiry,
  Project,
  RoutePath,
  StudioSettings,
} from '../types.ts';

interface AdminDashboardPageProps {
  admin: AdminProfile;
  onLogout: () => void;
  onNavigate: (path: RoutePath) => void;
  onDataChanged: () => void;
}

type TabKey =
  | 'overview'
  | 'projects'
  | 'categories'
  | 'enquiries'
  | 'bookings'
  | 'settings';

const CURATED_MEDIA = Object.values(GENERATED_IMAGES);

export function AdminDashboardPage({
  admin,
  onLogout,
  onNavigate,
  onDataChanged,
}: AdminDashboardPageProps) {
  const [tab, setTab] = useState<TabKey>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [settings, setSettings] = useState<StudioSettings | null>(null);

  // Project Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [savingProject, setSavingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
    title: '',
    categoryName: 'Residential Architecture',
    location: '',
    year: new Date().getFullYear().toString(),
    areaSqm: '',
    client: 'Private Commission',
    shortDescription: '',
    concept: '',
    materials: '',
    coverImage: CURATED_MEDIA[0] as string,
    galleryImages: [CURATED_MEDIA[0]] as string[],
    featured: false,
    status: 'published' as 'published' | 'draft',
    sortOrder: 10,
  });

  // Category Form
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [savingCat, setSavingCat] = useState(false);

  // Settings Save State
  const [savingSettings, setSavingSettings] = useState(false);

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const authFetch = useCallback(
    async (url: string, init: RequestInit = {}) => {
      const headers = new Headers(init.headers);
      headers.set('Authorization', `Bearer ${admin.token}`);
      if (typeof init.body === 'string' && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      const res = await fetch(url, { ...init, headers });
      if (res.status === 401) {
        onLogout();
        throw new Error('Session expired. Please sign in again.');
      }
      return res;
    },
    [admin.token, onLogout],
  );

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authFetch('/api/admin/overview');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to load dashboard.');
      setProjects(data.projects || []);
      setCategories(data.categories || []);
      setEnquiries(data.enquiries || []);
      setConsultations(data.consultations || []);
      setSettings(data.settings || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load studio records.');
    } finally {
      setLoading(false);
    }
  }, [authFetch]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const handleSignOut = async () => {
    if (admin.source === 'firebase') {
      await logOutFirebase().catch(() => {});
    }
    onLogout();
  };

  const openNewProject = () => {
    setEditingId(null);
    setProjectForm({
      title: '',
      categoryName: categories[0]?.name || 'Residential Architecture',
      location: '',
      year: new Date().getFullYear().toString(),
      areaSqm: '',
      client: 'Private Commission',
      shortDescription: '',
      concept: '',
      materials: '',
      coverImage: CURATED_MEDIA[0],
      galleryImages: [CURATED_MEDIA[0]],
      featured: false,
      status: 'published',
      sortOrder: projects.length + 1,
    });
    setEditorOpen(true);
  };

  const openEditProject = (p: Project) => {
    setEditingId(p.id);
    setProjectForm({
      title: p.title,
      categoryName: p.categoryName,
      location: p.location,
      year: p.year,
      areaSqm: p.areaSqm,
      client: p.client,
      shortDescription: p.shortDescription,
      concept: p.concept,
      materials: p.materials,
      coverImage: p.coverImage,
      galleryImages:
        p.galleryImages && p.galleryImages.length > 0 ? p.galleryImages : [p.coverImage],
      featured: p.featured,
      status: p.status,
      sortOrder: p.sortOrder,
    });
    setEditorOpen(true);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please upload a JPG, PNG, or WebP photograph.');
      return;
    }
    if (file.size > 1_800_000) {
      setError('Uploaded image must be smaller than 1.8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (result) {
        setProjectForm((prev) => ({
          ...prev,
          coverImage: result,
          galleryImages: prev.galleryImages.includes(result)
            ? prev.galleryImages
            : [result, ...prev.galleryImages],
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProject = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSavingProject(true);
    try {
      const url = editingId ? `/api/admin/projects/${editingId}` : '/api/admin/projects';
      const method = editingId ? 'PUT' : 'POST';
      const res = await authFetch(url, {
        method,
        body: JSON.stringify(projectForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to save project.');
      setEditorOpen(false);
      flashToast(editingId ? 'Project updated.' : 'New project added.');
      await loadOverview();
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Unable to delete project.');
      setProjects((prev) => prev.filter((p) => p.id !== id));
      flashToast('Project removed.');
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleCreateCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    setSavingCat(true);
    try {
      const res = await authFetch('/api/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ name: newCatName.trim(), description: newCatDesc.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to create category.');
      setCategories((prev) => [...prev, data.category]);
      setNewCatName('');
      setNewCatDesc('');
      flashToast('Category added.');
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to add category.');
    } finally {
      setSavingCat(false);
    }
  };

  const handleDeleteCategory = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Unable to delete category.');
      setCategories((prev) => prev.filter((c) => c.id !== id));
      flashToast('Category deleted.');
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleEnquiryStatus = async (id: number, status: Enquiry['status']) => {
    try {
      const res = await authFetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');
      setEnquiries((prev) => prev.map((enq) => (enq.id === id ? data.enquiry : enq)));
      flashToast('Enquiry status updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleDeleteEnquiry = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed.');
      setEnquiries((prev) => prev.filter((enq) => enq.id !== id));
      flashToast('Enquiry deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleConsultationStatus = async (
    id: number,
    status: Consultation['status'],
  ) => {
    try {
      const res = await authFetch(`/api/admin/consultations/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');
      setConsultations((prev) => prev.map((c) => (c.id === id ? data.consultation : c)));
      flashToast('Booking status updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleDeleteConsultation = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/consultations/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed.');
      setConsultations((prev) => prev.filter((c) => c.id !== id));
      flashToast('Booking deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await authFetch('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to save settings.');
      setSettings(data.settings);
      flashToast('Studio information updated.');
      onDataChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingSettings(false);
    }
  };

  const navItems: Array<{ key: TabKey; label: string; icon: typeof LayoutDashboard }> = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'projects', label: 'Projects', icon: FolderKanban },
    { key: 'categories', label: 'Categories', icon: Tags },
    { key: 'enquiries', label: 'Enquiries', icon: Mail },
    { key: 'bookings', label: 'Bookings', icon: Calendar },
    { key: 'settings', label: 'Studio Info', icon: Settings },
  ];

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'new').length;
  const pendingBookingsCount = consultations.filter((c) => c.status === 'pending').length;

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#171717] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[#171717] text-[#F4F1EA] flex flex-col justify-between p-6 lg:min-h-screen">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-editorial text-2xl tracking-[0.14em] cursor-pointer"
            >
              ARCHÉ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/')}
              title="View public site"
              className="text-[#A6A49E] hover:text-[#F4F1EA] cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#777C68] text-[#F4F1EA] font-medium'
                      : 'text-[#A6A49E] hover:text-[#F4F1EA] hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                  <span>{item.label}</span>
                  {item.key === 'enquiries' && newEnquiriesCount > 0 && (
                    <span className="ml-auto font-tabular text-[11px]">{newEnquiriesCount}</span>
                  )}
                  {item.key === 'bookings' && pendingBookingsCount > 0 && (
                    <span className="ml-auto font-tabular text-[11px]">
                      {pendingBookingsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block pt-6 border-t border-[#F4F1EA]/15 space-y-4">
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-[#F4F1EA] truncate">{admin.name}</p>
            <p className="text-[11px] text-[#A6A49E] truncate">{admin.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 text-xs text-[#A6A49E] hover:text-[#F4F1EA] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-6 md:p-10 space-y-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#A6A49E]/40 pb-6">
          <div>
            <p className="text-xs text-[#777C68] tracking-[0.06em]">Studio Administration</p>
            <h1 className="font-editorial text-3xl md:text-4xl text-[#171717]">
              {navItems.find((n) => n.key === tab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {tab === 'projects' && (
              <button
                type="button"
                onClick={openNewProject}
                className="inline-flex items-center gap-2 bg-[#171717] text-[#F4F1EA] px-5 py-2.5 text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="lg:hidden inline-flex items-center gap-2 border border-[#171717]/40 px-4 py-2 text-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {toast && (
          <div className="p-3.5 bg-[#777C68] text-[#F4F1EA] text-xs tracking-[0.03em]">
            {toast}
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="p-3.5 bg-[#FDF2F2] border border-[#B91C1C]/30 text-xs text-[#991B1B] flex items-center justify-between gap-4"
          >
            <span>{error}</span>
            <button type="button" onClick={() => setError('')} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {loading ? (
          <div className="py-20 flex items-center justify-center gap-3 text-sm text-[#171717]/65">
            <Loader2 className="w-5 h-5 animate-spin" />
            Loading studio records...
          </div>
        ) : (
          <>
            {/* OVERVIEW */}
            {tab === 'overview' && (
              <div className="space-y-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: 'Published Projects', value: projects.filter((p) => p.status === 'published').length },
                    { label: 'Categories', value: categories.length },
                    { label: 'New Enquiries', value: newEnquiriesCount },
                    { label: 'Pending Bookings', value: pendingBookingsCount },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="bg-white border border-[#A6A49E]/35 p-6 space-y-2"
                    >
                      <p className="font-editorial text-4xl text-[#171717] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-[#171717]/65">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="bg-white border border-[#A6A49E]/35 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#A6A49E]/25 pb-3">
                      <h2 className="font-editorial text-2xl">Recent Enquiries</h2>
                      <button
                        type="button"
                        onClick={() => setTab('enquiries')}
                        className="text-xs text-[#777C68] underline underline-offset-4 cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    {enquiries.slice(0, 4).map((e) => (
                      <div
                        key={e.id}
                        className="flex items-baseline justify-between gap-4 py-2 border-b border-[#A6A49E]/15 last:border-0 text-sm"
                      >
                        <div>
                          <p className="font-medium text-[#171717]">{e.fullName}</p>
                          <p className="text-xs text-[#171717]/60">
                            {e.projectType} · {e.estimatedBudget}
                          </p>
                        </div>
                        <span className="text-xs text-[#777C68] capitalize">{e.status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white border border-[#A6A49E]/35 p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#A6A49E]/25 pb-3">
                      <h2 className="font-editorial text-2xl">Upcoming Consultations</h2>
                      <button
                        type="button"
                        onClick={() => setTab('bookings')}
                        className="text-xs text-[#777C68] underline underline-offset-4 cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    {consultations.slice(0, 4).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-baseline justify-between gap-4 py-2 border-b border-[#A6A49E]/15 last:border-0 text-sm"
                      >
                        <div>
                          <p className="font-medium text-[#171717]">{c.fullName}</p>
                          <p className="text-xs text-[#171717]/60">
                            {c.meetingType} · <span className="font-tabular">{c.preferredDate}</span>
                          </p>
                        </div>
                        <span className="font-tabular text-xs text-[#777C68]">{c.timeSlot}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* PROJECTS */}
            {tab === 'projects' && (
              <div className="bg-white border border-[#A6A49E]/35 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-[#A6A49E]/35 text-[11px] text-[#171717]/60 tracking-[0.04em]">
                      <th className="py-3.5 px-5 font-medium">Project</th>
                      <th className="py-3.5 px-4 font-medium">Category</th>
                      <th className="py-3.5 px-4 font-medium">Location</th>
                      <th className="py-3.5 px-4 font-medium">Year</th>
                      <th className="py-3.5 px-4 font-medium">Status</th>
                      <th className="py-3.5 px-5 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#A6A49E]/20 text-sm">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-[#F4F1EA]/50">
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-3.5">
                            <SafeImage
                              src={p.coverImage}
                              alt={p.title}
                              className="w-16 h-11 object-cover bg-[#E5E0D5] shrink-0"
                            />
                            <div>
                              <p className="font-editorial text-lg leading-tight text-[#171717]">
                                {p.title}
                              </p>
                              {p.featured && (
                                <span className="text-[11px] text-[#777C68]">Featured</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#171717]/75">{p.categoryName}</td>
                        <td className="py-3.5 px-4 text-xs text-[#171717]/75">{p.location}</td>
                        <td className="py-3.5 px-4 font-tabular text-xs text-[#171717]/75">
                          {p.year}
                        </td>
                        <td className="py-3.5 px-4 text-xs capitalize text-[#777C68]">
                          {p.status}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              aria-label={`Edit ${p.title}`}
                              onClick={() => openEditProject(p)}
                              className="p-2 text-[#171717]/65 hover:text-[#171717] cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${p.title}`}
                              onClick={() => handleDeleteProject(p.id)}
                              className="p-2 text-[#171717]/55 hover:text-[#B91C1C] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* CATEGORIES */}
            {tab === 'categories' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <form
                  onSubmit={handleCreateCategory}
                  className="lg:col-span-5 bg-white border border-[#A6A49E]/35 p-7 space-y-5 h-fit"
                >
                  <h2 className="font-editorial text-2xl">Add New Category</h2>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#171717]/75">Category Name *</span>
                    <input
                      type="text"
                      required
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="Cultural Pavilions"
                      className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#171717]/75">Short Description</span>
                    <input
                      type="text"
                      value={newCatDesc}
                      onChange={(e) => setNewCatDesc(e.target.value)}
                      placeholder="Exhibition and civic gathering spaces."
                      className="w-full border-b border-[#A6A49E] py-2 text-sm focus:outline-none focus:border-[#171717]"
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={savingCat}
                    className="px-6 py-2.5 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
                  >
                    {savingCat ? 'Adding...' : 'Add Category'}
                  </button>
                </form>

                <div className="lg:col-span-7 bg-white border border-[#A6A49E]/35 divide-y divide-[#A6A49E]/25">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-editorial text-xl text-[#171717]">{cat.name}</p>
                        <p className="text-xs text-[#171717]/60">{cat.description}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete ${cat.name}`}
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="p-2 text-[#171717]/50 hover:text-[#B91C1C] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ENQUIRIES */}
            {tab === 'enquiries' && (
              <div className="space-y-4">
                {enquiries.length === 0 ? (
                  <p className="bg-white border border-[#A6A49E]/35 p-10 text-sm text-[#171717]/65">
                    No client enquiries submitted yet.
                  </p>
                ) : (
                  enquiries.map((enq) => (
                    <article
                      key={enq.id}
                      className="bg-white border border-[#A6A49E]/35 p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#A6A49E]/25 pb-4">
                        <div className="space-y-1">
                          <h3 className="font-editorial text-2xl text-[#171717]">
                            {enq.fullName}
                          </h3>
                          <p className="text-xs text-[#171717]/65">
                            {enq.email}
                            {enq.phone ? ` · ${enq.phone}` : ''}
                          </p>
                          <p className="text-xs text-[#777C68]">
                            {enq.projectType} · {enq.estimatedBudget}
                            {enq.projectLocation ? ` · ${enq.projectLocation}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <select
                            aria-label="Enquiry status"
                            value={enq.status}
                            onChange={(e) =>
                              handleEnquiryStatus(
                                enq.id,
                                e.target.value as Enquiry['status'],
                              )
                            }
                            className="border border-[#A6A49E]/55 bg-[#F4F1EA] px-3 py-1.5 text-xs focus:outline-none focus:border-[#171717]"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            aria-label="Delete enquiry"
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="p-2 text-[#171717]/50 hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-[#171717]/80 leading-relaxed">{enq.message}</p>
                    </article>
                  ))
                )}
              </div>
            )}

            {/* BOOKINGS */}
            {tab === 'bookings' && (
              <div className="bg-white border border-[#A6A49E]/35 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[780px]">
                  <thead>
                    <tr className="border-b border-[#A6A49E]/35 text-[11px] text-[#171717]/60">
                      <th className="py-3.5 px-5 font-medium">Client</th>
                      <th className="py-3.5 px-4 font-medium">Format</th>
                      <th className="py-3.5 px-4 font-medium">Date &amp; Time</th>
                      <th className="py-3.5 px-4 font-medium">Brief</th>
                      <th className="py-3.5 px-4 font-medium">Status</th>
                      <th className="py-3.5 px-5 font-medium text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#A6A49E]/20 text-sm">
                    {consultations.map((c) => (
                      <tr key={c.id} className="hover:bg-[#F4F1EA]/45">
                        <td className="py-4 px-5">
                          <p className="font-medium text-[#171717]">{c.fullName}</p>
                          <p className="text-xs text-[#171717]/60">{c.email}</p>
                        </td>
                        <td className="py-4 px-4 text-xs text-[#171717]/80">{c.meetingType}</td>
                        <td className="py-4 px-4 font-tabular text-xs text-[#171717]">
                          {c.preferredDate} · {c.timeSlot}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#171717]/70 max-w-xs truncate">
                          {c.projectBrief || '—'}
                        </td>
                        <td className="py-4 px-4">
                          <select
                            aria-label="Booking status"
                            value={c.status}
                            onChange={(e) =>
                              handleConsultationStatus(
                                c.id,
                                e.target.value as Consultation['status'],
                              )
                            }
                            className="border border-[#A6A49E]/55 bg-[#F4F1EA] px-2.5 py-1 text-xs focus:outline-none focus:border-[#171717]"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            aria-label="Delete booking"
                            onClick={() => handleDeleteConsultation(c.id)}
                            className="p-2 text-[#171717]/50 hover:text-[#B91C1C] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* STUDIO INFO */}
            {tab === 'settings' && settings && (
              <form
                onSubmit={handleSaveSettings}
                className="bg-white border border-[#A6A49E]/35 p-8 md:p-10 space-y-6 max-w-4xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { key: 'studioName', label: 'Studio Name' },
                    { key: 'tagline', label: 'Hero Tagline' },
                    { key: 'email', label: 'Public Email' },
                    { key: 'phone', label: 'Phone Number' },
                    { key: 'address', label: 'Street Address' },
                    { key: 'city', label: 'Studios / Cities' },
                    { key: 'foundedYear', label: 'Founded Year' },
                    { key: 'completedProjects', label: 'Completed Commissions' },
                    { key: 'awardsWon', label: 'Awards Won' },
                    { key: 'countriesServed', label: 'Countries Served' },
                    { key: 'instagramUrl', label: 'Instagram URL' },
                    { key: 'linkedinUrl', label: 'LinkedIn URL' },
                  ].map((field) => (
                    <label key={field.key} className="block space-y-1.5">
                      <span className="text-xs text-[#171717]/70">{field.label}</span>
                      <input
                        type="text"
                        value={String(settings[field.key as keyof StudioSettings] ?? '')}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            [field.key]: e.target.value,
                          })
                        }
                        className="w-full border-b border-[#A6A49E] py-2 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
                      />
                    </label>
                  ))}
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex items-center gap-2 bg-[#171717] text-[#F4F1EA] px-7 py-3 text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] transition-colors cursor-pointer"
                  >
                    {savingSettings && <Loader2 className="w-4 h-4 animate-spin" />}
                    {savingSettings ? 'Saving...' : 'Save Studio Information'}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </main>

      {/* Add / Edit Project Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171717]/70 flex items-center justify-center p-4"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="bg-[#F4F1EA] w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 md:p-10 space-y-6 border border-[#A6A49E]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#A6A49E]/40 pb-4">
              <h2 className="font-editorial text-3xl text-[#171717]">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setEditorOpen(false)}
                className="p-2 hover:bg-[#171717]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs text-[#171717]/75">Project Title *</span>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, title: e.target.value })
                    }
                    className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#171717]/75">Category *</span>
                  <select
                    value={projectForm.categoryName}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, categoryName: e.target.value })
                    }
                    className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                  >
                    {(categories.length > 0
                      ? categories.map((c) => c.name)
                      : ['Residential Architecture', 'Interior Design', 'Hospitality']
                    ).map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#171717]/75">Location *</span>
                  <input
                    type="text"
                    required
                    value={projectForm.location}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, location: e.target.value })
                    }
                    className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#171717]/75">Year *</span>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={projectForm.year}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, year: e.target.value })
                      }
                      className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm font-tabular focus:outline-none focus:border-[#171717]"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#171717]/75">Area</span>
                    <input
                      type="text"
                      value={projectForm.areaSqm}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, areaSqm: e.target.value })
                      }
                      placeholder="480 m²"
                      className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm font-tabular focus:outline-none focus:border-[#171717]"
                    />
                  </label>
                </div>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Short Description *</span>
                <textarea
                  rows={2}
                  required
                  value={projectForm.shortDescription}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, shortDescription: e.target.value })
                  }
                  className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Architectural Concept *</span>
                <textarea
                  rows={3}
                  required
                  value={projectForm.concept}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, concept: e.target.value })
                  }
                  className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#171717]/75">Materials &amp; Finishes *</span>
                <input
                  type="text"
                  required
                  value={projectForm.materials}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, materials: e.target.value })
                  }
                  placeholder="Travertine, board-formed concrete, smoked oak"
                  className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#171717]"
                />
              </label>

              {/* Cover Photograph Picker & File Upload */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[#171717]/75">Cover Photograph</span>
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#777C68] underline underline-offset-4 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload photo
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {CURATED_MEDIA.map((img) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() =>
                        setProjectForm((prev) => ({
                          ...prev,
                          coverImage: img,
                          galleryImages: prev.galleryImages.includes(img)
                            ? prev.galleryImages
                            : [img, ...prev.galleryImages],
                        }))
                      }
                      className={`aspect-[4/3] overflow-hidden border-2 cursor-pointer ${
                        projectForm.coverImage === img
                          ? 'border-[#171717]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <SafeImage src={img} alt="Studio media option" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={projectForm.coverImage}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, coverImage: e.target.value })
                  }
                  placeholder="Or paste HTTPS image URL"
                  className="w-full bg-white border border-[#A6A49E]/55 px-3.5 py-2 text-xs focus:outline-none focus:border-[#171717]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#A6A49E]/35">
                <div className="flex items-center gap-6 text-xs">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={projectForm.featured}
                      onChange={(e) =>
                        setProjectForm({ ...projectForm, featured: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#171717]"
                    />
                    Featured on homepage
                  </label>
                  <select
                    value={projectForm.status}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        status: e.target.value as 'published' | 'draft',
                      })
                    }
                    className="border border-[#A6A49E]/55 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="px-5 py-2.5 text-xs border border-[#A6A49E] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingProject}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#171717] text-[#F4F1EA] text-xs font-medium tracking-[0.05em] hover:bg-[#777C68] cursor-pointer"
                  >
                    {savingProject && <Loader2 className="w-4 h-4 animate-spin" />}
                    {editingId ? 'Save Changes' : 'Create Project'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
