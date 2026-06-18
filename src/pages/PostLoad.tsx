import { useState, useCallback, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Calendar,
  ChevronRight,
  ChevronLeft,
  Package,
  Weight,
  Hash,
  FileText,
  Upload,
  Truck,
  Construction,
  Forklift,
  Shield,
  Check,
  Edit3,
  X,
  Loader2,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { useAuth } from '@/hooks/useAuth';
import { useLoads } from '@/hooks/useLoads';
import type { LoadInsert } from '@/types';

/* ─────────────────────── Types ─────────────────────── */

interface FormState {
  /* Step 1 — Route */
  pickupLocation: string;
  pickupAddress: string;
  deliveryLocation: string;
  deliveryAddress: string;
  pickupDate: Date | undefined;
  pickupTime: string;
  deliveryDeadline: Date | undefined;

  /* Step 2 — Cargo */
  materialType: string;
  weight: string;
  weightUnit: string;
  quantity: string;
  specialInstructions: string;
  specialRequirements: string[];
  photos: string[];

  /* Step 3 — Vehicle */
  vehicleType: string;
  weightCapacity: string;
  loadingEquipment: string[];
  insuranceRequired: boolean;

  /* Step 4 — Review */
  termsAccepted: boolean;
}

type FormAction =
  | { type: 'SET_FIELD'; field: keyof FormState; value: unknown }
  | { type: 'TOGGLE_ARRAY'; field: 'specialRequirements' | 'loadingEquipment'; value: string }
  | { type: 'RESET' };

/* ─────────────────────── Constants ─────────────────────── */

const STEPS = [
  { label: 'Route', number: 1 },
  { label: 'Cargo', number: 2 },
  { label: 'Vehicle', number: 3 },
  { label: 'Review', number: 4 },
];

const ZAMBIAN_TOWNS = [
  'Lusaka',
  'Ndola',
  'Kitwe',
  'Livingstone',
  'Kabwe',
  'Solwezi',
  'Chipata',
  'Kasama',
  'Mongu',
];

const MATERIAL_TYPES = [
  'Cement',
  'Copper Ore',
  'Maize',
  'Building Materials',
  'Fertilizer',
  'Fuel',
  'General Freight',
];

const VEHICLE_TYPES = [
  'Flatbed',
  'Tipper',
  'Box Truck',
  'Tanker',
  'Dropside',
  'Lowbed',
];

const LOADING_EQUIPMENT_OPTIONS = [
  { label: 'Crane', value: 'crane' },
  { label: 'Forklift', value: 'forklift' },
  { label: 'Manual', value: 'manual' },
];

const SPECIAL_REQUIREMENTS_OPTIONS = [
  { label: 'Fragile', value: 'fragile' },
  { label: 'Temperature Controlled', value: 'temperature-controlled' },
  { label: 'Hazardous', value: 'hazardous' },
  { label: 'Oversized', value: 'oversized' },
];

/* ─────────────────────── Easing Tokens ─────────────────────── */

const EASE_SMOOTH = [0.4, 0, 0.2, 1] as [number, number, number, number];
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ─────────────────────── Animation Variants ─────────────────────── */

const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 30 : -30,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -30 : 30,
    opacity: 0,
  }),
};

const fieldContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const fieldItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
};

/* ─────────────────────── Initial State ─────────────────────── */

const initialState: FormState = {
  pickupLocation: '',
  pickupAddress: '',
  deliveryLocation: '',
  deliveryAddress: '',
  pickupDate: undefined,
  pickupTime: '',
  deliveryDeadline: undefined,
  materialType: '',
  weight: '',
  weightUnit: 'tonnes',
  quantity: '',
  specialInstructions: '',
  specialRequirements: [],
  photos: [],
  vehicleType: '',
  weightCapacity: '',
  loadingEquipment: [],
  insuranceRequired: false,
  termsAccepted: false,
};

/* ─────────────────────── Reducer ─────────────────────── */

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'TOGGLE_ARRAY': {
      const arr = state[action.field];
      const exists = arr.includes(action.value);
      return {
        ...state,
        [action.field]: exists
          ? arr.filter((v) => v !== action.value)
          : [...arr, action.value],
      };
    }
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

/* ─────────────────────── Utility: Estimated Price ─────────────────────── */

function getEstimatedPrice(state: FormState): { min: number; max: number } | null {
  const weightNum = parseFloat(state.weight);
  if (!weightNum || !state.pickupLocation || !state.deliveryLocation) return null;

  const distanceMap: Record<string, Record<string, number>> = {
    Lusaka: { Ndola: 320, Kitwe: 360, Livingstone: 500, Kabwe: 140, Solwezi: 550, Chipata: 570, Kasama: 800, Mongu: 600 },
    Ndola: { Lusaka: 320, Kitwe: 60, Livingstone: 820, Kabwe: 180, Solwezi: 380, Chipata: 690, Kasama: 600, Mongu: 850 },
    Kitwe: { Lusaka: 360, Ndola: 60, Livingstone: 860, Kabwe: 220, Solwezi: 340, Chipata: 730, Kasama: 640, Mongu: 890 },
    Livingstone: { Lusaka: 500, Ndola: 820, Kitwe: 860, Kabwe: 640, Solwezi: 1050, Chipata: 1070, Kasama: 1300, Mongu: 700 },
    Kabwe: { Lusaka: 140, Ndola: 180, Kitwe: 220, Livingstone: 640, Solwezi: 490, Chipata: 710, Kasama: 860, Mongu: 540 },
    Solwezi: { Lusaka: 550, Ndola: 380, Kitwe: 340, Livingstone: 1050, Kabwe: 490, Chipata: 920, Kasama: 740, Mongu: 620 },
    Chipata: { Lusaka: 570, Ndola: 690, Kitwe: 730, Livingstone: 1070, Kabwe: 710, Solwezi: 920, Kasama: 500, Mongu: 1020 },
    Kasama: { Lusaka: 800, Ndola: 600, Kitwe: 640, Livingstone: 1300, Kabwe: 860, Solwezi: 740, Chipata: 500, Mongu: 1200 },
    Mongu: { Lusaka: 600, Ndola: 850, Kitwe: 890, Livingstone: 700, Kabwe: 540, Solwezi: 620, Chipata: 1020, Kasama: 1200 },
  };

  const distance = distanceMap[state.pickupLocation]?.[state.deliveryLocation] || 400;
  const ratePerTonKm = 2.5;
  const base = weightNum * distance * ratePerTonKm;
  return { min: Math.round(base * 0.85), max: Math.round(base * 1.15) };
}

