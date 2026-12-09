import React, { useState, useRef } from 'react';
import { Property, PropertyType, ListingType, ApprovalType, PropertyImage } from '../../types';
import { 
  PlusCircle, 
  Upload, 
  MapPin, 
  IndianRupee, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  Home,
  Layers,
  Image as ImageIcon,
  Trash2,
  Star,
  Camera,
  FileCheck,
  AlertCircle,
  Link as LinkIcon,
  UserCheck,
  LogOut
} from 'lucide-react';
import { MADURAI_AREAS } from '../../data/mockProperties';
import confetti from 'canvas-confetti';
import { formatPriceINR } from '../../utils/formatters';

interface PostPropertyViewProps {
  onAddProperty: (newProp: Property) => void;
  onNavigate: (tab: string, param?: string) => void;
  superAdminEmail?: string;
  onAdminLogout?: () => void;
}

interface ImageSlot {
  id: string;
  slotNumber: number;
  slotTitle: string;
  slotHint: string;
  url: string;
  caption: string;
  isCover: boolean;
  file?: File;
  fileName?: string;
  fileSize?: string;
}

const INITIAL_IMAGE_SLOTS: ImageSlot[] = [
  {
    id: 'slot-1',
    slotNumber: 1,
    slotTitle: 'Main Front View (Cover Photo)',
    slotHint: 'Front elevation, main gate, or overall plot perspective',
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    caption: 'Main Front View & Elevation',
    isCover: true
  },
  {
    id: 'slot-2',
    slotNumber: 2,
    slotTitle: 'Approach Road & Access',
    slotHint: '30ft / 40ft Tar road or street access view',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    caption: 'Tar Road Access & Street View',
    isCover: false
  },
  {
    id: 'slot-3',
    slotNumber: 3,
    slotTitle: 'Site Layout & Boundary',
    slotHint: 'Plot stone boundaries, survey corners, or layout sketch',
    url: '',
    caption: 'Plot Boundary & Site Layout',
    isCover: false
  },
  {
    id: 'slot-4',
    slotNumber: 4,
    slotTitle: 'Surrounding Neighborhood',
    slotHint: 'Surrounding houses, greenery, or panoramic view',
    url: '',
    caption: 'Surrounding Houses & Atmosphere',
    isCover: false
  },
  {
    id: 'slot-5',
    slotNumber: 5,
    slotTitle: 'DTCP Layout / Approval Copy',
    slotHint: 'Approved plan drawing, Patta sketch, or legal sheet',
    url: '',
    caption: 'DTCP Approval & Survey Sketch',
    isCover: false
  },
  {
    id: 'slot-6',
    slotNumber: 6,
    slotTitle: 'Water Source / Extra Feature',
    slotHint: 'Borewell point, sweet water well, compound wall, or interior',
    url: '',
    caption: 'Sweet Water & Site Features',
    isCover: false
  }
];

