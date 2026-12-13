import React, { useState, useEffect, useRef } from 'react';
import { Property, PropertyType, ApprovalType, PropertyImage } from '../../types';
import { 
  X, 
  Upload, 
  Trash2, 
  Image as ImageIcon, 
  Check, 
  Plus, 
  Star, 
  AlertCircle, 
  ShieldCheck, 
  RefreshCw, 
  Link as LinkIcon,
  CheckCircle2,
  Sparkles,
  Camera,
  Loader2
} from 'lucide-react';
import { formatPriceINR } from '../../utils/formatters';
import { uploadAdminPropertyImage } from '../../utils/api';

interface PropertyEditModalProps {
  isOpen: boolean;
  property: Property | null;
  onClose: () => void;
  onSave: (updatedProperty: Property) => Promise<void> | void;
}

interface ImageSlotState {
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

const DEFAULT_SLOT_CONFIGS = [
  { slotNumber: 1, slotTitle: 'Front Elevation / Plot Frontage', slotHint: 'Primary entrance, front view or 40ft road elevation', defaultCaption: 'Main Frontage Elevation' },
  { slotNumber: 2, slotTitle: 'Approach Road / Street View', slotHint: '30ft or 40ft broad tar road access with streetlight', defaultCaption: '30ft Broad Tar Road Access' },
  { slotNumber: 3, slotTitle: 'Boundary Fencing & Corner Pegs', slotHint: 'Stone boundary markers, fencing, or clear plot demarcation', defaultCaption: 'Boundary Marked Fencing' },
  { slotNumber: 4, slotTitle: 'Surrounding Neighborhood', slotHint: 'Houses nearby, gated arch, or developed township layout', defaultCaption: 'Surrounding Residential Community' },
  { slotNumber: 5, slotTitle: 'DTCP Approved Layout Blueprint', slotHint: 'Approved site plan, plot division diagram, or layout map', defaultCaption: 'DTCP Approved Layout Plan' },
  { slotNumber: 6, slotTitle: 'Water Source / Extra Feature', slotHint: 'Sweet water borewell, EB transformer, or park view', defaultCaption: 'Sweet Ground Water Source' },
];

const PRESET_PLOT_PACK = [
  { url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Front Plot Elevation & Road Access' },
  { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop', caption: '30ft Broad Tar Road Corridor' },
  { url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1200&auto=format&fit=crop', caption: 'Boundary Marked Fencing with Corner Stones' },
  { url: 'https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1200&auto=format&fit=crop', caption: 'Surrounding Madurai Gated Township' },
  { url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1200&auto=format&fit=crop', caption: 'DTCP Approved Layout Map' },
  { url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop', caption: 'Sweet Ground Water Borewell Point' },
];

const PRESET_VILLA_PACK = [
  { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop', caption: 'Modern Duplex Villa Front Elevation' },
  { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', caption: 'Spacious Hall & Living Area' },
  { url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop', caption: 'Modern Modular Kitchen' },
  { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop', caption: 'Master Bedroom with Balcony' },
  { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', caption: 'Covered Car Parking Portico' },
  { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop', caption: 'Street View & Security Gate' },
];

const POPULAR_MADURAI_AREAS = [
  'Othakadai',
  'Kappalur (near AIIMS)',
  'Thirunagar',
  'Melur',
  'Mattuthavani',
  'Koodal Nagar',
  'Alagar Kovil Road',
  'Sellur',
  'Umachikulam',
  'Samayanallur',
  'Avaniyapuram',
  'Vilangudi',
  'Iyer Bungalow',
  'Ring Road'
];

export const PropertyEditModal: React.FC<PropertyEditModalProps> = ({
  isOpen,
  property,
  onClose,
  onSave
}) => {
  const [activeTab, setActiveTab] = useState<'details' | 'images'>('details');

  // Basic Form State
  const [title, setTitle] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType>('plot');
  const [status, setStatus] = useState<Property['status']>('available');
  const [price, setPrice] = useState<number>(0);
  const [sqFt, setSqFt] = useState<number>(1200);
  const [cents, setCents] = useState<number>(2.75);
  const [area, setArea] = useState<string>('Othakadai');
  const [landmark, setLandmark] = useState<string>('');
  const [pincode, setPincode] = useState<string>('625001');
  const [facing, setFacing] = useState<Property['facing']>('North');
  const [roadWidthFt, setRoadWidthFt] = useState<number>(30);
  const [dtcpNumber, setDtcpNumber] = useState<string>('');
  const [reraNumber, setReraNumber] = useState<string>('');
  const [pattaStatus, setPattaStatus] = useState<Property['pattaStatus']>('Patta Ready');
  const [approvals, setApprovals] = useState<ApprovalType[]>(['DTCP', 'Patta Clear']);
  const [description, setDescription] = useState<string>('');
  const [agentName, setAgentName] = useState<string>('');
  const [agentPhone, setAgentPhone] = useState<string>('');

  // 6 Image Slots State
  const [imageSlots, setImageSlots] = useState<ImageSlotState[]>([]);
  const [activeUrlSlot, setActiveUrlSlot] = useState<number | null>(null);
  const [urlInputValue, setUrlInputValue] = useState('');
  const [isBulkDragging, setIsBulkDragging] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const [saveErrorMsg, setSaveErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [featured, setFeatured] = useState(false);

  const bulkFileInputRef = useRef<HTMLInputElement>(null);
  const slotFileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Initialize form whenever property changes or modal opens
  useEffect(() => {
    if (!property) return;

    setTitle(property.title || '');
    setPropertyType(property.propertyType || 'plot');
    setStatus(property.status || 'available');
    setPrice(property.price || 0);
    setSqFt(property.dimensions?.sqFt || 1200);
    setCents(property.dimensions?.cents || Number(((property.dimensions?.sqFt || 1200) / 435.6).toFixed(2)));
    setArea(property.location?.area || 'Othakadai');
    setLandmark(property.location?.landmark || '');
    setPincode(property.location?.pincode || '625001');
    setFacing(property.facing || 'North');
    setRoadWidthFt(property.roadWidthFt || 30);
    setDtcpNumber(property.dtcpNumber || '');
    setReraNumber(property.reraNumber || '');
    setPattaStatus(property.pattaStatus || 'Patta Ready');
    setApprovals(property.approvals || ['DTCP', 'Patta Clear']);
    setDescription(property.description || '');
    setAgentName(property.agent?.name || 'Namma Nilam Properties');
    setAgentPhone(property.agent?.phone || '+91 72001 29696');
    setFeatured(Boolean(property.featured));

    // Populate 6 image slots from existing property.images
    const existingImages = property.images || [];
    const initialSlots: ImageSlotState[] = DEFAULT_SLOT_CONFIGS.map((cfg, idx) => {
      const existing = existingImages[idx];
      return {
        id: `slot-${idx + 1}`,
        slotNumber: cfg.slotNumber,
        slotTitle: cfg.slotTitle,
        slotHint: cfg.slotHint,
        url: existing ? existing.url : '',
        caption: existing?.caption || cfg.defaultCaption,
        isCover: existing?.isCover || idx === 0
      };
    });

    // If more existing images than 6, append or ensure at least one cover
    const hasCover = initialSlots.some(s => s.url && s.isCover);
    if (!hasCover && initialSlots[0].url) {
      initialSlots[0].isCover = true;
    }

    setImageSlots(initialSlots);
    setSaveSuccessMsg('');
    setSaveErrorMsg('');
    setIsSaving(false);
  }, [property, isOpen]);

  if (!isOpen || !property) return null;

  // Toggle approval checkbox
  const handleToggleApproval = (app: ApprovalType) => {
    setApprovals(prev => 
      prev.includes(app) ? prev.filter(a => a !== app) : [...prev, app]
    );
  };

  // Set Cover Photo slot
  const handleSetCover = (slotIdx: number) => {
    setImageSlots(prev => prev.map((slot, idx) => ({
      ...slot,
      isCover: idx === slotIdx
    })));
  };

  // Clear a single slot
  const handleClearSlot = (slotIdx: number) => {
    setImageSlots(prev => {
      const next = [...prev];
      const wasCover = next[slotIdx].isCover;
      next[slotIdx] = {
        ...next[slotIdx],
        url: '',
        isCover: false,
        fileName: undefined
      };
      // If cleared image was cover, reassign cover to first non-empty slot
      if (wasCover) {
        const firstNonEmpty = next.find(s => s.url);
        if (firstNonEmpty) firstNonEmpty.isCover = true;
      }
      return next;
    });
  };

  // Clear all old images to start completely fresh
  const handleClearAllImages = () => {
    setImageSlots(prev => prev.map((slot, idx) => ({
      ...slot,
      url: '',
      isCover: idx === 0,
      fileName: undefined
    })));
  };

  // Load Preset Images (Madurai Plot / Villa)
  const handleLoadPreset = (pack: typeof PRESET_PLOT_PACK) => {
    setImageSlots(prev => prev.map((slot, idx) => ({
      ...slot,
      url: pack[idx]?.url || '',
      caption: pack[idx]?.caption || slot.caption,
      isCover: idx === 0
    })));
  };

  const uploadFileToSlot = async (slotIdx: number, file: File) => {
    setSaveErrorMsg('');
    setImageSlots(prev => prev.map((s, idx) => idx === slotIdx ? { ...s, uploading: true, fileName: file.name } : s));

    try {
      const uploaded = await uploadAdminPropertyImage(file);
      setImageSlots(prev => {
        const next = prev.map((s, idx) => idx === slotIdx ? { ...s, url: uploaded.url, fileName: file.name, uploading: false } : s);
        if (!next.some(s => s.isCover && s.url)) {
          next[slotIdx].isCover = true;
        }
        return next;
      });
    } catch (err) {
      setImageSlots(prev => prev.map((s, idx) => idx === slotIdx ? { ...s, uploading: false } : s));
      setSaveErrorMsg(err instanceof Error ? err.message : 'Failed to upload image.');
    }
  };

  // Handle single slot file selection
  const handleSlotFileChange = (slotIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void uploadFileToSlot(slotIdx, file);
  };

  // Process multiple files into slots
  const processBulkFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files).slice(0, 6);
    if (fileArray.length === 0) return;

    const currentSlots = [...imageSlots];
    let cursor = 0;

    for (const file of fileArray) {
      let targetIndex = currentSlots.findIndex((s, idx) => idx >= cursor && !s.url);
      if (targetIndex === -1) {
        targetIndex = cursor % 6;
      }
      cursor = targetIndex + 1;
      await uploadFileToSlot(targetIndex, file);
    }
  };

  // Bulk dropzone handler
  const handleBulkDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBulkDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processBulkFiles(e.dataTransfer.files);
    }
  };

  // Apply custom URL to a slot
  const handleApplyUrl = (slotIdx: number) => {
    if (!urlInputValue.trim()) return;
    setImageSlots(prev => {
      const next = [...prev];
      next[slotIdx] = {
        ...next[slotIdx],
        url: urlInputValue.trim()
      };
      if (!next.some(s => s.isCover && s.url)) {
        next[slotIdx].isCover = true;
      }
      return next;
    });
    setUrlInputValue('');
    setActiveUrlSlot(null);
  };

  // Count active images
  const activeImagesCount = imageSlots.filter(s => s.url).length;

  // Handle Save
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (imageSlots.some(s => s.uploading)) {
      setSaveErrorMsg('Please wait for image uploads to complete.');
      return;
    }

    setSaveErrorMsg('');
    setIsSaving(true);

    // Prepare images array
    const validImages: PropertyImage[] = imageSlots
      .filter(s => s.url && s.url.trim() !== '')
      .map((s, idx) => ({
        id: `img-${property.id}-${idx + 1}`,
        url: s.url,
        caption: s.caption || `Property Photo ${idx + 1}`,
        isCover: s.isCover
      }));

    // Ensure at least 1 image
    if (validImages.length === 0) {
      validImages.push({
        id: `img-${property.id}-1`,
        url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
        caption: 'Main Plot Frontage',
        isCover: true
      });
    }

    // Ensure exactly 1 cover image
    const hasCover = validImages.some(img => img.isCover);
    if (!hasCover && validImages.length > 0) {
      validImages[0].isCover = true;
    }

    const calculatedPricePerSqFt = sqFt > 0 ? Math.round(price / sqFt) : property.pricePerSqFt;

    const updatedProperty: Property = {
      ...property,
      title: title.trim(),
      propertyType,
      status,
      price: Number(price),
      pricePerSqFt: calculatedPricePerSqFt,
      location: {
        ...property.location,
        area: area.trim(),
        landmark: landmark.trim(),
        pincode: pincode.trim(),
        city: 'Madurai'
      },
      dimensions: {
        ...property.dimensions,
        sqFt: Number(sqFt),
        cents: Number(cents)
      },
      facing,
      roadWidthFt: Number(roadWidthFt),
      approvals,
      dtcpNumber: dtcpNumber.trim() || undefined,
      reraNumber: reraNumber.trim() || undefined,
      pattaStatus,
      description: description.trim(),
      featured,
      images: validImages,
      agent: {
        ...property.agent,
        name: agentName.trim(),
        phone: agentPhone.trim()
      }
    };

    try {
      await onSave(updatedProperty);
      setSaveSuccessMsg('Property details and images saved successfully!');
      setTimeout(() => {
        onClose();
      }, 400);
    } catch (err) {
      setSaveErrorMsg(err instanceof Error ? err.message : 'Failed to update property.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[94vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/90">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold text-xs">
                Ref ID: {property.id}
              </span>
              <span className="text-xs font-bold text-slate-500">Owner Edit Console</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit',sans-serif]">
              Update Property Details &amp; Images
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-200 bg-white">
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
              activeTab === 'details'
                ? 'border-emerald-600 text-emerald-800 bg-emerald-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span>Listing Data &amp; Specs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('images')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
              activeTab === 'images'
                ? 'border-emerald-600 text-emerald-800 bg-emerald-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-700" />
            <span>Upload &amp; Replace 6 Property Images</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
              activeImagesCount === 6 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
            }`}>
              {activeImagesCount}/6
            </span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: LISTING DATA & SPECS */}
          {activeTab === 'details' && (
            <div className="space-y-6">
              
              {/* Row 1: Title & Status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Property Headline / Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. DTCP Approved 1200 Sq.Ft Residential Plot in Othakadai"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 focus:outline-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Listing Status *
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-emerald-600"
                  >
                    <option value="available">Available for Sale</option>
                    <option value="under_deal">Under Deal / Token Advance</option>
                    <option value="under-offer">Under Offer</option>
                    <option value="sold">Sold Out</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Price, Type, Area */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Total Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    value={price || ''}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    required
                    min={100000}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-black text-emerald-900 focus:outline-emerald-600 font-mono"
                  />
                  <span className="text-[11px] text-slate-500 font-medium">
                    Formatted: {formatPriceINR(price)}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Property Category *
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-emerald-600 capitalize"
                  >
                    <option value="plot">DTCP / Residential Plot</option>
                    <option value="villa">Individual Villa</option>
                    <option value="house">Independent House</option>
                    <option value="commercial">Commercial Site</option>
                    <option value="farmland">Farm Land (Thottam)</option>
                    <option value="apartment">Apartment / Flat</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Madurai Locality / Area *
                  </label>
                  <input
                    type="text"
                    list="madurai-areas"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    required
                    placeholder="e.g. Othakadai, Kappalur"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:outline-emerald-600"
                  />
                  <datalist id="madurai-areas">
                    {POPULAR_MADURAI_AREAS.map(a => <option key={a} value={a} />)}
                  </datalist>
                </div>
              </div>

              {/* Row 3: Dimensions & Facing */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">Total Sq.Ft *</label>
                  <input
                    type="number"
                    value={sqFt || ''}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSqFt(val);
                      setCents(Number((val / 435.6).toFixed(2)));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">Land Cents</label>
                  <input
                    type="number"
                    step="0.01"
                    value={cents || ''}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCents(val);
                      setSqFt(Math.round(val * 435.6));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">Road Width (Ft)</label>
                  <input
                    type="number"
                    value={roadWidthFt || ''}
                    onChange={(e) => setRoadWidthFt(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">Facing Direction</label>
                  <select
                    value={facing}
                    onChange={(e) => setFacing(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-800"
                  >
                    <option value="North">North</option>
                    <option value="East">East</option>
                    <option value="South">South</option>
                    <option value="West">West</option>
                    <option value="North-East">North-East</option>
                    <option value="North-West">North-West</option>
                    <option value="South-East">South-East</option>
                    <option value="South-West">South-West</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Legal & Approvals */}
              <div className="bg-emerald-950/90 text-white p-4 rounded-2xl border border-emerald-800 space-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold">Legal Verification &amp; Clearance Details</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] text-emerald-200">DTCP Layout / Approval No.</label>
                    <input
                      type="text"
                      value={dtcpNumber}
                      onChange={(e) => setDtcpNumber(e.target.value)}
                      placeholder="e.g. DTCP/MD/2024/78"
                      className="w-full px-3 py-1.5 rounded-lg bg-emerald-900/80 border border-emerald-700 text-xs text-white placeholder-emerald-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-emerald-200">RERA Registration No.</label>
                    <input
                      type="text"
                      value={reraNumber}
                      onChange={(e) => setReraNumber(e.target.value)}
                      placeholder="e.g. TN/20/Layout/1420"
                      className="w-full px-3 py-1.5 rounded-lg bg-emerald-900/80 border border-emerald-700 text-xs text-white placeholder-emerald-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] text-emerald-200">Patta Status</label>
                    <select
                      value={pattaStatus}
                      onChange={(e) => setPattaStatus(e.target.value as any)}
                      className="w-full px-3 py-1.5 rounded-lg bg-emerald-900/80 border border-emerald-700 text-xs text-white font-bold"
                    >
                      <option value="Patta Ready">Patta Ready &amp; Transferable</option>
                      <option value="Applied">Patta Applied</option>
                      <option value="In Process">In Sub-Registrar Process</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-emerald-800/80 flex flex-wrap items-center gap-4 text-xs">
                  {(['DTCP', 'RERA', 'CMDA', 'Panchayath', 'Patta Clear'] as ApprovalType[]).map((app) => (
                    <label key={app} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={approvals.includes(app)}
                        onChange={() => handleToggleApproval(app)}
                        className="rounded text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="text-emerald-100">{app}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Row 5: Landmark, Pincode, Agent Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Landmark</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. 500m from Othakadai Bus Stand"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Pincode</label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="625001"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Assigned Agent Phone</label>
                  <input
                    type="text"
                    value={agentPhone}
                    onChange={(e) => setAgentPhone(e.target.value)}
                    placeholder="+91 72001 29696"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800"
                  />
                </div>
              </div>

              {/* Row 6: Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Property Highlights &amp; Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe location advantages, water quality, road width, surrounding schools/hospitals..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-emerald-600"
                />
              </div>

            </div>
          )}

          {/* TAB 2: 6 ORIGINAL PROPERTY IMAGES MANAGEMENT */}
          {activeTab === 'images' && (
            <div className="space-y-6">
              
              {/* Instructions Banner & Quick Action Buttons */}
              <div className="bg-emerald-50/70 border border-emerald-200/80 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                    <h3 className="text-xs font-bold text-emerald-950">
                      Upload &amp; Replace 6 Original Property Photos
                    </h3>
                  </div>
                  <p className="text-[11px] text-emerald-800">
                    Upload real on-site photos (frontage, road, survey stones, layout map, water source). Choose which image is the main Cover photo.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleLoadPreset(PRESET_PLOT_PACK)}
                    className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Preset Plot (6 Photos)
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLoadPreset(PRESET_VILLA_PACK)}
                    className="px-3 py-1.5 bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Preset Villa (6 Photos)
                  </button>

                  <button
                    type="button"
                    onClick={handleClearAllImages}
                    className="px-3 py-1.5 bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All Old</span>
                  </button>
                </div>
              </div>

              {/* Bulk Drag & Drop Uploader */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsBulkDragging(true); }}
                onDragLeave={() => setIsBulkDragging(false)}
                onDrop={handleBulkDrop}
                onClick={() => bulkFileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all cursor-pointer ${
                  isBulkDragging 
                    ? 'border-emerald-600 bg-emerald-50/80 scale-[0.99]' 
                    : 'border-slate-300 bg-slate-50/50 hover:border-emerald-500 hover:bg-slate-50'
                }`}
              >
                <input
                  type="file"
                  ref={bulkFileInputRef}
                  onChange={(e) => {
                    if (e.target.files) processBulkFiles(e.target.files);
                  }}
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  className="hidden"
                />

                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 text-xs block sm:inline">
                      Drag and drop up to 6 property images here, or{' '}
                    </span>
                    <span className="text-emerald-700 font-bold text-xs underline">
                      browse local device files
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Supports JPG, PNG, WEBP up to 5MB each
                  </span>
                </div>
              </div>

              {/* 6 Grid Slots */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {imageSlots.map((slot, idx) => (
                  <div
                    key={slot.id}
                    className={`rounded-2xl border transition-all overflow-hidden flex flex-col justify-between ${
                      slot.isCover 
                        ? 'border-amber-400 bg-amber-50/20 shadow-md ring-2 ring-amber-400/30' 
                        : slot.url 
                        ? 'border-emerald-300 bg-white shadow-xs' 
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    {/* Slot Header */}
                    <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-white/70">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-slate-800 text-white font-bold text-[11px] flex items-center justify-center font-mono">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-slate-900 truncate max-w-[150px]">
                          {slot.slotTitle}
                        </span>
                      </div>

                      {slot.isCover && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase tracking-wider">
                          Cover
                        </span>
                      )}
                    </div>

                    {/* Image Box / Placeholder */}
                    <div className="relative h-44 bg-slate-100 overflow-hidden group">
                      {slot.uploading ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-emerald-700">
                          <Loader2 className="w-6 h-6 animate-spin" />
                          <span className="text-[11px] font-bold">Uploading...</span>
                        </div>
                      ) : slot.url ? (
                        <>
                          <img
                            src={slot.url}
                            alt={slot.caption}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1200&auto=format&fit=crop';
                            }}
                          />

                          {/* Quick overlay controls */}
                          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3">
                            {!slot.isCover && (
                              <button
                                type="button"
                                onClick={() => handleSetCover(idx)}
                                className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <Star className="w-3 h-3 fill-slate-950" />
                                <span>Set Cover</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => slotFileInputRefs.current[idx]?.click()}
                              className="px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-900 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <RefreshCw className="w-3 h-3" />
                              <span>Replace</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleClearSlot(idx)}
                              className="p-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white cursor-pointer"
                              title="Delete photo"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </>
                      ) : (
                        <div 
                          onClick={() => slotFileInputRefs.current[idx]?.click()}
                          className="w-full h-full flex flex-col items-center justify-center p-4 text-center cursor-pointer hover:bg-slate-200/60 transition-colors"
                        >
                          <ImageIcon className="w-8 h-8 text-slate-300 mb-1" />
                          <span className="text-xs font-bold text-slate-600">Click to Upload Photo {idx + 1}</span>
                          <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{slot.slotHint}</span>
                        </div>
                      )}

                      {/* Hidden file input for single slot */}
                      <input
                        type="file"
                        ref={(el) => { slotFileInputRefs.current[idx] = el; }}
                        onChange={(e) => handleSlotFileChange(idx, e)}
                        accept="image/jpeg,image/png,image/webp,image/jpg"
                        className="hidden"
                      />
                    </div>

                    {/* Slot Caption & Actions Footer */}
                    <div className="p-3 bg-white space-y-2 border-t border-slate-100">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">
                          Photo Caption
                        </label>
                        <input
                          type="text"
                          value={slot.caption}
                          onChange={(e) => {
                            const val = e.target.value;
                            setImageSlots(prev => {
                              const next = [...prev];
                              next[idx].caption = val;
                              return next;
                            });
                          }}
                          placeholder="e.g. Front 40ft Tar Road"
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800"
                        />
                      </div>

                      {/* Url or Local actions */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        {activeUrlSlot === idx ? (
                          <div className="flex items-center gap-1 w-full">
                            <input
                              type="url"
                              value={urlInputValue}
                              onChange={(e) => setUrlInputValue(e.target.value)}
                              placeholder="https://images.unsplash.com/..."
                              className="flex-1 px-2 py-1 rounded border border-slate-300 text-[11px]"
                            />
                            <button
                              type="button"
                              onClick={() => handleApplyUrl(idx)}
                              className="px-2 py-1 bg-emerald-700 text-white rounded text-[11px] font-bold"
                            >
                              OK
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveUrlSlot(null)}
                              className="p-1 text-slate-400 hover:text-slate-700"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => slotFileInputRefs.current[idx]?.click()}
                              className="text-emerald-700 font-bold hover:underline flex items-center gap-1 text-[11px]"
                            >
                              <Upload className="w-3 h-3" />
                              <span>{slot.url ? 'Change File' : 'Upload File'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setActiveUrlSlot(idx);
                                setUrlInputValue(slot.url || '');
                              }}
                              className="text-slate-400 hover:text-slate-700 flex items-center gap-1 text-[11px]"
                            >
                              <LinkIcon className="w-3 h-3" />
                              <span>URL</span>
                            </button>

                            {!slot.isCover && slot.url && (
                              <button
                                type="button"
                                onClick={() => handleSetCover(idx)}
                                className="text-amber-600 hover:text-amber-700 font-bold text-[11px]"
                              >
                                Set Cover
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* Error & Success Banners */}
          {saveErrorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl font-bold text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span>{saveErrorMsg}</span>
            </div>
          )}

          {saveSuccessMsg && (
            <div className="p-3 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          {/* Modal Actions Footer */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500 font-medium">
              Updating: <strong className="text-slate-800">{title || property.title}</strong>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                <span>{isSaving ? 'Saving...' : 'Save Property Updates'}</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
