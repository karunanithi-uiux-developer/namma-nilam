import React, { useState, useRef } from 'react';
import { Property, PropertyType, ListingType, ApprovalType, PropertyImage } from '../../types';
import {
  PlusCircle,
  Upload,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Star,
  Camera,
  AlertCircle,
  Link as LinkIcon,
  LogOut,
  Loader2,
} from 'lucide-react';
import { MADURAI_AREAS } from '../../data/mockProperties';
import confetti from 'canvas-confetti';
import { formatPriceINR } from '../../utils/formatters';
import { uploadAdminPropertyImage } from '../../utils/api';

interface PostPropertyViewProps {
  onAddProperty: (newProp: Partial<Property>) => Promise<void> | void;
  onBackToDashboard: () => void;
  onViewPublicSite: () => void;
  ownerEmail: string;
  onOwnerLogout?: () => void;
}

interface ImageSlot {
  id: string;
  slotNumber: number;
  slotTitle: string;
  slotHint: string;
  url: string;
  caption: string;
  isCover: boolean;
  fileName?: string;
  uploading?: boolean;
}

const createInitialSlots = (): ImageSlot[] => [
  {
    id: 'slot-1',
    slotNumber: 1,
    slotTitle: 'Main Front View (Cover Photo)',
    slotHint: 'Front elevation, main gate, or overall plot perspective',
    url: '',
    caption: 'Main Front View & Elevation',
    isCover: true,
  },
  {
    id: 'slot-2',
    slotNumber: 2,
    slotTitle: 'Approach Road & Access',
    slotHint: '30ft / 40ft Tar road or street access view',
    url: '',
    caption: 'Tar Road Access & Street View',
    isCover: false,
  },
  {
    id: 'slot-3',
    slotNumber: 3,
    slotTitle: 'Site Layout & Boundary',
    slotHint: 'Plot stone boundaries, survey corners, or layout sketch',
    url: '',
    caption: 'Plot Boundary & Site Layout',
    isCover: false,
  },
  {
    id: 'slot-4',
    slotNumber: 4,
    slotTitle: 'Surrounding Neighborhood',
    slotHint: 'Surrounding houses, greenery, or panoramic view',
    url: '',
    caption: 'Surrounding Houses & Atmosphere',
    isCover: false,
  },
  {
    id: 'slot-5',
    slotNumber: 5,
    slotTitle: 'DTCP Layout / Approval Copy',
    slotHint: 'Approved plan drawing, Patta sketch, or legal sheet',
    url: '',
    caption: 'DTCP Approval & Survey Sketch',
    isCover: false,
  },
  {
    id: 'slot-6',
    slotNumber: 6,
    slotTitle: 'Water Source / Extra Feature',
    slotHint: 'Borewell point, sweet water well, compound wall, or interior',
    url: '',
    caption: 'Sweet Water & Site Features',
    isCover: false,
  },
];

