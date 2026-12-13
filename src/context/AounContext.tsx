import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import i18n, { applyDocumentDirection } from '../i18n';
import {
  localizeDonation,
  localizeGathering,
  localizeParticipationRequest,
  localizePickupRequest,
} from '../data/localizedData';
import { INITIAL_DONATIONS, INITIAL_PICKUP_REQUESTS } from '../data/mockDonations';
import { INITIAL_GATHERINGS, INITIAL_PARTICIPATION_REQUESTS } from '../data/mockGatherings';
import { DEMO_USERS_BY_ROLE } from '../data/mockUsers';
import type {
  FoodDonation,
  IftarGathering,
  Language,
  ParticipationRequest,
  ParticipationStatus,
  PickupRequest,
  PickupRequestStatus,
  ToastNotification,
  User,
  UserRole,
} from '../types';

const STORAGE_KEY = 'aoun_platform_demo_state_v5';

interface PersistedState {
  language: Language;
  currentUser: User | null;
  donations: FoodDonation[];
  pickupRequests: PickupRequest[];
  gatherings: IftarGathering[];
  participationRequests: ParticipationRequest[];
  savedDonationIds: string[];
  savedGatheringIds: string[];
}

export interface AounContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentUser: User | null;
  isAuthenticated: boolean;
  signInAsRole: (
    role: UserRole,
    overrides?: Partial<Pick<User, 'name' | 'email' | 'organization' | 'city'>>
  ) => void;
  switchDemoRole: (role: UserRole) => void;
  updateUserProfile: (updates: Partial<User>) => void;
  signOut: () => void;

  // Food Rescue (Initiative 1)
  donations: FoodDonation[];
  pickupRequests: PickupRequest[];
  savedDonationIds: string[];
  createDonation: (
    payload: Omit<
      FoodDonation,
      'id' | 'createdAt' | 'status' | 'donorVerified' | 'distanceKm' | 'coordinates'
    >
  ) => FoodDonation;
  requestPickup: (payload: {
    donationId: string;
    requesterName: string;
    requesterRole: 'Charity / Organization' | 'Volunteer';
    estimatedArrival: string;
    recipientCount: string;
    notes: string;
  }) => PickupRequest | null;
  updatePickupRequestStatus: (requestId: string, status: PickupRequestStatus) => void;
  toggleSaveDonation: (donationId: string) => void;

  // Don't Iftar Alone (Initiative 2)
  gatherings: IftarGathering[];
  participationRequests: ParticipationRequest[];
  savedGatheringIds: string[];
  createGathering: (
    payload: Omit<
      IftarGathering,
      'id' | 'createdAt' | 'hostVerified' | 'distanceKm' | 'coordinates' | 'availableSeats'
    >
  ) => IftarGathering;
  requestJoinGathering: (payload: {
    gatheringId: string;
    guestName: string;
    seatsRequested: number;
    message: string;
  }) => ParticipationRequest | null;
  updateParticipationStatus: (requestId: string, status: ParticipationStatus) => boolean;
  toggleSaveGathering: (gatheringId: string) => void;

  // Notifications & utilities
  toasts: ToastNotification[];
  notify: (toast: Omit<ToastNotification, 'id'>) => void;
  dismissToast: (id: string) => void;
  resetDemoState: () => void;
}

export const AounContext = createContext<AounContextValue | null>(null);

function loadInitialState(): PersistedState {
  const initialLang: Language = i18n.language?.startsWith('ar') ? 'ar' : 'en';
  const defaults: PersistedState = {
    language: initialLang,
    currentUser: DEMO_USERS_BY_ROLE.individual,
    donations: INITIAL_DONATIONS,
    pickupRequests: INITIAL_PICKUP_REQUESTS,
    gatherings: INITIAL_GATHERINGS,
    participationRequests: INITIAL_PARTICIPATION_REQUESTS,
    savedDonationIds: ['don-101', 'don-102'],
    savedGatheringIds: ['ift-201', 'ift-202'],
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      language: parsed.language === 'ar' ? 'ar' : 'en',
      currentUser: parsed.currentUser !== undefined ? parsed.currentUser : defaults.currentUser,
      donations:
        Array.isArray(parsed.donations) && parsed.donations.length > 0
          ? parsed.donations
          : defaults.donations,
      pickupRequests: Array.isArray(parsed.pickupRequests)
        ? parsed.pickupRequests
        : defaults.pickupRequests,
      gatherings:
        Array.isArray(parsed.gatherings) && parsed.gatherings.length > 0
          ? parsed.gatherings
          : defaults.gatherings,
      participationRequests: Array.isArray(parsed.participationRequests)
        ? parsed.participationRequests
        : defaults.participationRequests,
      savedDonationIds: Array.isArray(parsed.savedDonationIds)
        ? parsed.savedDonationIds
        : defaults.savedDonationIds,
      savedGatheringIds: Array.isArray(parsed.savedGatheringIds)
        ? parsed.savedGatheringIds
        : defaults.savedGatheringIds,
    };
  } catch {
    return defaults;
  }
}