const PRESET_SAMPLE_PACKS = [
  {
    label: 'DTCP Approved Plot (6 Photos)',
    images: [
      { url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop', caption: 'Corner Plot Front Elevation' },
      { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop', caption: '30ft Broad Tar Road Access' },
      { url: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=1200&auto=format&fit=crop', caption: 'Boundary Marked Fencing' },
      { url: 'https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1200&auto=format&fit=crop', caption: 'Surrounding Residential Community' },
      { url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1200&auto=format&fit=crop', caption: 'DTCP Approved Layout Plan' },
      { url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop', caption: 'Sweet Ground Water Source' }
    ]
  },
  {
    label: 'Independent Villa / House (6 Photos)',
    images: [
      { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop', caption: 'Modern Duplex Elevation' },
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', caption: 'Spacious Living Hall' },
      { url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop', caption: 'Modular Kitchen' },
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop', caption: 'Master Bedroom with Balcony' },
      { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', caption: 'Covered Car Parking Portico' },
      { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop', caption: 'Street View & Security Gate' }
    ]
  }
];

export const PostPropertyView: React.FC<PostPropertyViewProps> = ({ 
  onAddProperty, 
  onNavigate,
  superAdminEmail = 'propertiesnammanilam@gmail.com',
  onAdminLogout
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Form State
  const [title, setTitle] = useState('');
  const [listingType, setListingType] = useState<ListingType>('sale');
  const [propertyType, setPropertyType] = useState<PropertyType>('plot');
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
  const [description, setDescription] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');

  // 6 Image Slots State
  const [imageSlots, setImageSlots] = useState<ImageSlot[]>(INITIAL_IMAGE_SLOTS);
  const [isDraggingBulk, setIsDraggingBulk] = useState(false);
  const [activeSlotForUrl, setActiveSlotForUrl] = useState<number | null>(null);
  const [customUrlInput, setCustomUrlInput] = useState('');

  const bulkFileInputRef = useRef<HTMLInputElement>(null);
  const slotFileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleToggleApproval = (app: ApprovalType) => {
    if (approvals.includes(app)) {
      setApprovals(approvals.filter(a => a !== app));
    } else {
      setApprovals([...approvals, app]);
    }
  };

  // Process files into image slots
  const processFilesIntoSlots = (files: FileList | File[]) => {
    const fileArray = Array.from(files).slice(0, 6);
    if (fileArray.length === 0) return;

    fileArray.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const resultUrl = e.target?.result as string;
        if (!resultUrl) return;

        setImageSlots(prev => {
          const next = [...prev];
          // Find first empty slot starting from index or replace at index
          let targetIndex = index;
          if (targetIndex >= next.length) targetIndex = next.length - 1;

          next[targetIndex] = {
            ...next[targetIndex],
            url: resultUrl,
            file: file,
            fileName: file.name,
            fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB'
          };
          return next;
        });
      };
      reader.readAsDataURL(file);
    });
  };

  // Handle single slot file selection
  const handleSlotFileChange = (slotIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const resultUrl = event.target?.result as string;
      if (!resultUrl) return;

      setImageSlots(prev => {
        const next = [...prev];
        next[slotIdx] = {
          ...next[slotIdx],
          url: resultUrl,
          file: file,
          fileName: file.name,
          fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB'
        };
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle single slot drag and drop
  const handleSlotDrop = (slotIdx: number, e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const resultUrl = event.target?.result as string;
      if (!resultUrl) return;

      setImageSlots(prev => {
        const next = [...prev];
        next[slotIdx] = {
          ...next[slotIdx],
          url: resultUrl,
          file: file,
          fileName: file.name,
          fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB'
        };
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle Bulk Drop
  const handleBulkDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingBulk(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFilesIntoSlots(e.dataTransfer.files);
    }
  };

  // Set Cover Photo
  const handleSetCover = (slotIdx: number) => {
    setImageSlots(prev => prev.map((s, idx) => ({
      ...s,
      isCover: idx === slotIdx
    })));
  };

  // Clear slot image
  const handleClearSlot = (slotIdx: number) => {
    setImageSlots(prev => {
      const next = [...prev];
      next[slotIdx] = {
        ...next[slotIdx],
        url: '',
        file: undefined,
        fileName: undefined,
        fileSize: undefined
      };
      // If cleared slot was cover, make first valid image the cover
      if (next[slotIdx].isCover) {
        next[slotIdx].isCover = false;
        const firstValid = next.find(s => s.url.trim() !== '');
        if (firstValid) firstValid.isCover = true;
        else next[0].isCover = true;
      }
      return next;
    });
  };

  // Update caption
  const handleUpdateCaption = (slotIdx: number, caption: string) => {
    setImageSlots(prev => {
      const next = [...prev];
      next[slotIdx] = { ...next[slotIdx], caption };
      return next;
    });
  };

  // Apply Sample Pack
  const handleApplySamplePack = (pack: typeof PRESET_SAMPLE_PACKS[0]) => {
    setImageSlots(prev => prev.map((s, idx) => ({
      ...s,
      url: pack.images[idx]?.url || '',
      caption: pack.images[idx]?.caption || s.caption,
      isCover: idx === 0,
      fileName: 'Sample Photo ' + (idx + 1)
    })));
  };

  // Submit custom URL for a slot
  const handleSaveCustomUrl = () => {
    if (activeSlotForUrl === null || !customUrlInput.trim()) return;
    setImageSlots(prev => {
      const next = [...prev];
      next[activeSlotForUrl] = {
        ...next[activeSlotForUrl],
        url: customUrlInput.trim(),
        fileName: 'External Image'
      };
      return next;
    });
    setCustomUrlInput('');
    setActiveSlotForUrl(null);
  };

  const uploadedCount = imageSlots.filter(s => s.url.trim() !== '').length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Collect valid uploaded images
    const validImages = imageSlots.filter(s => s.url.trim() !== '');
    
    // Ensure at least one image exists
    const propertyImages: PropertyImage[] = validImages.length > 0 
      ? validImages.map((s, idx) => ({
          id: `img-${Date.now()}-${idx + 1}`,
          url: s.url,
          caption: s.caption || s.slotTitle,
          isCover: s.isCover || (idx === 0 && !validImages.some(img => img.isCover))
        }))
      : [
          {
            id: `img-${Date.now()}-1`,
            url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
            caption: 'Main Elevation View',
            isCover: true
          }
        ];

    const newProperty: Property = {
      id: `nn-user-${Date.now()}`,
      title: title || `${propertyType.toUpperCase()} in ${area}, Madurai`,
      slug: (title || `${propertyType}-in-${area}`).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description || `Verified ${propertyType} listing in ${area}, Madurai with 100% clear legal title and direct owner pricing.`,
      price: price,
      pricePerSqFt: Math.round(price / sqFt),
      listingType: listingType,
      propertyType: propertyType,
      location: {
        area: area,
        city: 'Madurai',
        district: 'Madurai',
        pincode: pincode,
        landmark: landmark || `Near ${area} Bus Stop`,
        coordinates: { lat: 9.9252, lng: 78.1198 }
      },
      dimensions: {
        sqFt: sqFt,
        cents: cents
      },
      facing: facing,
      roadWidthFt: roadWidthFt,
      approvals: approvals,
      dtcpNumber: dtcpNumber || undefined,
      pattaStatus: 'Patta Ready',
      images: propertyImages,
      featured: false,
      verified: true,
      status: 'available',
      amenities: ['Tar Road Access', 'Electricity Line', 'Drinking Water', 'Clear Title Deed', 'Survey Marked Stones'],
      nearbyLandmarks: [
        { name: `${area} Junction`, distance: '0.8 km', type: 'highway' },
        { name: 'Mattuthavani Bus Stand', distance: '4.5 km', type: 'transport' }
      ],
      agent: {
        name: ownerName || 'Madurai Property Owner',
        phone: ownerPhone || '+91 7200129696',
        whatsapp: (ownerPhone || '917200129696').replace(/[^0-9]/g, ''),
        email: 'contact@nammanilam.com',
        badge: 'Verified Owner Listing',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop'
      },
      viewsCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
      postedBy: 'owner'
    };

    onAddProperty(newProperty);
    setIsSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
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
                100% Free Listing Published
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
                Your Property Has Been Published Successfully!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Your property with {uploadedCount} uploaded photos is now live on Namma Nilam Properties and will be matched with genuine buyers and investors in Madurai.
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
                <span className="text-slate-500">Photos Uploaded:</span>
                <strong className="text-emerald-800 font-bold">{uploadedCount} Original Photos</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => onNavigate('listings')}
                className="flex-1 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
              >
                View in Search Listings
              </button>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setStep(1);
                  setTitle('');
                  setImageSlots(INITIAL_IMAGE_SLOTS);
                }}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl cursor-pointer"
              >
                Post Another Property
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Super Admin Status Banner */}
        <div className="mb-6 bg-emerald-950 text-white rounded-2xl p-4 border border-amber-400/30 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/30">
                  Super Admin Mode
                </span>
                <span className="text-emerald-300 text-xs font-semibold">
                  Direct Marketplace Publishing Privileges
                </span>
              </div>
              <p className="text-xs text-emerald-100 mt-0.5">
                Authorized Admin: <span className="font-mono text-white font-bold">{superAdminEmail}</span>
              </p>
            </div>
          </div>

          {onAdminLogout && (
            <button
              onClick={onAdminLogout}
              className="px-3 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer self-end sm:self-auto shrink-0 shadow-xs"
              title="Sign out from Super Admin"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Admin Logout</span>
            </button>
          )}
        </div>

        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>0% Brokerage • 100% Free Listing</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit',sans-serif]">
            Want to Sell or Rent Your Land in Madurai?
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Post your plot, individual house, or farmland with 6 original photos to reach thousands of genuine Madurai buyers and NRI investors.
          </p>
        </div>

        {/* Multi-Step Wizard Container */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          
          {/* Step Progress Bar */}
          <div className="bg-slate-100/80 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-4">
              <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center text-[10px]">1</span>
                <span>Basic Details</span>
              </span>
              <span className="text-slate-300">➔</span>
              <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'}`}>2</span>
                <span>Dimensions &amp; Pricing</span>
              </span>
              <span className="text-slate-300">➔</span>
              <span className={`flex items-center gap-1.5 ${step >= 3 ? 'text-emerald-800' : 'text-slate-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-emerald-700 text-white' : 'bg-slate-300 text-slate-600'}`}>3</span>
                <span>6 Original Photos &amp; Contact</span>
              </span>
            </div>
            <span className="text-slate-400">Step {step} of 3</span>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* STEP 1: Basic Property Details */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Property Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Property Category *</label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="plot">DTCP / Residential Plot</option>
                      <option value="villa">Individual Duplex Villa</option>
                      <option value="house">Independent House</option>
                      <option value="farmland">Farm Land &amp; Coconut Grove</option>
                      <option value="commercial">Commercial Site</option>
                    </select>
                  </div>

                  {/* Listing Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Listing Purpose *</label>
                    <select
                      value={listingType}
                      onChange={(e) => setListingType(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="sale">For Sale</option>
                      <option value="rent">For Rent</option>
                      <option value="lease">For Lease</option>
                    </select>
                  </div>

                </div>

                {/* Title in English */}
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

                {/* Madurai Locality & Landmark */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Madurai Area *</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      {MADURAI_AREAS.filter(a => a !== 'All Locations').map((ar, idx) => (
                        <option key={idx} value={ar}>{ar}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Landmark / Street Address</label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near SBOA School, 2nd Cross Street"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next: Pricing &amp; Dimensions</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Dimensions, Approvals & Pricing */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in">
                
                {/* Price and Sq.Ft */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Total Price (₹ INR) *</label>
                    <input
                      type="number"
                      required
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
                      value={sqFt}
                      onChange={(e) => setSqFt(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Area in Cents (Optional)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={cents}
                      onChange={(e) => setCents(Number(e.target.value))}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold focus:outline-emerald-600"
                    />
                  </div>
                </div>

                {/* Facing & Road Width */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Vastu Facing Direction</label>
                    <select
                      value={facing}
                      onChange={(e) => setFacing(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-emerald-600"
                    >
                      <option value="North">North Facing</option>
                      <option value="East">East Facing</option>
                      <option value="South">South Facing</option>
                      <option value="West">West Facing</option>
                      <option value="North-East">North-East Facing</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Road Width (in Feet)</label>
                    <input
                      type="number"
                      value={roadWidthFt}
                      onChange={(e) => setRoadWidthFt(Number(e.target.value))}
                      placeholder="30"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>
                </div>

                {/* Govt Clearances */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">Government Clearances &amp; Approvals</label>
                  <div className="flex flex-wrap gap-3 text-xs">
                    {(['DTCP', 'RERA', 'Patta Clear', 'Panchayath'] as ApprovalType[]).map(app => (
                      <label key={app} className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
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
                    <span>Next: 6 Original Photos &amp; Contact</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: 6 Original Property Photos & Contact Details */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in">
                
                {/* Header & Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-['Outfit',sans-serif] flex items-center gap-2">
                      <Camera className="w-5 h-5 text-emerald-700" />
                      <span>Upload 6 Original Property Images</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Upload high-resolution photos of front view, access road, boundaries, layout plan, surroundings, and features.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-800 font-extrabold text-xs rounded-full border border-emerald-200">
                      {uploadedCount} of 6 Photos Added
                    </span>
                  </div>
                </div>

                {/* Bulk Drag & Drop Zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDraggingBulk(true); }}
                  onDragLeave={() => setIsDraggingBulk(false)}
                  onDrop={handleBulkDrop}
                  onClick={() => bulkFileInputRef.current?.click()}
                  className={`p-6 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
                    isDraggingBulk 
                      ? 'border-emerald-600 bg-emerald-50/70 scale-[1.01]' 
                      : 'border-slate-300 hover:border-emerald-500 bg-slate-50 hover:bg-slate-100/60'
                  }`}
                >
                  <input
                    ref={bulkFileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => e.target.files && processFilesIntoSlots(e.target.files)}
                  />
                  <div className="w-12 h-12 mx-auto bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mb-3 shadow-2xs">
                    <Upload className="w-6 h-6" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                    Click to Select or Drag &amp; Drop Up to 6 Photos
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Supports JPG, PNG, WEBP from your computer or smartphone camera.
                  </p>
                </div>

                {/* 6 Structured Photo Slots Grid */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                      6 Photo Upload Slots
                    </span>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400">Quick Test:</span>
                      {PRESET_SAMPLE_PACKS.map((pack, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleApplySamplePack(pack)}
                          className="text-[11px] px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg border border-slate-200 transition-colors cursor-pointer"
                        >
                          {pack.label}
                        </button>
                      ))}
                    </div>
                  </div>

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
                          {/* Slot Header */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                hasImage ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'
                              }`}>
                                {slot.slotNumber}
                              </span>
                              <span className="truncate">{slot.slotTitle}</span>
                            </span>

                            {hasImage && slot.isCover && (
                              <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                                <Star className="w-3 h-3 fill-slate-950" />
                                <span>Cover</span>
                              </span>
                            )}
                          </div>

                          {/* Image Box or Upload Trigger */}
                          <div className="relative h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 mb-2.5 group">
                            {hasImage ? (
                              <>
                                <img
                                  src={slot.url}
                                  alt={slot.slotTitle}
                                  className="w-full h-full object-cover"
                                />
                                
                                {/* Overlay Controls */}
                                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                                  <div className="flex justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleClearSlot(idx)}
                                      className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs cursor-pointer shadow-xs"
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
                                        className="flex-1 py-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-[11px] font-bold rounded-lg cursor-pointer flex items-center justify-center gap-1"
                                      >
                                        <Star className="w-3 h-3" />
                                        <span>Set as Cover</span>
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
                                <span className="text-xs font-bold text-slate-700">Upload Slot {slot.slotNumber}</span>
                                <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{slot.slotHint}</span>
                              </div>
                            )}

                            <input
                              ref={(el) => (slotFileInputRefs.current[idx] = el)}
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => handleSlotFileChange(idx, e)}
                            />
                          </div>

                          {/* Caption Input & URL fallback */}
                          <div className="space-y-1.5">
                            <input
                              type="text"
                              value={slot.caption}
                              onChange={(e) => handleUpdateCaption(idx, e.target.value)}
                              placeholder={`Caption (e.g. ${slot.slotTitle})`}
                              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:outline-emerald-600"
                            />
                            <div className="flex items-center justify-between text-[10px] text-slate-400 px-0.5">
                              <span>{slot.fileName || (hasImage ? 'Ready' : 'Empty')}</span>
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
                </div>

                {/* Custom URL Modal/Drawer if opened */}
                {activeSlotForUrl !== null && (
                  <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-900">
                        Paste Web Image URL for Slot {activeSlotForUrl + 1}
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

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Detailed Description &amp; Key Highlights</label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mention sweet water depth, proximity to bus stand, compound wall, layout approval numbers, etc."
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                  />
                </div>

                {/* Owner Contact Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Property Owner / Seller Name *</label>
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="e.g. S. Murugesan"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-emerald-600"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Owner WhatsApp / Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={ownerPhone}
                      onChange={(e) => setOwnerPhone(e.target.value)}
                      placeholder="e.g. 98420 XXXXX"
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
                    className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Publish Listing with {uploadedCount} Photos (100% Free)</span>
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

