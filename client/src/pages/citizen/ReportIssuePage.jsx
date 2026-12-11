import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useGeolocation } from '../../hooks/useGeolocation';
import { useOfflineQueue } from '../../hooks/useOfflineQueue';
import { saveReportOffline } from '../../utils/offlineQueue';
import { issueApi } from '../../api/issueApi';
import { ISSUE_CATEGORIES, CITY_WARDS, findCategory } from '../../utils/constants';

// Modular 4-Step Wizard Components
import { ReportProgress } from '../../components/reporting/ReportProgress';
import { CategorySelector } from '../../components/reporting/CategorySelector';
import { LocationSelector } from '../../components/reporting/LocationSelector';
import { IssueImageUploader } from '../../components/reporting/IssueImageUploader';
import { IssueDescription } from '../../components/reporting/IssueDescription';
import { ComplaintReview } from '../../components/reporting/ComplaintReview';
import { SubmissionSuccess } from '../../components/reporting/SubmissionSuccess';
import { SimilarIssuesCard } from '../../components/issues/SimilarIssuesCard';

import {
  ArrowRight,
  ArrowLeft,
  Send,
  Loader2,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import toast from 'react-hot-toast';

const REPORTING_STEPS = [
  { id: 'category', title: '1. Select Category', shortTitle: 'Category' },
  { id: 'location', title: '2. Problem Location', shortTitle: 'Location' },
  { id: 'details', title: '3. Problem Details', shortTitle: 'Details' },
  { id: 'review', title: '4. Review & Submit', shortTitle: 'Review' }
];

export function ReportIssuePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isOnline } = useOfflineQueue();

  // Desktop check (>= 768px)
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= 768;
  });

  useEffect(() => {
    const checkDevice = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Geolocation hook
  const {
    lat: geoLat,
    lng: geoLng,
    address: geoAddress,
    loading: geoLoading,
    error: gpsError,
    detectLocation,
    setManualCoordinates
  } = useGeolocation();

  // 4-Step Wizard Navigation State
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1: Category State
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0].id);
  const [subcategory, setSubcategory] = useState(ISSUE_CATEGORIES[0].subcategories[0]);
  const [customOtherText, setCustomOtherText] = useState('');

  // Step 2: Location State
  const [lat, setLat] = useState(geoLat || 30.8926);
  const [lng, setLng] = useState(geoLng || 75.8362);
  const [address, setAddress] = useState(geoAddress || 'Model Town, Ludhiana, Punjab');
  const [ward, setWard] = useState(CITY_WARDS[0]);
  const [panchayat, setPanchayat] = useState('Baddowal Grama Panchayat');
  const [street, setStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [locationInstructions, setLocationInstructions] = useState('');

  // Step 3: Details State
  const [photos, setPhotos] = useState([]);
  const [description, setDescription] = useState('');
  const [additionalLandmark, setAdditionalLandmark] = useState('');
  const [additionalInstructions, setAdditionalInstructions] = useState('');

  // Step 4: Review State
  const [confirmedCheck, setConfirmedCheck] = useState(false);

  // Duplicate Check State
  const [similarIssues, setSimilarIssues] = useState([]);
  const [duplicateDismissed, setDuplicateDismissed] = useState(false);

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  // Sync GPS updates to form state
  useEffect(() => {
    if (geoLat && geoLng && (!lat || lat === 30.8926)) {
      setLat(geoLat);
      setLng(geoLng);
      if (geoAddress) setAddress(geoAddress);
    }
  }, [geoLat, geoLng, geoAddress, lat]);

  // Proximity duplicate check when category or location changes
  useEffect(() => {
    if (category && lat && lng && !duplicateDismissed) {
      issueApi.findNearbySimilar(category, lat, lng).then((similar) => {
        setSimilarIssues(similar || []);
      });
    }
  }, [category, lat, lng, duplicateDismissed]);

  const handleLocationChange = (newLat, newLng) => {
    setLat(newLat);
    setLng(newLng);
    setManualCoordinates(newLat, newLng);
  };

  const handleAddPhoto = (dataUrl) => {
    if (photos.length < 3) {
      setPhotos((prev) => [...prev, dataUrl]);
    }
  };

  const handleRemovePhoto = (index) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleReplacePhoto = (index, newDataUrl) => {
    setPhotos((prev) => {
      const copy = [...prev];
      copy[index] = newDataUrl;
      return copy;
    });
  };

  // Upvote existing duplicate issue
  const handleConfirmExisting = async (existingIssue) => {
    try {
      await issueApi.confirmIssue(existingIssue.id);
      toast.success(`Upvoted #${existingIssue.id}. Municipality alerted with priority boost!`);
      navigate('/citizen/reports');
    } catch {
      toast.error('Could not confirm issue.');
    }
  };

  // Step Validation & Navigation
  const validateStep = (stepNumber) => {
    if (stepNumber === 1) {
      if (!category) {
        toast.error('Please select an issue category.');
        return false;
      }
      if (category === 'Other' && (!customOtherText || customOtherText.trim().length < 3)) {
        toast.error('Please specify a title for the custom issue.');
        return false;
      }
      return true;
    }

    if (stepNumber === 2) {
      if (!address || (!lat && !street)) {
        toast.error('Please select or enter a valid problem location.');
        return false;
      }
      return true;
    }

    if (stepNumber === 3) {
      if (!photos || photos.length === 0) {
        toast.error('Please attach at least one photograph of the problem.');
        return false;
      }
      if (!description || description.trim().length < 20) {
        toast.error(`Please provide a problem description (minimum 20 characters, currently ${description?.trim().length || 0}).`);
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep((prev) => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleJumpToStep = (stepNumber) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset form to file another report
  const handleResetWizard = () => {
    setSubmittedTicket(null);
    setCurrentStep(1);
    setCategory(ISSUE_CATEGORIES[0].id);
    setSubcategory(ISSUE_CATEGORIES[0].subcategories[0]);
    setCustomOtherText('');
    setPhotos([]);
    setDescription('');
    setAdditionalLandmark('');
    setAdditionalInstructions('');
    setConfirmedCheck(false);
  };

  // Submit Complaint Handler
  const handleSubmitReport = async () => {
    // Validate all 4 steps
    for (let s = 1; s <= 3; s++) {
      if (!validateStep(s)) {
        setCurrentStep(s);
        return;
      }
    }

    if (!confirmedCheck) {
      toast.error('Please confirm the accuracy of your complaint before submitting.');
      return;
    }

    setSubmitting(true);

    const reportData = {
      category,
      subcategory,
      customOtherText: category === 'Other' ? customOtherText.trim() : '',
      description: description.trim(),
      photos,
      photoUrl: photos[0],
      additionalPhotos: photos.slice(1),
      address: address || geoAddress || 'Model Town, Ludhiana',
      ward: ward || 'Ward 12 - Model Town Market',
      panchayat: panchayat || 'Baddowal Grama Panchayat',
      street: street.trim(),
      landmark: (landmark || additionalLandmark).trim(),
      locationInstructions: (locationInstructions || additionalInstructions).trim(),
      lat: lat || geoLat || 30.8926,
      lng: lng || geoLng || 75.8362,
      aiConfidence: 0.95,
      aiPriority: category === 'Road/Pothole' || category === 'Waterlogging' ? 'HIGH' : 'MEDIUM'
    };

    try {
      if (!isOnline) {
        const offlineSaved = await saveReportOffline(reportData);
        toast.success('Offline mode: Complaint saved locally. Will sync when online.');
        setSubmittedTicket({
          id: offlineSaved.tempId || `FIX-OFFLINE-${Date.now().toString().slice(-4)}`,
          ...reportData,
          status: 'PENDING',
          isOffline: true,
          reportedAt: new Date().toISOString()
        });
      } else {
        const created = await issueApi.createIssue(reportData);
        toast.success(`Complaint #${created.id} submitted & routed successfully!`);
        setSubmittedTicket(created);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to submit complaint. Please retry.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // Render Confirmation / Success Screen once submitted
  if (submittedTicket) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-4 sm:py-8">
        <SubmissionSuccess
          ticket={submittedTicket}
          onResetWizard={handleResetWizard}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-1.5 sm:px-6 lg:px-8 py-3 sm:py-8 space-y-4 sm:space-y-6 overflow-x-hidden min-w-0">
      {/* 1. Header with Breadcrumb Link */}
      <div className="flex items-center justify-between px-1">
        <Link
          to="/citizen/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Dashboard</span>
        </Link>

        <span className="text-[10px] sm:text-[11px] font-bold text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/60 px-2.5 py-1 rounded-full border border-primary-200 dark:border-primary-800">
          Smart Grievance Wizard
        </span>
      </div>

      {/* 2. Responsive Step Progress Bar */}
      <ReportProgress
        steps={REPORTING_STEPS}
        currentStep={currentStep}
        onStepClick={handleJumpToStep}
      />

      {/* 3. Proximity Duplicate Warning (Step 1 and 2) */}
      {currentStep <= 2 && similarIssues.length > 0 && !duplicateDismissed && (
        <SimilarIssuesCard
          similarIssues={similarIssues}
          onConfirmExisting={handleConfirmExisting}
          onIgnoreAndProceed={() => setDuplicateDismissed(true)}
        />
      )}

      {/* 4. Active Step Content Container */}
      <div className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 shadow-card">
        {currentStep === 1 && (
          <CategorySelector
            selectedCategory={category}
            onSelectCategory={setCategory}
            selectedSubcategory={subcategory}
            onSelectSubcategory={setSubcategory}
            customOtherText={customOtherText}
            onChangeCustomOtherText={setCustomOtherText}
          />
        )}

        {currentStep === 2 && (
          <LocationSelector
            lat={lat}
            lng={lng}
            address={address}
            ward={ward}
            panchayat={panchayat}
            street={street}
            landmark={landmark}
            locationInstructions={locationInstructions}
            onLocationChange={handleLocationChange}
            onAddressChange={setAddress}
            onWardChange={setWard}
            onPanchayatChange={setPanchayat}
            onStreetChange={setStreet}
            onLandmarkChange={setLandmark}
            onInstructionsChange={setLocationInstructions}
            geoLoading={geoLoading}
            detectLocation={detectLocation}
            gpsError={gpsError}
          />
        )}

        {currentStep === 3 && (
          <div className="space-y-8">
            <div className="space-y-1.5">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight font-heading">
                Tell us more about the problem
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Add clear photographs of the hazard and explain how it affects the community.
              </p>
            </div>

            {/* Mandatory Photograph Upload */}
            <IssueImageUploader
              photos={photos}
              onAddPhoto={handleAddPhoto}
              onRemovePhoto={handleRemovePhoto}
              onReplacePhoto={handleReplacePhoto}
              isDesktop={isDesktop}
            />

            {/* Mandatory Description & Optional Fields */}
            <IssueDescription
              description={description}
              onChangeDescription={setDescription}
              additionalLandmark={additionalLandmark}
              onChangeLandmark={setAdditionalLandmark}
              additionalInstructions={additionalInstructions}
              onChangeInstructions={setAdditionalInstructions}
            />
          </div>
        )}

        {currentStep === 4 && (
          <ComplaintReview
            category={category}
            subcategory={subcategory}
            customOtherText={customOtherText}
            description={description}
            photos={photos}
            address={address}
            panchayat={panchayat}
            ward={ward}
            lat={lat}
            lng={lng}
            user={user}
            confirmedCheck={confirmedCheck}
            onToggleConfirm={setConfirmedCheck}
            onJumpToStep={handleJumpToStep}
          />
        )}

        {/* 5. Navigation Buttons Footer */}
        <div className="pt-5 sm:pt-8 mt-5 sm:mt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="w-full sm:w-auto min-h-[46px] px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="w-full sm:w-auto min-h-[46px] px-7 py-2.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting || !confirmedCheck}
              onClick={handleSubmitReport}
              className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-black text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Complaint...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Complaint</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