export const AounProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    if (i18n.language !== state.language) {
      i18n.changeLanguage(state.language);
    }
    applyDocumentDirection(state.language);
  }, [state.language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (toast: Omit<ToastNotification, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const isAr = state.language === 'ar';

  const signInAsRole = useCallback(
    (
      role: UserRole,
      overrides?: Partial<Pick<User, 'name' | 'email' | 'organization' | 'city'>>
    ) => {
      const base = DEMO_USERS_BY_ROLE[role];
      const name = overrides?.name?.trim() || base.name;
      const initials = name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      const nextUser: User = {
        ...base,
        ...overrides,
        name,
        email: overrides?.email?.trim() || base.email,
        organization: overrides?.organization?.trim() || base.organization,
        city: overrides?.city?.trim() || base.city,
        avatarInitials: initials || base.avatarInitials,
      };
      setState((prev) => ({ ...prev, currentUser: nextUser }));
      notify({
        type: 'success',
        title: isAr ? `تم الدخول التجريبي باسم ${nextUser.name}` : `Signed in as ${nextUser.name}`,
        message: isAr
          ? 'جلسة تجريبية محلية فقط دون مصادقة خادم.'
          : 'Local demo session active. No real authentication backend is used.',
      });
    },
    [notify, isAr]
  );

  const switchDemoRole = useCallback(
    (role: UserRole) => {
      const nextUser = DEMO_USERS_BY_ROLE[role];
      setState((prev) => ({ ...prev, currentUser: nextUser }));
      notify({
        type: 'info',
        title: isAr
          ? `تم التبديل إلى الحساب التجريبي: ${nextUser.name}`
          : `Switched demo account to ${nextUser.name}`,
      });
    },
    [notify, isAr]
  );

  const updateUserProfile = useCallback(
    (updates: Partial<User>) => {
      setState((prev) => {
        if (!prev.currentUser) return prev;
        const nextName = updates.name?.trim() || prev.currentUser.name;
        const initials = nextName
          .split(' ')
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        return {
          ...prev,
          currentUser: {
            ...prev.currentUser,
            ...updates,
            name: nextName,
            avatarInitials: initials || prev.currentUser.avatarInitials,
          },
        };
      });
      notify({
        type: 'success',
        title: isAr ? 'تم حفظ تعديلات الملف الشخصي' : 'Profile updated',
        message: isAr ? 'تم الحفظ محلياً في المتصفح.' : 'Saved locally in your browser.',
      });
    },
    [notify, isAr]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, currentUser: null }));
    notify({
      type: 'info',
      title: isAr ? 'تم تسجيل الخروج' : 'Signed out',
      message: isAr
        ? 'يمكنك الدخول مجدداً بأي حساب تجريبي.'
        : 'You can sign back in with any demo account.',
    });
  }, [notify, isAr]);

  const createDonation: AounContextValue['createDonation'] = useCallback(
    (payload) => {
      const newDonation: FoodDonation = {
        ...payload,
        id: `don-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString(),
        status: 'available',
        donorVerified: true,
        distanceKm: Number((1.1 + Math.random() * 3.8).toFixed(1)),
        coordinates: [
          30.044 + (Math.random() - 0.5) * 0.06,
          31.235 + (Math.random() - 0.5) * 0.06,
        ],
        donorId: state.currentUser?.id,
      };
      setState((prev) => ({
        ...prev,
        donations: [newDonation, ...prev.donations],
      }));
      notify({
        type: 'success',
        title: isAr ? 'تم نشر تبرع الطعام' : 'Surplus food listing published',
        message: isAr
          ? `أصبح "${newDonation.title}" متاحاً للاستلام المجاني.`
          : `"${newDonation.title}" is now listed for free pickup.`,
      });
      return newDonation;
    },
    [notify, state.currentUser?.id, isAr]
  );

  const requestPickup: AounContextValue['requestPickup'] = useCallback(
    ({ donationId, requesterName, requesterRole, estimatedArrival, recipientCount, notes }) => {
      const target = state.donations.find((d) => d.id === donationId);
      if (!target) {
        notify({
          type: 'error',
          title: isAr ? 'تعذر العثور على التبرع' : 'Donation not found',
        });
        return null;
      }

      if (target.status !== 'available') {
        notify({
          type: 'warning',
          title: isAr
            ? 'هذا التبرع غير متاح حالياً لطلب استلام جديد'
            : 'This donation is no longer available for pickup',
        });
        return null;
      }

      const trimmedName = requesterName.trim();
      const trimmedEta = estimatedArrival.trim();
      if (!trimmedName || !trimmedEta) {
        notify({
          type: 'error',
          title: isAr ? 'يرجى استكمال اسم المنسّق وموعد الوصول' : 'Enter requester name and arrival time',
        });
        return null;
      }

      const newRequest: PickupRequest = {
        id: `pkr-${Date.now().toString().slice(-4)}`,
        donationId: target.id,
        donationTitle: target.title,
        donorName: target.donorName,
        requesterName: trimmedName,
        requesterRole,
        pickupWindow: target.pickupWindow,
        location: `${target.area}, ${target.city}`,
        estimatedArrival: trimmedEta,
        recipientCount: recipientCount.trim() || (isAr ? 'أسر الحي' : 'Local households'),
        notes: notes.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        donations: prev.donations.map((d) =>
          d.id === donationId ? { ...d, status: 'reserved' } : d
        ),
        pickupRequests: [newRequest, ...prev.pickupRequests],
      }));

      notify({
        type: 'success',
        title: isAr ? 'تم إرسال طلب الاستلام' : 'Pickup request submitted',
        message: isAr
          ? `تم إشعار ${target.donorName} بموعد الوصول (${trimmedEta}).`
          : `${target.donorName} has been notified for your ${trimmedEta} arrival.`,
      });
      return newRequest;
    },
    [notify, state.donations, isAr]
  );

  const updatePickupRequestStatus = useCallback(
    (requestId: string, status: PickupRequestStatus) => {
      const targetReq = state.pickupRequests.find((r) => r.id === requestId);
      if (!targetReq) return;

      if (targetReq.status === 'completed' && status !== 'completed') {
        notify({
          type: 'warning',
          title: isAr
            ? 'لا يمكن تعديل طلب استلام مكتمل'
            : 'Completed pickups cannot be reverted',
        });
        return;
      }

      setState((prev) => {
        const req = prev.pickupRequests.find((r) => r.id === requestId);
        if (!req) return prev;

        // If confirming a request, automatically decline other pending requests for the same donation
        const updatedRequests = prev.pickupRequests.map((r) => {
          if (r.id === requestId) return { ...r, status };
          if (
            (status === 'confirmed' || status === 'completed') &&
            r.donationId === req.donationId &&
            r.status === 'pending'
          ) {
            return { ...r, status: 'declined' as const };
          }
          return r;
        });

        const hasOtherActiveForDonation = updatedRequests.some(
          (r) =>
            r.donationId === req.donationId &&
            r.id !== requestId &&
            (r.status === 'pending' || r.status === 'confirmed')
        );

        const updatedDonations = prev.donations.map((d) => {
          if (d.id !== req.donationId) return d;
          if (status === 'completed') return { ...d, status: 'picked_up' as const };
          if (status === 'declined') {
            return {
              ...d,
              status: hasOtherActiveForDonation ? ('reserved' as const) : ('available' as const),
            };
          }
          return { ...d, status: 'reserved' as const };
        });

        return {
          ...prev,
          pickupRequests: updatedRequests,
          donations: updatedDonations,
        };
      });

      notify({
        type: status === 'completed' || status === 'confirmed' ? 'success' : 'info',
        title: isAr ? 'تم تحديث حالة طلب الاستلام' : `Pickup request marked ${status}`,
      });
    },
    [notify, state.pickupRequests, isAr]
  );

  const toggleSaveDonation = useCallback((donationId: string) => {
    setState((prev) => {
      const exists = prev.savedDonationIds.includes(donationId);
      const savedDonationIds = exists
        ? prev.savedDonationIds.filter((id) => id !== donationId)
        : [donationId, ...prev.savedDonationIds];
      return { ...prev, savedDonationIds };
    });
  }, []);

  const createGathering: AounContextValue['createGathering'] = useCallback(
    (payload) => {
      const safeSeats = Math.max(1, Math.min(200, Math.round(payload.totalSeats)));
      const newGathering: IftarGathering = {
        ...payload,
        totalSeats: safeSeats,
        id: `ift-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString(),
        hostVerified: true,
        availableSeats: safeSeats,
        distanceKm: Number((1.2 + Math.random() * 3.5).toFixed(1)),
        coordinates: [
          30.052 + (Math.random() - 0.5) * 0.06,
          31.24 + (Math.random() - 0.5) * 0.06,
        ],
        hostId: state.currentUser?.id,
      };
      setState((prev) => ({
        ...prev,
        gatherings: [newGathering, ...prev.gatherings],
      }));
      notify({
        type: 'success',
        title: isAr ? 'تم نشر مائدة الإفطار' : 'Iftar gathering published',
        message: isAr
          ? `أصبحت "${newGathering.title}" مفتوحة لطلبات المقاعد.`
          : `"${newGathering.title}" is now open for seat requests.`,
      });
      return newGathering;
    },
    [notify, state.currentUser?.id, isAr]
  );

  const requestJoinGathering: AounContextValue['requestJoinGathering'] = useCallback(
    ({ gatheringId, guestName, seatsRequested, message }) => {
      const target = state.gatherings.find((g) => g.id === gatheringId);
      if (!target) {
        notify({
          type: 'error',
          title: isAr ? 'تعذر العثور على مائدة الإفطار' : 'Gathering not found',
        });
        return null;
      }

      const trimmedGuest = guestName.trim();
      if (!trimmedGuest) {
        notify({
          type: 'error',
          title: isAr ? 'يرجى إدخال اسمك قبل إرسال الطلب' : 'Please enter your name',
        });
        return null;
      }

      if (seatsRequested < 1 || seatsRequested > target.availableSeats) {
        notify({
          type: 'warning',
          title: isAr
            ? 'عدد المقاعد المطلوب غير متاح حالياً'
            : 'Requested seats exceed current availability',
        });
        return null;
      }

      const duplicate = state.participationRequests.find(
        (r) =>
          r.gatheringId === gatheringId &&
          r.guestName.trim().toLowerCase() === trimmedGuest.toLowerCase() &&
          (r.status === 'pending' || r.status === 'accepted')
      );
      if (duplicate) {
        notify({
          type: 'warning',
          title: isAr
            ? 'يوجد طلب مشاركة نشط بالفعل لهذه المائدة'
            : 'You already have an active request for this gathering',
        });
        return null;
      }

      const newRequest: ParticipationRequest = {
        id: `par-${Date.now().toString().slice(-4)}`,
        gatheringId: target.id,
        gatheringTitle: target.title,
        hostName: target.hostName,
        guestName: trimmedGuest,
        date: target.date,
        iftarTime: target.iftarTime,
        location: `${target.area}, ${target.city}`,
        seatsRequested,
        message: message.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        participationRequests: [newRequest, ...prev.participationRequests],
      }));

      notify({
        type: 'success',
        title: isAr ? 'تم إرسال طلب المقعد' : 'Iftar seat request sent',
        message: isAr
          ? 'سيراجع المضيف طلبك ويشارك تفاصيل الوصول بعد الموافقة.'
          : 'The host will review your request and share arrival details after approval.',
      });
      return newRequest;
    },
    [notify, state.gatherings, state.participationRequests, isAr]
  );

  const updateParticipationStatus = useCallback(
    (requestId: string, status: ParticipationStatus): boolean => {
      const existing = state.participationRequests.find((r) => r.id === requestId);
      if (!existing) return false;

      if (existing.status === status) return true;

      const targetGathering = state.gatherings.find((g) => g.id === existing.gatheringId);
      if (!targetGathering) return false;

      // Guard against overbooking when moving to accepted
      if (existing.status !== 'accepted' && status === 'accepted') {
        if (targetGathering.availableSeats < existing.seatsRequested) {
          notify({
            type: 'error',
            title: isAr
              ? 'لا توجد مقاعد كافية لقبول هذا الطلب'
              : 'Not enough open seats to accept this request',
            message: isAr
              ? `المتاح حالياً: ${targetGathering.availableSeats} مقعد فقط.`
              : `Only ${targetGathering.availableSeats} seat(s) currently remain.`,
          });
          return false;
        }
      }

      const seatDelta =
        existing.status !== 'accepted' && status === 'accepted'
          ? -existing.seatsRequested
          : existing.status === 'accepted' && status !== 'accepted'
            ? existing.seatsRequested
            : 0;

      setState((prev) => ({
        ...prev,
        participationRequests: prev.participationRequests.map((r) =>
          r.id === requestId ? { ...r, status } : r
        ),
        gatherings:
          seatDelta === 0
            ? prev.gatherings
            : prev.gatherings.map((g) =>
                g.id === existing.gatheringId
                  ? {
                      ...g,
                      availableSeats: Math.max(
                        0,
                        Math.min(g.totalSeats, g.availableSeats + seatDelta)
                      ),
                    }
                  : g
              ),
      }));

      notify({
        type: status === 'accepted' ? 'success' : 'info',
        title:
          status === 'accepted'
            ? isAr
              ? 'تم قبول المقعد وتحديث المقاعد المتاحة'
              : 'Seat accepted and availability updated'
            : isAr
              ? 'تم تحديث حالة طلب المشاركة'
              : `Participation request marked ${status}`,
      });
      return true;
    },
    [notify, state.gatherings, state.participationRequests, isAr]
  );

  const toggleSaveGathering = useCallback((gatheringId: string) => {
    setState((prev) => {
      const exists = prev.savedGatheringIds.includes(gatheringId);
      const savedGatheringIds = exists
        ? prev.savedGatheringIds.filter((id) => id !== gatheringId)
        : [gatheringId, ...prev.savedGatheringIds];
      return { ...prev, savedGatheringIds };
    });
  }, []);

  const resetDemoState = useCallback(() => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState((prev) => ({
      language: prev.language,
      currentUser: DEMO_USERS_BY_ROLE.individual,
      donations: INITIAL_DONATIONS,
      pickupRequests: INITIAL_PICKUP_REQUESTS,
      gatherings: INITIAL_GATHERINGS,
      participationRequests: INITIAL_PARTICIPATION_REQUESTS,
      savedDonationIds: ['don-101', 'don-102'],
      savedGatheringIds: ['ift-201', 'ift-202'],
    }));
    notify({
      type: 'info',
      title: isAr ? 'تمت إعادة ضبط البيانات التجريبية' : 'Demo data reset',
    });
  }, [notify, isAr]);

  const localizedDonations = useMemo(
    () => state.donations.map((d) => localizeDonation(d, state.language)),
    [state.donations, state.language]
  );

  const localizedGatherings = useMemo(
    () => state.gatherings.map((g) => localizeGathering(g, state.language)),
    [state.gatherings, state.language]
  );

  const localizedPickups = useMemo(
    () => state.pickupRequests.map((p) => localizePickupRequest(p, state.language)),
    [state.pickupRequests, state.language]
  );

  const localizedParticipations = useMemo(
    () => state.participationRequests.map((r) => localizeParticipationRequest(r, state.language)),
    [state.participationRequests, state.language]
  );

  return (
    <AounContext.Provider
      value={{
        language: state.language,
        setLanguage,
        currentUser: state.currentUser,
        isAuthenticated: Boolean(state.currentUser),
        signInAsRole,
        switchDemoRole,
        updateUserProfile,
        signOut,
        donations: localizedDonations,
        pickupRequests: localizedPickups,
        savedDonationIds: state.savedDonationIds,
        createDonation,
        requestPickup,
        updatePickupRequestStatus,
        toggleSaveDonation,
        gatherings: localizedGatherings,
        participationRequests: localizedParticipations,
        savedGatheringIds: state.savedGatheringIds,
        createGathering,
        requestJoinGathering,
        updateParticipationStatus,
        toggleSaveGathering,
        toasts,
        notify,
        dismissToast,
        resetDemoState,
      }}
    >
      {children}
    </AounContext.Provider>
  );
};