/* ─────────────────────── Validation ─────────────────────── */

function getStepErrors(step: number, state: FormState): string[] {
  const errors: string[] = [];

  if (step === 1) {
    if (!state.pickupLocation) errors.push('Pickup location is required');
    if (!state.deliveryLocation) errors.push('Delivery location is required');
    if (!state.pickupDate) errors.push('Pickup date is required');
    if (state.pickupLocation && state.deliveryLocation && state.pickupLocation === state.deliveryLocation) {
      errors.push('Pickup and delivery locations must be different');
    }
  }

  if (step === 2) {
    if (!state.materialType) errors.push('Material type is required');
    if (!state.weight || parseFloat(state.weight) <= 0) errors.push('Weight is required');
  }

  if (step === 3) {
    if (!state.vehicleType) errors.push('Vehicle type is required');
    if (!state.weightCapacity || parseFloat(state.weightCapacity) <= 0) errors.push('Weight capacity is required');
  }

  if (step === 4) {
    if (!state.termsAccepted) errors.push('You must accept the terms to post this load');
  }

  return errors;
}

/* ─────────────────────── Weight class helper ─────────────────────── */

function getWeightClass(weight: number, unit: string): string {
  const tonnes = unit === 'kg' ? weight / 1000 : weight;
  if (tonnes <= 5) return '1-5t';
  if (tonnes <= 15) return '5-15t';
  if (tonnes <= 30) return '15-30t';
  return '30t+';
}

/* ─────────────────────── Custom Select Component ─────────────────────── */