export const PostPropertyView: React.FC<PostPropertyViewProps> = ({
  onAddProperty,
  onBackToDashboard,
  onViewPublicSite,
  ownerEmail,
  onOwnerLogout,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [listingType, setListingType] = useState<ListingType>('sale');
  const [propertyType, setPropertyType] = useState<PropertyType>('plot');
  const [status, setStatus] = useState<Property['status']>('available');
  const [featured, setFeatured] = useState<boolean>(false);
  const [price, setPrice] = useState<number>(2500000);
  const [sqFt, setSqFt] = useState<number>(1200);
  const [cents, setCents] = useState<number>(2.75);
  const [area, setArea] = useState<string>('Othakadai');
  const [landmark, setLandmark] = useState<string>('');
  const [pincode, setPincode] = useState<string>('625001');
  const [facing, setFacing] = useState<Property['facing']>('North');
  const [roadWidthFt, setRoadWidthFt] = useState<number>(30);
  const [approvals, setApprovals] = useState<ApprovalType[]>(['DTCP', 'Patta Clear']);
  const [dtcpNumber, setDtcpNumber] = useState('');
  const [reraNumber, setReraNumber] = useState('');
  const [pattaStatus, setPattaStatus] = useState<Property['pattaStatus']>('Patta Ready');
  const [description, setDescription] = useState('');
  const [contactName, setContactName] = useState('Namma Nilam Properties');
  const [contactPhone, setContactPhone] = useState('+91 7200129696');

  // 6 Image Slots State
  const [imageSlots, setImageSlots] = useState<ImageSlot[]>(createInitialSlots);
  const [isDraggingBulk, setIsDraggingBulk] = useState(false);
  const [activeSlotForUrl, setActiveSlotForUrl] = useState<number | null>(null);
  const [customUrlInput, setCustomUrlInput] = useState('');

  const bulkFileInputRef = useRef<HTMLInputElement>(null);
  const slotFileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleToggleApproval = (app: ApprovalType) => {
    if (approvals.includes(app)) {
      setApprovals(approvals.filter((a) => a !== app));
    } else {
      setApprovals([...approvals, app]);
    }
  };

  const uploadSingleFileToSlot = async (slotIdx: number, file: File) => {
    setErrorMsg(null);
    setImageSlots((prev) =>
      prev.map((s, idx) => (idx === slotIdx ? { ...s, uploading: true, fileName: file.name } : s))
    );

    try {
      const uploaded = await uploadAdminPropertyImage(file);
      setImageSlots((prev) => {
        const next = prev.map((s, idx) =>
          idx === slotIdx ? { ...s, url: uploaded.url, uploading: false, fileName: file.name } : s
        );
        if (!next.some((s) => s.isCover && s.url)) {
          next[slotIdx].isCover = true;
        }
        return next;
      });
    } catch (err) {
      setImageSlots((prev) => prev.map((s, idx) => (idx === slotIdx ? { ...s, uploading: false } : s)));
      setErrorMsg(err instanceof Error ? err.message : 'Failed to upload image.');
    }
  };

  const processFilesIntoSlots = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).slice(0, 6);
    if (fileArray.length === 0) return;

    const currentSlots = [...imageSlots];
    let searchCursor = 0;

    for (const file of fileArray) {
      let targetIdx = currentSlots.findIndex((s, idx) => idx >= searchCursor && !s.url);
      if (targetIdx === -1) {
        targetIdx = Math.min(searchCursor, 5);
      }
      searchCursor = targetIdx + 1;
      await uploadSingleFileToSlot(targetIdx, file);
    }
  };

  const handleSlotFileChange = (slotIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void uploadSingleFileToSlot(slotIdx, file);
  };

  const handleSlotDrop = (slotIdx: number, e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    void uploadSingleFileToSlot(slotIdx, file);
  };

  const handleBulkDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingBulk(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void processFilesIntoSlots(e.dataTransfer.files);
    }
  };

  const handleSetCover = (slotIdx: number) => {
    setImageSlots((prev) =>
      prev.map((s, idx) => ({
        ...s,
        isCover: idx === slotIdx,
      }))
    );
  };

  const handleClearSlot = (slotIdx: number) => {
    setImageSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = {
        ...next[slotIdx],
        url: '',
        fileName: undefined,
        uploading: false,
      };
      if (next[slotIdx].isCover) {
        next[slotIdx].isCover = false;
        const firstValid = next.find((s) => s.url.trim() !== '');
        if (firstValid) firstValid.isCover = true;
        else next[0].isCover = true;
      }
      return next;
    });
  };

  const handleUpdateCaption = (slotIdx: number, caption: string) => {
    setImageSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = { ...next[slotIdx], caption };
      return next;
    });
  };

  const handleSaveCustomUrl = () => {
    if (activeSlotForUrl === null || !customUrlInput.trim()) return;
    setImageSlots((prev) => {
      const next = [...prev];
      next[activeSlotForUrl] = {
        ...next[activeSlotForUrl],
        url: customUrlInput.trim(),
        fileName: 'Image URL',
      };
      if (!next.some((s) => s.isCover && s.url)) {
        next[activeSlotForUrl].isCover = true;
      }
      return next;
    });
    setCustomUrlInput('');
    setActiveSlotForUrl(null);
  };

  const uploadedCount = imageSlots.filter((s) => s.url.trim() !== '').length;
  const anyUploading = imageSlots.some((s) => s.uploading);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (anyUploading) {
      setErrorMsg('Please wait for all image uploads to finish before publishing.');
      return;
    }

    setErrorMsg(null);
    setIsPublishing(true);

    const validImages = imageSlots.filter((s) => s.url.trim() !== '');
    const propertyImages: PropertyImage[] =
      validImages.length > 0
        ? validImages.map((s, idx) => ({
            id: `img-${Date.now()}-${idx + 1}`,
            url: s.url,
            caption: s.caption || s.slotTitle,
            isCover: s.isCover || (idx === 0 && !validImages.some((img) => img.isCover)),
          }))
        : [
            {
              id: `img-${Date.now()}-1`,
              url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
              caption: 'Main Elevation View',
              isCover: true,
            },
          ];

    const newProperty: Partial<Property> = {
      title: title.trim() || `${propertyType.toUpperCase()} in ${area}, Madurai`,
      description:
        description.trim() ||
        `Verified ${propertyType} listing in ${area}, Madurai with 100% clear legal title and direct owner pricing.`,
      price: Number(price),
      pricePerSqFt: Math.round(Number(price) / Math.max(Number(sqFt), 1)),
      listingType,
      propertyType,
      location: {
        area,
        city: 'Madurai',
        district: 'Madurai',
        pincode: pincode.trim() || '625001',
        landmark: landmark.trim() || `Near ${area}`,
        coordinates: { lat: 9.9252, lng: 78.1198 },
      },
      dimensions: {
        sqFt: Number(sqFt),
        cents: Number(cents),
      },
      facing,
      roadWidthFt: Number(roadWidthFt),
      approvals,
      dtcpNumber: dtcpNumber.trim() || undefined,
      reraNumber: reraNumber.trim() || undefined,
      pattaStatus,
      images: propertyImages,
      featured,
      verified: true,
      status,
      amenities: ['Tar Road Access', 'Electricity Line', 'Drinking Water', 'Clear Title Deed', 'Survey Marked Stones'],
      nearbyLandmarks: [
        { name: `${area} Junction`, distance: '0.8 km', type: 'highway' },
        { name: 'Mattuthavani Bus Stand', distance: '4.5 km', type: 'transport' },
      ],
      agent: {
        name: contactName.trim() || 'Namma Nilam Properties',
        phone: contactPhone.trim() || '+91 7200129696',
        whatsapp: (contactPhone || '917200129696').replace(/[^0-9]/g, ''),
        email: 'contact@nammanilam.com',
        badge: 'Verified Owner Listing',
        avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop',
      },
      postedBy: 'admin',
    };

    try {
      await onAddProperty(newProperty);
      setIsSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to publish property.');
    } finally {
      setIsPublishing(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-slate-50 min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-emerald-200 shadow-xl space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Property Published
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Property Listing Published Successfully!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                The listing is now saved to the database and live on the Namma Nilam Properties public website.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Title:</span>
                <strong className="text-slate-900">{title}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <strong className="text-slate-900">{area}, Madurai</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Price:</span>
                <strong className="text-emerald-800">{formatPriceINR(price)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status:</span>
                <strong className="text-emerald-800 capitalize">{status.replace('_', ' ')}</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={onBackToDashboard}
                className="flex-1 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                Back to Listings Manager
              </button>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setStep(1);
                  setTitle('');
                  setDescription('');
                  setDtcpNumber('');
                  setReraNumber('');
                  setImageSlots(createInitialSlots());
                }}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl cursor-pointer"
              >
                Add Another Property
              </button>

              <button
                onClick={onViewPublicSite}
                className="flex-1 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs rounded-xl cursor-pointer"
              >
                View Public Website
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Owner Status Banner */}
        <div className="mb-6 bg-emerald-950 text-white rounded-2xl p-4 border border-amber-400/30 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                Owner Publishing Console
              </span>
              <p className="text-xs text-emerald-100 mt-1">
                Authorized Owner: <span className="font-mono text-white font-bold">{ownerEmail}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
            >
              Back to Manager
            </button>
            {onOwnerLogout && (
              <button
                type="button"
                onClick={onOwnerLogout}
                className="px-3 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
            Publish New Madurai Property
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Add verified property details, pricing, DTCP/RERA approvals, availability status, and up to 6 photos.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Multi-Step Wizard Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="bg-slate-100/80 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-4">
              <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px]">1</span>
                <span>Basic Details</span>
              </span>
              <span className="text-slate-300">➔</span>
              <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'}`}>2</span>
                <span>Pricing &amp; DTCP/RERA</span>
              </span>
              <span className="text-slate-300">➔</span>
              <span className={`flex items-center gap-1.5 ${step >= 3 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'}`}>3</span>
                <span>Photos &amp; Publish</span>
              </span>
            </div>
            <span className="text-slate-400">Step {step} of 3</span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Property Category *</label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="plot">DTCP / Residential Plot</option>
                      <option value="villa">Individual Duplex Villa</option>
                      <option value="house">Independent House</option>
                      <option value="farmland">Farm Land &amp; Coconut Grove</option>
                      <option value="commercial">Commercial Site</option>
                      <option value="apartment">Apartment / Flat</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Listing Purpose *</label>
                    <select
                      value={listingType}
                      onChange={(e) => setListingType(e.target.value as ListingType)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="sale">For Sale</option>
                      <option value="rent">For Rent</option>
                      <option value="lease">For Lease</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Availability Status *</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as Property['status'])}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="available">Available</option>
                      <option value="under_deal">Under Deal</option>
                      <option value="under-offer">Under Offer</option>
                      <option value="sold">Sold Out</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Property Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. DTCP Approved Corner Plot near Othakadai High Court"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Madurai Area *</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      {MADURAI_AREAS.filter((a) => a !== 'All Locations').map((ar, idx) => (
                        <option key={idx} value={ar}>
                          {ar}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Landmark / Street Address</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near High Court Bench, 2nd Cross Street"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="625001"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="rounded accent-emerald-700"
                    />
                    <span>Feature on Home Page</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next: Pricing &amp; DTCP/RERA</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Total Price (₹ INR) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-emerald-800 focus:outline-emerald-600"
                    />
                    <span className="text-[11px] text-slate-400">{formatPriceINR(price)}</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Total Area (Sq.Ft) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={sqFt}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setSqFt(val);
                        setCents(Number((val / 435.6).toFixed(2)));
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Area in Cents</label>
                    <input
                      type="number"
                      step="0.01"
                      value={cents}
                      onChange={(e) => setCents(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Facing Direction</label>
                    <select
                      value={facing}
                      onChange={(e) => setFacing(e.target.value as Property['facing'])}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="North">North Facing</option>
                      <option value="East">East Facing</option>
                      <option value="South">South Facing</option>
                      <option value="West">West Facing</option>
                      <option value="North-East">North-East Facing</option>
                      <option value="North-West">North-West Facing</option>
                      <option value="South-East">South-East Facing</option>
                      <option value="South-West">South-West Facing</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Road Width (Feet)</label>
                    <input
                      type="number"
                      value={roadWidthFt}
                      onChange={(e) => setRoadWidthFt(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Patta Status</label>
                    <select
                      value={pattaStatus}
                      onChange={(e) => setPattaStatus(e.target.value as Property['pattaStatus'])}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="Patta Ready">Patta Ready</option>
                      <option value="Applied">Applied</option>
                      <option value="In Process">In Process</option>
                    </select>
                  </div>
                </div>

                {/* DTCP / RERA Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">DTCP Approval No.</label>
                    <input
                      type="text"
                      value={dtcpNumber}
                      onChange={(e) => setDtcpNumber(e.target.value)}
                      placeholder="e.g. DTCP No: 142/2025 (MDU)"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">RERA Registration No.</label>
                    <input
                      type="text"
                      value={reraNumber}
                      onChange={(e) => setReraNumber(e.target.value)}
                      placeholder="e.g. TN/19/Layout/0892/2025"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">Government Clearances &amp; Approvals</label>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {(['DTCP', 'RERA', 'CMDA', 'Panchayath', 'Patta Clear'] as ApprovalType[]).map((app) => (
                      <label
                        key={app}
                        className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={approvals.includes(app)}
                          onChange={() => handleToggleApproval(app)}
                          className="accent-emerald-700"
                        />
                        <span className="font-semibold text-slate-800">{app}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next: Upload Photos</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-['Outfit',sans-serif] flex items-center gap-2">
                      <Camera className="w-5 h-5 text-emerald-700" />
                      <span>Upload Property Images (Up to 6)</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Images are uploaded securely to property storage or attached via verified image URLs.
                    </p>
                  </div>

                  <span className="px-3 py-1 bg-emerald-50 text-emerald-800 font-extrabold text-xs rounded-full border border-emerald-200 self-start sm:self-auto">
                    {uploadedCount} of 6 Photos Ready
                  </span>
                </div>

                {/* Bulk Upload */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingBulk(true);
                  }}
                  onDragLeave={() => setIsDraggingBulk(false)}
                  onDrop={handleBulkDrop}
                  onClick={() => bulkFileInputRef.current?.click()}
                  className={`p-6 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
                    isDraggingBulk
                      ? 'border-emerald-600 bg-emerald-50/70'
                      : 'border-slate-300 hover:border-emerald-500 bg-slate-50'
                  }`}
                >
                  <input
                    ref={bulkFileInputRef}
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => e.target.files && void processFilesIntoSlots(e.target.files)}
                  />
                  <div className="w-12 h-12 mx-auto bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                    Click to Select or Drag &amp; Drop Up to 6 Photos
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1">Supports JPG, PNG, WEBP up to 5MB each.</p>
                </div>

                {/* 6 Photo Slots */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {imageSlots.map((slot, idx) => {
                    const hasImage = slot.url.trim() !== '';

                    return (
                      <div
                        key={slot.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => handleSlotDrop(idx, e)}
                        className={`rounded-2xl border transition-all p-3 flex flex-col justify-between ${
                          hasImage
                            ? slot.isCover
                              ? 'border-emerald-500 bg-emerald-50/30 shadow-xs'
                              : 'border-slate-200 bg-white shadow-2xs'
                            : 'border-dashed border-slate-300 bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                hasImage ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'
                              }`}
                            >
                              {slot.slotNumber}
                            </span>
                            <span className="truncate">{slot.slotTitle}</span>
                          </span>

                          {hasImage && slot.isCover && (
                            <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Star className="w-3 h-3 fill-slate-950" />
                              <span>Cover</span>
                            </span>
                          )}
                        </div>

                        <div className="relative h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 mb-2.5 group">
                          {slot.uploading ? (
                            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-emerald-700">
                              <Loader2 className="w-6 h-6 animate-spin" />
                              <span className="text-[11px] font-bold">Uploading...</span>
                            </div>
                          ) : hasImage ? (
                            <>
                              <img src={slot.url} alt={slot.slotTitle} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => handleClearSlot(idx)}
                                    className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg cursor-pointer"
                                    title="Delete Photo"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className="flex gap-1.5">
                                  {!slot.isCover && (
                                    <button
                                      type="button"
                                      onClick={() => handleSetCover(idx)}
                                      className="flex-1 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-[11px] font-bold rounded-lg cursor-pointer"
                                    >
                                      Set Cover
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => slotFileInputRefs.current[idx]?.click()}
                                    className="flex-1 py-1.5 bg-white/90 hover:bg-white text-slate-900 text-[11px] font-bold rounded-lg cursor-pointer"
                                  >
                                    Replace
                                  </button>
                                </div>
                              </div>
                            </>
                          ) : (
                            <div
                              onClick={() => slotFileInputRefs.current[idx]?.click()}
                              className="w-full h-full flex flex-col items-center justify-center p-3 text-center cursor-pointer hover:bg-slate-200/50 transition-colors"
                            >
                              <Camera className="w-6 h-6 text-slate-400 mb-1" />
                              <span className="text-xs font-bold text-slate-700">Upload Photo {slot.slotNumber}</span>
                              <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{slot.slotHint}</span>
                            </div>
                          )}

                          <input
                            ref={(el) => {
                              slotFileInputRefs.current[idx] = el;
                            }}
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            className="hidden"
                            onChange={(e) => handleSlotFileChange(idx, e)}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={slot.caption}
                            onChange={(e) => handleUpdateCaption(idx, e.target.value)}
                            placeholder={`Caption (e.g. ${slot.slotTitle})`}
                            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:outline-emerald-600"
                          />
                          <div className="flex items-center justify-between text-[10px] text-slate-400 px-0.5">
                            <span className="truncate max-w-[120px]">{slot.fileName || (hasImage ? 'Ready' : 'Empty')}</span>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveSlotForUrl(idx);
                                setCustomUrlInput(slot.url || '');
                              }}
                              className="text-emerald-700 hover:underline flex items-center gap-0.5 cursor-pointer font-semibold"
                            >
                              <LinkIcon className="w-2.5 h-2.5" />
                              <span>Paste URL</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {activeSlotForUrl !== null && (
                  <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-900">
                        Paste Image URL for Slot {activeSlotForUrl + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveSlotForUrl(null)}
                        className="text-xs text-slate-500 hover:text-slate-800 font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={customUrlInput}
                        onChange={(e) => setCustomUrlInput(e.target.value)}
                        placeholder="https://example.com/property-image.jpg"
                        className="flex-1 p-2 bg-white border border-emerald-300 rounded-xl text-xs focus:outline-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={handleSaveCustomUrl}
                        className="px-4 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 cursor-pointer"
                      >
                        Set Image
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Detailed Description &amp; Key Highlights *</label>
                  <textarea
                    rows={3}
                    required
                    minLength={10}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mention sweet water depth, proximity to bus stand, compound wall, layout approval numbers, etc."
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Advisor / Contact Name *</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Contact Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isPublishing || anyUploading}
                    className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-all cursor-pointer flex items-center gap-2 disabled:opacity-60"
                  >
                    {isPublishing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Publishing...</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle className="w-4 h-4" />
                        <span>Publish Property Listing</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