function CustomSelect({
  value,
  onChange,
  options,
  placeholder,
  icon,
}: {
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder: string;
  icon?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 border bg-white px-4 py-[14px] text-left text-base outline-none transition-all focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)]"
        style={{ borderColor: open ? '#E85D24' : 'rgba(0,0,0,0.12)', borderRadius: 0 }}
      >
        {icon && <span className="text-[#1A2E1A]/40">{icon}</span>}
        <span className={value ? 'text-[#1A2E1A]' : 'text-[#1A2E1A]/40'}>
          {value || placeholder}
        </span>
        <ChevronRight
          size={16}
          className={`ml-auto text-[#1A2E1A]/40 transition-transform ${open ? 'rotate-90' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-[60]" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: EASE_SMOOTH }}
              className="absolute left-0 right-0 top-full z-[70] mt-1 border bg-white shadow-lg"
              style={{ borderColor: 'rgba(0,0,0,0.12)' }}
            >
              {options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center px-4 py-3 text-left text-base transition-colors hover:bg-[#F7F2EA] ${
                    opt === value ? 'bg-[#F7F2EA] font-medium text-[#E85D24]' : 'text-[#1A2E1A]'
                  }`}
                >
                  {opt}
                  {opt === value && <Check size={16} className="ml-auto text-[#E85D24]" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────── Date Picker Component ─────────────────────── */

function DatePickerField({
  value,
  onChange,
  placeholder,
  icon,
}: {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  placeholder: string;
  icon?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center gap-3 border bg-white px-4 py-[14px] text-left text-base outline-none transition-all focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)]"
          style={{
            borderColor: open ? '#E85D24' : 'rgba(0,0,0,0.12)',
            borderRadius: 0,
          }}
        >
          {icon && <span className="text-[#1A2E1A]/40">{icon}</span>}
          <span className={value ? 'text-[#1A2E1A]' : 'text-[#1A2E1A]/40'}>
            {value ? formatDate(value) : placeholder}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <CalendarComponent
          mode="single"
          selected={value}
          onSelect={(date) => {
            onChange(date);
            setOpen(false);
          }}
          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

/* ─══════════════════ PostLoad Component ══════════════════─ */

export default function PostLoad() {
  const navigate = useNavigate();
  const { createLoad } = useLoads();
  const { isAuthenticated, user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loadId, setLoadId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [state, dispatch] = useReducer(formReducer, initialState);

  const setField = useCallback((field: keyof FormState, value: unknown) => {
    dispatch({ type: 'SET_FIELD', field, value });
  }, []);

  const toggleArray = useCallback(
    (field: 'specialRequirements' | 'loadingEquipment', value: string) => {
      dispatch({ type: 'TOGGLE_ARRAY', field, value });
    },
    []
  );

  /* ───── Navigation ───── */

  const goToStep = useCallback(
    (step: number) => {
      if (step < 1 || step > 4) return;
      setDirection(step > currentStep ? 1 : -1);
      setErrors([]);
      setCurrentStep(step);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentStep]
  );

  const canProceed = useCallback(() => {
    const stepErrors = getStepErrors(currentStep, state);
    setErrors(stepErrors);
    return stepErrors.length === 0;
  }, [currentStep, state]);

  const handleNext = useCallback(() => {
    if (canProceed()) {
      goToStep(currentStep + 1);
    }
  }, [canProceed, currentStep, goToStep]);

  const handleBack = useCallback(() => {
    goToStep(currentStep - 1);
  }, [currentStep, goToStep]);

  const handleSubmit = useCallback(async () => {
    const stepErrors = getStepErrors(4, state);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors([]);
    setSubmitError(null);

    /* Build payload for Supabase */
    const weightNum = parseFloat(state.weight);
    const weightClass = getWeightClass(weightNum, state.weightUnit);

    const payload: Omit<LoadInsert, 'rate' | 'distance' | 'status' | 'posted_at'> = {
      origin: state.pickupLocation,
      destination: state.deliveryLocation,
      material: state.materialType,
      weight: weightNum,
      weight_class: weightClass,
      vehicle_type: state.vehicleType,
      pickup_date: state.pickupDate
        ? state.pickupDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        : '',
      pickup_address: state.pickupAddress || undefined,
      delivery_address: state.deliveryAddress || undefined,
      delivery_deadline: state.deliveryDeadline
        ? state.deliveryDeadline.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
        : undefined,
      quantity: state.quantity ? parseInt(state.quantity) : undefined,
      special_instructions: state.specialInstructions || undefined,
      special_requirements: state.specialRequirements.length > 0 ? state.specialRequirements : undefined,
      loading_equipment: state.loadingEquipment.length > 0 ? state.loadingEquipment : undefined,
      insurance_required: state.insuranceRequired,
      created_by: user?.id,
    };

    try {
      const { data, error } = await createLoad(payload);

      if (error) {
        setSubmitError(error);
        // Still show success UI if we have data (local fallback mode)
        if (data) {
          setLoadId(data.id);
          setSubmitted(true);
        }
      } else if (data) {
        setLoadId(data.id);
        setSubmitted(true);
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to post load');
    } finally {
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [state, createLoad, user]);

  const handleEdit = useCallback(
    (step: number) => {
      goToStep(step);
    },
    [goToStep]
  );

  /* ───── Reset ───── */

  const handlePostAnother = useCallback(() => {
    dispatch({ type: 'RESET' });
    setCurrentStep(1);
    setDirection(1);
    setSubmitted(false);
    setLoadId('');
    setErrors([]);
    setSubmitError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /* ───── Estimated Price ───── */

  const estimatedPrice = getEstimatedPrice(state);

  /* ═══════════════════════ Render ═══════════════════════ */

  return (
    <div className="min-h-[100dvh]">
      {/* ─── Hero Header ─── */}
      <section
        className="relative w-full"
        style={{ backgroundColor: '#E85D24', paddingTop: 96 + 72, paddingBottom: 64 }}
      >
        <div className="mx-auto px-6 lg:px-10" style={{ maxWidth: 1440 }}>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="font-medium text-white"
            style={{
              fontSize: 'clamp(36px, 5vw, 64px)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              fontWeight: 500,
            }}
          >
            Post a Load
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="mt-4 text-white/80"
            style={{ fontSize: 'clamp(18px, 1.8vw, 22px)', lineHeight: 1.5, maxWidth: 520 }}
          >
            List your freight and get matched with verified hauliers in minutes. Free to post.
          </motion.p>

          {/* ─── Step Indicator ─── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE_SMOOTH }}
            className="mt-8"
          >
            {/* Desktop Step Indicator */}
            <div className="hidden md:flex items-center gap-0">
              {STEPS.map((step, i) => (
                <div key={step.number} className="flex items-center">
                  {/* Step label + dot */}
                  <button
                    type="button"
                    onClick={() => {
                      if (step.number < currentStep) goToStep(step.number);
                    }}
                    className={`flex items-center gap-2 transition-all duration-300 ${
                      step.number <= currentStep ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center text-sm font-medium transition-all duration-300"
                      style={{
                        backgroundColor:
                          step.number === currentStep
                            ? '#FFFFFF'
                            : step.number < currentStep
                              ? 'rgba(255,255,255,0.3)'
                              : 'rgba(255,255,255,0.15)',
                        color: step.number <= currentStep ? '#E85D24' : 'rgba(255,255,255,0.4)',
                      }}
                    >
                      {step.number < currentStep ? <Check size={16} /> : step.number}
                    </span>
                    <span
                      className="text-sm font-medium transition-colors duration-300"
                      style={{
                        color:
                          step.number === currentStep
                            ? '#FFFFFF'
                            : step.number < currentStep
                              ? 'rgba(255,255,255,0.7)'
                              : 'rgba(255,255,255,0.4)',
                      }}
                    >
                      {step.label}
                    </span>
                  </button>
                  {/* Connector */}
                  {i < STEPS.length - 1 && (
                    <div
                      className="mx-4 h-px w-12 transition-colors duration-300"
                      style={{
                        backgroundColor:
                          step.number < currentStep
                            ? 'rgba(255,255,255,0.5)'
                            : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Step Indicator */}
            <div className="flex md:hidden items-center justify-between">
              {STEPS.map((step, i) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <span
                      className="flex h-8 w-8 items-center justify-center text-xs font-medium transition-all duration-300"
                      style={{
                        backgroundColor:
                          step.number === currentStep
                            ? '#FFFFFF'
                            : step.number < currentStep
                              ? 'rgba(255,255,255,0.3)'
                              : 'rgba(255,255,255,0.15)',
                        color: step.number <= currentStep ? '#E85D24' : 'rgba(255,255,255,0.4)',
                      }}
                    >
                      {step.number < currentStep ? <Check size={14} /> : step.number}
                    </span>
                    <span
                      className="text-xs font-medium transition-colors duration-300"
                      style={{
                        color:
                          step.number === currentStep
                            ? '#FFFFFF'
                            : step.number < currentStep
                              ? 'rgba(255,255,255,0.7)'
                              : 'rgba(255,255,255,0.4)',
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className="h-px w-full mx-1 transition-colors duration-300"
                      style={{
                        backgroundColor:
                          step.number < currentStep
                            ? 'rgba(255,255,255,0.5)'
                            : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Success State ─── */}
      {submitted ? (
        <section
          className="mx-auto px-6 lg:px-10 py-20 lg:py-32"
          style={{ maxWidth: 720, backgroundColor: '#F7F2EA' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center text-center"
          >
            <div
              className="mb-6 flex h-20 w-20 items-center justify-center"
              style={{ backgroundColor: '#D4E0D1' }}
            >
              <CheckIcon size={40} style={{ color: '#1A2E1A' }} />
            </div>
            <h2
              className="font-medium text-[#1A2E1A]"
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                fontWeight: 500,
              }}
            >
              Load Posted Successfully!
            </h2>
            <p className="mt-4 text-base text-[#1A2E1A]/60" style={{ lineHeight: 1.5 }}>
              Your load has been posted and is now visible to verified hauliers on the platform.
            </p>

            {submitError && (
              <div className="mt-4 w-full border bg-amber-50 p-3 text-sm text-amber-800" style={{ borderColor: 'rgba(217,119,6,0.3)' }}>
                Note: {submitError}
              </div>
            )}

            <div
              className="mt-8 w-full border bg-white p-8"
              style={{ borderColor: 'rgba(0,0,0,0.08)' }}
            >
              <p className="text-sm text-[#1A2E1A]/50" style={{ fontSize: 14, lineHeight: 1.4 }}>
                Load Reference ID
              </p>
              <p
                className="mt-2 font-normal text-[#1A2E1A]"
                style={{ fontFamily: "'Space Mono', monospace", fontSize: 28, lineHeight: 1.0 }}
              >
                {loadId}
              </p>

              <div className="mt-6 space-y-3 text-left">
                <div className="flex justify-between border-b pb-3" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                  <span className="text-sm text-[#1A2E1A]/50">Route</span>
                  <span className="text-sm font-medium text-[#1A2E1A]">
                    {state.pickupLocation} &rarr; {state.deliveryLocation}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-3" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                  <span className="text-sm text-[#1A2E1A]/50">Cargo</span>
                  <span className="text-sm font-medium text-[#1A2E1A]">
                    {state.materialType} &middot; {state.weight} {state.weightUnit}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-3" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                  <span className="text-sm text-[#1A2E1A]/50">Pickup Date</span>
                  <span className="text-sm font-medium text-[#1A2E1A]">
                    {state.pickupDate?.toLocaleDateString('en-GB')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-[#1A2E1A]/50">Est. Price</span>
                  <span className="text-sm font-medium text-[#1A2E1A]">
                    {estimatedPrice
                      ? `ZMW ${estimatedPrice.min.toLocaleString()} - ${estimatedPrice.max.toLocaleString()}`
                      : 'Calculating...'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full">
              <Button
                onClick={handlePostAnother}
                className="flex-1 bg-[#E85D24] text-white hover:bg-[#D14E1A] uppercase text-sm font-medium tracking-[0.08em]"
                style={{ padding: '16px 28px', borderRadius: 0 }}
              >
                Post Another Load
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/find-loads')}
                className="flex-1 border-[#1A2E1A] text-[#1A2E1A] hover:bg-[#1A2E1A] hover:text-white uppercase text-sm font-medium tracking-[0.08em]"
                style={{ padding: '16px 28px', borderRadius: 0 }}
              >
                View My Loads
              </Button>
            </div>
          </motion.div>
        </section>
      ) : (
        /* ─── Form Wizard ─── */
        <section
          className="mx-auto px-6 lg:px-10 py-12 lg:py-20"
          style={{ maxWidth: 720, backgroundColor: '#F7F2EA' }}
        >
          {/* Error Banner */}
          <AnimatePresence>
            {errors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                className="mb-6 border bg-white p-4"
                style={{ borderColor: 'rgba(232,93,36,0.4)', borderLeftWidth: 4 }}
              >
                <div className="flex items-start gap-3">
                  <X size={18} className="mt-0.5 shrink-0 text-[#E85D24]" />
                  <div>
                    <p className="text-sm font-medium text-[#1A2E1A]">
                      Please fix the following:
                    </p>
                    <ul className="mt-1 space-y-1">
                      {errors.map((err) => (
                        <li key={err} className="text-sm text-[#1A2E1A]/60">
                          &middot; {err}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Error Banner */}
          <AnimatePresence>
            {submitError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                className="mb-6 border bg-white p-4"
                style={{ borderColor: 'rgba(220,38,38,0.4)', borderLeftWidth: 4 }}
              >
                <div className="flex items-start gap-3">
                  <AlertCircleIcon size={18} className="mt-0.5 shrink-0 text-[#DC2626]" />
                  <p className="text-sm text-[#1A2E1A]/70">{submitError}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Auth Warning */}
          {!isAuthenticated && (
            <div className="mb-6 border bg-white p-4" style={{ borderColor: 'rgba(212,160,23,0.4)', borderLeftWidth: 4 }}>
              <div className="flex items-start gap-3">
                <AlertCircleIcon size={18} className="mt-0.5 shrink-0 text-[#D4A017]" />
                <div>
                  <p className="text-sm font-medium text-[#1A2E1A]">Not signed in</p>
                  <p className="text-sm text-[#1A2E1A]/60">
                    You can still post a load, but we recommend signing in to manage your loads and track deliveries.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step Title */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={`title-${currentStep}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_SMOOTH }}
              className="mb-8 font-medium text-[#1A2E1A]"
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                fontWeight: 500,
              }}
            >
              {currentStep === 1 && 'Where is it going?'}
              {currentStep === 2 && 'What are you shipping?'}
              {currentStep === 3 && 'What vehicle do you need?'}
              {currentStep === 4 && 'Review your load'}
            </motion.h2>
          </AnimatePresence>

          {/* Form Steps */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            >
              {/* ══════ Step 1: Route ══════ */}
              {currentStep === 1 && (
                <motion.div
                  variants={fieldContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-5"
                >
                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Pickup Location <span className="text-[#E85D24]">*</span>
                    </Label>
                    <CustomSelect
                      value={state.pickupLocation}
                      onChange={(val) => setField('pickupLocation', val)}
                      options={ZAMBIAN_TOWNS}
                      placeholder="Select pickup town or city"
                      icon={<MapPin size={20} />}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Pickup Address <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <Input
                      placeholder="Specific address or landmark"
                      value={state.pickupAddress}
                      onChange={(e) => setField('pickupAddress', e.target.value)}
                      className="border border-[rgba(0,0,0,0.12)] bg-white px-4 py-[14px] text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0"
                      style={{ borderRadius: 0, height: 'auto' }}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Delivery Location <span className="text-[#E85D24]">*</span>
                    </Label>
                    <CustomSelect
                      value={state.deliveryLocation}
                      onChange={(val) => setField('deliveryLocation', val)}
                      options={ZAMBIAN_TOWNS}
                      placeholder="Select destination town or city"
                      icon={<MapPin size={20} />}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Delivery Address <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <Input
                      placeholder="Specific address or landmark"
                      value={state.deliveryAddress}
                      onChange={(e) => setField('deliveryAddress', e.target.value)}
                      className="border border-[rgba(0,0,0,0.12)] bg-white px-4 py-[14px] text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0"
                      style={{ borderRadius: 0, height: 'auto' }}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Pickup Date <span className="text-[#E85D24]">*</span>
                    </Label>
                    <DatePickerField
                      value={state.pickupDate}
                      onChange={(date) => setField('pickupDate', date)}
                      placeholder="Select pickup date"
                      icon={<Calendar size={20} />}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Delivery Deadline <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <DatePickerField
                      value={state.deliveryDeadline}
                      onChange={(date) => setField('deliveryDeadline', date)}
                      placeholder="Select delivery deadline"
                      icon={<Calendar size={20} />}
                    />
                  </motion.div>

                  {/* Navigation */}
                  <motion.div variants={fieldItemVariants} className="pt-4 flex justify-end">
                    <Button
                      onClick={handleNext}
                      className="bg-[#E85D24] text-white hover:bg-[#D14E1A] uppercase text-sm font-medium tracking-[0.08em] transition-transform active:scale-[0.98]"
                      style={{ padding: '16px 28px', borderRadius: 0 }}
                    >
                      Next: Cargo Details
                      <ChevronRight size={16} className="ml-2" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}

              {/* ══════ Step 2: Cargo ══════ */}
              {currentStep === 2 && (
                <motion.div
                  variants={fieldContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-5"
                >
                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Material Type <span className="text-[#E85D24]">*</span>
                    </Label>
                    <CustomSelect
                      value={state.materialType}
                      onChange={(val) => setField('materialType', val)}
                      options={MATERIAL_TYPES}
                      placeholder="Select material type"
                      icon={<Package size={20} />}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Weight <span className="text-[#E85D24]">*</span>
                    </Label>
                    <div className="flex gap-0">
                      <Input
                        type="number"
                        min="0"
                        step="0.1"
                        placeholder="Estimated weight"
                        value={state.weight}
                        onChange={(e) => setField('weight', e.target.value)}
                        className="flex-1 border border-[rgba(0,0,0,0.12)] bg-white px-4 py-[14px] text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0"
                        style={{ borderRadius: 0, height: 'auto' }}
                      />
                      <div className="flex">
                        {['tonnes', 'kg'].map((unit) => (
                          <button
                            key={unit}
                            type="button"
                            onClick={() => setField('weightUnit', unit)}
                            className="px-4 text-sm font-medium uppercase transition-colors"
                            style={{
                              border: '1px solid rgba(0,0,0,0.12)',
                              borderLeft: 'none',
                              backgroundColor: state.weightUnit === unit ? '#1A2E1A' : '#FFFFFF',
                              color: state.weightUnit === unit ? '#FFFFFF' : '#1A2E1A',
                            }}
                          >
                            {unit}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Number of Bags / Pieces <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <div className="relative">
                      <Hash
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1A2E1A]/40"
                      />
                      <Input
                        type="number"
                        min="0"
                        placeholder="e.g., 500 bags"
                        value={state.quantity}
                        onChange={(e) => setField('quantity', e.target.value)}
                        className="border border-[rgba(0,0,0,0.12)] bg-white pl-12 pr-4 py-[14px] text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0"
                        style={{ borderRadius: 0, height: 'auto' }}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Special Requirements
                    </Label>
                    <div className="flex flex-wrap gap-3">
                      {SPECIAL_REQUIREMENTS_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => toggleArray('specialRequirements', opt.value)}
                          className="flex items-center gap-2 border px-4 py-2 text-sm transition-all"
                          style={{
                            borderColor: state.specialRequirements.includes(opt.value)
                              ? '#E85D24'
                              : 'rgba(0,0,0,0.12)',
                            backgroundColor: state.specialRequirements.includes(opt.value)
                              ? 'rgba(232,93,36,0.05)'
                              : '#FFFFFF',
                            color: state.specialRequirements.includes(opt.value)
                              ? '#E85D24'
                              : '#1A2E1A',
                          }}
                        >
                          {state.specialRequirements.includes(opt.value) && (
                            <CheckIcon size={14} />
                          )}
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Special Instructions <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <div className="relative">
                      <FileText
                        size={20}
                        className="absolute left-4 top-4 text-[#1A2E1A]/40"
                      />
                      <Textarea
                        placeholder="Any special handling instructions, access notes, etc."
                        rows={3}
                        value={state.specialInstructions}
                        onChange={(e) => setField('specialInstructions', e.target.value)}
                        className="border border-[rgba(0,0,0,0.12)] bg-white pl-12 pr-4 py-3 text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0 resize-none"
                        style={{ borderRadius: 0 }}
                      />
                    </div>
                  </motion.div>

                  {/* Photo Upload Placeholder */}
                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Photos <span className="text-[#1A2E1A]/30">(optional)</span>
                    </Label>
                    <div
                      className="flex flex-col items-center justify-center border-2 border-dashed bg-white px-6 py-10 transition-colors hover:border-[#E85D24]/50"
                      style={{ borderColor: 'rgba(0,0,0,0.12)' }}
                    >
                      <Upload size={32} className="text-[#1A2E1A]/20" />
                      <p className="mt-3 text-sm text-[#1A2E1A]/60">
                        Drag & drop photos here, or click to browse
                      </p>
                      <p className="mt-1 text-xs text-[#1A2E1A]/40">
                        JPG, PNG up to 10MB each
                      </p>
                    </div>
                  </motion.div>

                  {/* Navigation */}
                  <motion.div variants={fieldItemVariants} className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex items-center gap-2 text-sm font-medium text-[#1A2E1A] transition-colors hover:text-[#E85D24]"
                    >
                      <ChevronLeft size={16} />
                      Back
                    </button>
                    <Button
                      onClick={handleNext}
                      className="bg-[#E85D24] text-white hover:bg-[#D14E1A] uppercase text-sm font-medium tracking-[0.08em] transition-transform active:scale-[0.98]"
                      style={{ padding: '16px 28px', borderRadius: 0 }}
                    >
                      Next: Vehicle
                      <ChevronRight size={16} className="ml-2" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}

              {/* ══════ Step 3: Vehicle ══════ */}
              {currentStep === 3 && (
                <motion.div
                  variants={fieldContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-5"
                >
                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Vehicle Type <span className="text-[#E85D24]">*</span>
                    </Label>
                    <CustomSelect
                      value={state.vehicleType}
                      onChange={(val) => setField('vehicleType', val)}
                      options={VEHICLE_TYPES}
                      placeholder="Select vehicle type"
                      icon={<Truck size={20} />}
                    />
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Weight Capacity Needed (tonnes) <span className="text-[#E85D24]">*</span>
                    </Label>
                    <div className="relative">
                      <Weight
                        size={20}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1A2E1A]/40"
                      />
                      <Input
                        type="number"
                        min="0"
                        step="0.5"
                        placeholder="Minimum weight capacity required"
                        value={state.weightCapacity}
                        onChange={(e) => setField('weightCapacity', e.target.value)}
                        className="border border-[rgba(0,0,0,0.12)] bg-white pl-12 pr-4 py-[14px] text-base text-[#1A2E1A] placeholder:text-[#1A2E1A]/40 focus:border-[#E85D24] focus:shadow-[0_0_0_3px_rgba(232,93,36,0.1)] focus-visible:ring-0"
                        style={{ borderRadius: 0, height: 'auto' }}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Loading Equipment Needed
                    </Label>
                    <div className="flex flex-wrap gap-3">
                      {LOADING_EQUIPMENT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => toggleArray('loadingEquipment', opt.value)}
                          className="flex items-center gap-2 border px-4 py-2 text-sm transition-all"
                          style={{
                            borderColor: state.loadingEquipment.includes(opt.value)
                              ? '#E85D24'
                              : 'rgba(0,0,0,0.12)',
                            backgroundColor: state.loadingEquipment.includes(opt.value)
                              ? 'rgba(232,93,36,0.05)'
                              : '#FFFFFF',
                            color: state.loadingEquipment.includes(opt.value)
                              ? '#E85D24'
                              : '#1A2E1A',
                          }}
                        >
                          {opt.value === 'crane' && <Construction size={14} />}
                          {opt.value === 'forklift' && <Forklift size={14} />}
                          {opt.value === 'manual' && <Truck size={14} />}
                          {state.loadingEquipment.includes(opt.value) && <CheckIcon size={14} />}
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={fieldItemVariants}>
                    <Label className="mb-2 block text-sm font-medium text-[#1A2E1A]">
                      Insurance Required
                    </Label>
                    <button
                      type="button"
                      onClick={() => setField('insuranceRequired', !state.insuranceRequired)}
                      className="flex items-center gap-3 border bg-white px-4 py-[14px] text-left transition-all w-full"
                      style={{
                        borderColor: state.insuranceRequired
                          ? '#E85D24'
                          : 'rgba(0,0,0,0.12)',
                        boxShadow: state.insuranceRequired
                          ? '0 0 0 3px rgba(232,93,36,0.1)'
                          : 'none',
                      }}
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center transition-colors"
                        style={{
                          backgroundColor: state.insuranceRequired
                            ? '#E85D24'
                            : 'rgba(0,0,0,0.06)',
                        }}
                      >
                        <Shield
                          size={20}
                          style={{
                            color: state.insuranceRequired ? '#FFFFFF' : '#1A2E1A/40',
                          }}
                          className={state.insuranceRequired ? 'text-white' : 'text-[#1A2E1A]/40'}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#1A2E1A]">
                          Cargo Insurance
                        </p>
                        <p className="text-xs text-[#1A2E1A]/50">
                          Add insurance coverage for this load
                        </p>
                      </div>
                      <div
                        className="h-5 w-9 shrink-0 rounded-full transition-colors relative"
                        style={{
                          backgroundColor: state.insuranceRequired ? '#E85D24' : 'rgba(0,0,0,0.2)',
                        }}
                      >
                        <div
                          className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform"
                          style={{
                            transform: state.insuranceRequired
                              ? 'translateX(18px)'
                              : 'translateX(2px)',
                          }}
                        />
                      </div>
                    </button>
                  </motion.div>

                  {/* Navigation */}
                  <motion.div variants={fieldItemVariants} className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex items-center gap-2 text-sm font-medium text-[#1A2E1A] transition-colors hover:text-[#E85D24]"
                    >
                      <ChevronLeft size={16} />
                      Back
                    </button>
                    <Button
                      onClick={handleNext}
                      className="bg-[#E85D24] text-white hover:bg-[#D14E1A] uppercase text-sm font-medium tracking-[0.08em] transition-transform active:scale-[0.98]"
                      style={{ padding: '16px 28px', borderRadius: 0 }}
                    >
                      Next: Review
                      <ChevronRight size={16} className="ml-2" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}

              {/* ══════ Step 4: Review ══════ */}
              {currentStep === 4 && (
                <motion.div
                  variants={fieldContainerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-5"
                >
                  {/* Summary Card */}
                  <motion.div
                    variants={fieldItemVariants}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    className="border bg-white p-6 lg:p-8"
                    style={{ borderColor: 'rgba(0,0,0,0.08)' }}
                  >
                    {/* Route Section */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50"
                          style={{ fontSize: 12, lineHeight: 1.4, letterSpacing: '0.01em' }}
                        >
                          Route
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEdit(1)}
                          className="flex items-center gap-1 text-xs font-medium text-[#E85D24] hover:underline"
                        >
                          <Edit3 size={12} />
                          Edit
                        </button>
                      </div>
                      <p
                        className="font-medium text-[#1A2E1A]"
                        style={{
                          fontSize: 'clamp(20px, 2.5vw, 28px)',
                          lineHeight: 1.1,
                          letterSpacing: '-0.01em',
                          fontWeight: 500,
                        }}
                      >
                        {state.pickupLocation || '\u2014'}
                        <span className="mx-3 text-[#1A2E1A]/30">&rarr;</span>
                        {state.deliveryLocation || '\u2014'}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#1A2E1A]/60">
                        {state.pickupDate && (
                          <span>
                            Pickup: {state.pickupDate.toLocaleDateString('en-GB')}
                            {state.pickupTime && `, ${state.pickupTime}`}
                          </span>
                        )}
                        {state.deliveryDeadline && (
                          <span>
                            Deadline: {state.deliveryDeadline.toLocaleDateString('en-GB')}
                          </span>
                        )}
                      </div>
                      {state.pickupAddress && (
                        <p className="mt-1 text-sm text-[#1A2E1A]/60">
                          From: {state.pickupAddress}
                        </p>
                      )}
                    </div>

                    <div className="h-px w-full mb-6" style={{ backgroundColor: 'rgba(0,0,0,0.06)' }} />

                    {/* Cargo Section */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50"
                          style={{ fontSize: 12, lineHeight: 1.4, letterSpacing: '0.01em' }}
                        >
                          Cargo
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEdit(2)}
                          className="flex items-center gap-1 text-xs font-medium text-[#E85D24] hover:underline"
                        >
                          <Edit3 size={12} />
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-[#1A2E1A]/60">Type</span>
                          <span className="text-sm font-medium text-[#1A2E1A]">
                            {state.materialType || '\u2014'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-[#1A2E1A]/60">Weight</span>
                          <span className="text-sm font-medium text-[#1A2E1A]">
                            {state.weight ? `${state.weight} ${state.weightUnit}` : '\u2014'}
                          </span>
                        </div>
                        {state.quantity && (
                          <div className="flex justify-between">
                            <span className="text-sm text-[#1A2E1A]/60">Quantity</span>
                            <span className="text-sm font-medium text-[#1A2E1A]">
                              {state.quantity} pieces
                            </span>
                          </div>
                        )}
                        {state.specialRequirements.length > 0 && (
                          <div className="flex justify-between">
                            <span className="text-sm text-[#1A2E1A]/60">Special Requirements</span>
                            <span className="text-sm font-medium text-[#1A2E1A] text-right">
                              {state.specialRequirements.join(', ')}
                            </span>
                          </div>
                        )}
                        {state.specialInstructions && (
                          <div className="mt-2 text-sm text-[#1A2E1A]/60">
                            <span className="text-[#1A2E1A]/40">Instructions:</span>{' '}
                            {state.specialInstructions}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="h-px w-full mb-6" style={{ backgroundColor: 'rgba(0,0,0,0.06)' }} />

                    {/* Vehicle Section */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50"
                          style={{ fontSize: 12, lineHeight: 1.4, letterSpacing: '0.01em' }}
                        >
                          Vehicle
                        </span>
                        <button
                          type="button"
                          onClick={() => handleEdit(3)}
                          className="flex items-center gap-1 text-xs font-medium text-[#E85D24] hover:underline"
                        >
                          <Edit3 size={12} />
                          Edit
                        </button>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-[#1A2E1A]/60">Type</span>
                          <span className="text-sm font-medium text-[#1A2E1A]">
                            {state.vehicleType || '\u2014'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-[#1A2E1A]/60">Capacity</span>
                          <span className="text-sm font-medium text-[#1A2E1A]">
                            {state.weightCapacity ? `${state.weightCapacity} tonnes` : '\u2014'}
                          </span>
                        </div>
                        {state.loadingEquipment.length > 0 && (
                          <div className="flex justify-between">
                            <span className="text-sm text-[#1A2E1A]/60">Loading Equipment</span>
                            <span className="text-sm font-medium text-[#1A2E1A] capitalize">
                              {state.loadingEquipment.join(', ')}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-sm text-[#1A2E1A]/60">Insurance</span>
                          <span className="text-sm font-medium text-[#1A2E1A]">
                            {state.insuranceRequired ? 'Required' : 'Not required'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="h-px w-full mb-6" style={{ backgroundColor: 'rgba(0,0,0,0.06)' }} />

                    {/* Price Estimate */}
                    <div>
                      <span
                        className="text-xs font-medium uppercase tracking-wider text-[#1A2E1A]/50"
                        style={{ fontSize: 12, lineHeight: 1.4, letterSpacing: '0.01em' }}
                      >
                        Estimated Price Range
                      </span>
                      <p
                        className="mt-2 font-normal text-[#1A2E1A]"
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: 'clamp(18px, 2vw, 28px)',
                          lineHeight: 1.0,
                          letterSpacing: '0.02em',
                        }}
                      >
                        {estimatedPrice
                          ? `ZMW ${estimatedPrice.min.toLocaleString()} \u2014 ${estimatedPrice.max.toLocaleString()}`
                          : '\u2014'}
                      </p>
                      <p className="mt-2 text-xs text-[#1A2E1A]/40">
                        Final price depends on haulier bids and market conditions
                      </p>
                    </div>
                  </motion.div>

                  {/* Terms Checkbox */}
                  <motion.div variants={fieldItemVariants}>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        checked={state.termsAccepted}
                        onCheckedChange={(checked) =>
                          setField('termsAccepted', checked === true)
                        }
                        className="mt-0.5 border-[rgba(0,0,0,0.2)] data-[state=checked]:bg-[#E85D24] data-[state=checked]:border-[#E85D24]"
                      />
                      <Label htmlFor="terms" className="text-sm text-[#1A2E1A]/70 cursor-pointer">
                        I agree to Zikuyamo&apos;s{' '}
                        <span className="text-[#E85D24] underline cursor-pointer">
                          Terms of Service
                        </span>{' '}
                        and confirm this load posting is accurate.
                      </Label>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div variants={fieldItemVariants}>
                    <Button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full bg-[#E85D24] text-white hover:bg-[#D14E1A] uppercase text-sm font-medium tracking-[0.08em] transition-transform active:scale-[0.98] disabled:opacity-70"
                      style={{ padding: '20px 48px', borderRadius: 0, fontSize: 16 }}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 size={18} className="animate-spin" />
                          Posting Load...
                        </span>
                      ) : (
                        'Post Load'
                      )}
                    </Button>
                    <p
                      className="mt-4 text-center text-[#1A2E1A]/50"
                      style={{ fontSize: 14, lineHeight: 1.4 }}
                    >
                      Your load will be visible to verified hauliers immediately.
                    </p>
                  </motion.div>

                  {/* Back Navigation */}
                  <motion.div variants={fieldItemVariants} className="pt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex items-center gap-2 text-sm font-medium text-[#1A2E1A] transition-colors hover:text-[#E85D24]"
                    >
                      <ChevronLeft size={16} />
                      Back to Vehicle
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      )}
    </div>
  );
}

/* ─── Inline icon components ─── */

function CheckIcon({ size, style, className }: { size: number; style?: React.CSSProperties; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function AlertCircleIcon({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}
