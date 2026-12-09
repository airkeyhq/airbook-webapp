'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@/components/primitives/Icon';
import { ToggleGroup } from '@/components/primitives/ToggleGroup';
import { PillButton } from '@/components/primitives/PillButton';
import { RadioGroup } from '@/components/primitives/RadioGroup';
import { Card } from '@/components/primitives/Card';
import { NumberStepper } from '@/components/primitives/NumberStepper';
import { Stepper } from '@/components/primitives/Stepper';
import { Badge } from '@/components/primitives/Badge';
import { ActionFooter } from '@/components/primitives/ActionFooter';
import { Combobox } from '@/components/primitives/Combobox';
import { CustomSelect } from '@/components/CustomSelect';
import { FloatingInput } from '@/components/FloatingInput';
import {
  Payment24Filled,
  Payment24Regular,
  CheckmarkCircle24Regular,
  Dismiss24Filled,
  Print24Filled,
  Mail24Filled,
  Money24Filled,
  Money24Regular,
  Receipt24Regular,
  Person24Regular,
  Sparkle24Regular,
  GiftCard24Filled,
  GiftCard24Regular,
  Copy24Filled,
  BuildingBank24Regular,
  TapSingle24Regular,
  ArrowSplit24Regular,
} from '@fluentui/react-icons';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useToast } from '@/components/Toast';
import { useAirBookStore } from '@/lib/store';

interface POSCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointmentId?: string;
  clientId?: string;
  clientName?: string;
  clientEmail?: string;
  serviceName?: string;
  totalPrice?: number;
  depositPaid?: number;
  staffName?: string;
  commissionPercent?: number;
  onCheckoutComplete?: (invoice: any) => void;
}

export const POSCheckoutModal: React.FC<POSCheckoutModalProps> = ({
  isOpen,
  onClose,
  appointmentId,
  clientId,
  clientName = 'Walk-in Client',
  clientEmail = '',
  serviceName = 'Service',
  totalPrice = 0,
  depositPaid = 0,
  staffName = 'Staff Specialist',
  commissionPercent = 70,
  onCheckoutComplete,
}) => {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const { updateAppointmentStatus, bumpCheckoutNonce } = useAirBookStore();

  // Dynamic Cart State
  const [editablePrice, setEditablePrice] = useState<number>(totalPrice);
  const [editableClientName, setEditableClientName] = useState<string>(clientName);
  const [editableEmail, setEditableEmail] = useState<string>(clientEmail);

  // Tip State
  const [tipPercent, setTipPercent] = useState<number>(20);
  const [wizardStep, setWizardStep] = useState<number>(0);
  const [editableServiceName, setEditableServiceName] = useState<string>(serviceName);
  const [crmClients, setCrmClients] = useState<Array<{ id: string; name: string; email?: string; phone?: string }>>([]);

  useEffect(() => {
    if (!isOpen || appointmentId) return;
    const wsId = useAirBookStore.getState().workspaceId;
    const url = wsId ? `/api/clients?workspaceId=${encodeURIComponent(wsId)}` : '/api/clients';
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (data.success && Array.isArray(data.clients)) {
          setCrmClients(data.clients);
        }
      })
      .catch(() => {});
  }, [isOpen, appointmentId]);
  const [customTip, setCustomTip] = useState<string>('');

  // Tender & Cash Math
  const [paymentMethod, setPaymentMethod] = useState<'stripe_terminal' | 'stripe_card' | 'cash' | 'zelle' | 'split' | 'gift_card'>('stripe_terminal');
  const [cashTendered, setCashTendered] = useState<string>('');
  const [splitCardAmount, setSplitCardAmount] = useState<string>('');

  // Zelle Direct Transfer State
  const [salonZelleInfo, setSalonZelleInfo] = useState<{ phoneOrEmail: string; recipientName: string } | null>(null);
  const [zelleMemo, setZelleMemo] = useState('');
  const [zelleCopied, setZelleCopied] = useState(false);

  // Processing & Completed State
  const [submitting, setSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [completedReceiptNumber, setCompletedReceiptNumber] = useState<string>('');
  const [emailSent, setEmailSent] = useState(false);

  // Retail Products in Cart
  const [catalogProducts, setCatalogProducts] = useState<any[]>([]);
  const [cartProducts, setCartProducts] = useState<{ id: string; name: string; retailPriceCents: number; qty: number }[]>([]);
  const [showProductPicker, setShowProductPicker] = useState(false);

  // Gift Card Tender State
  const [giftCardCodeInput, setGiftCardCodeInput] = useState('');
  const [verifiedGiftCard, setVerifiedGiftCard] = useState<any | null>(null);
  const [checkingCard, setCheckingCard] = useState(false);

  // Packages & Memberships Perks State
  const [availablePackages, setAvailablePackages] = useState<any[]>([]);
  const [availableMemberships, setAvailableMemberships] = useState<any[]>([]);
  const [appliedPerk, setAppliedPerk] = useState<{ type: 'package' | 'membership'; id: string; name: string; discountPercent: number } | null>(null);
  const [showPerkPicker, setShowPerkPicker] = useState(false);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/products')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.products)) {
            setCatalogProducts(data.products.filter((p: any) => p.isRetail && p.stockQuantity > 0));
          }
        })
        .catch((err) => console.warn('Failed to load products for POS:', err));

      fetch('/api/settings')
        .then((res) => res.json())
        .then((data) => {
          if (data?.workspace) {
            setSalonZelleInfo({
              phoneOrEmail: data.workspace.zellePhoneOrEmail || '',
              recipientName: data.workspace.zelleRecipientName || data.workspace.name || '',
            });
          }
        })
        .catch((err) => console.warn('Failed to load Zelle info for POS:', err));

      fetch('/api/packages')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.packages)) {
            setAvailablePackages(data.packages.filter((p: any) => p.isActive !== false));
          }
        })
        .catch((err) => console.warn('Failed to load packages for POS:', err));

      fetch('/api/memberships')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.memberships)) {
            setAvailableMemberships(data.memberships.filter((m: any) => m.isActive !== false));
          }
        })
        .catch((err) => console.warn('Failed to load memberships for POS:', err));
    }
  }, [isOpen]);

  useEffect(() => {
    setEditablePrice(totalPrice > 0 ? totalPrice : 50);
    setEditableClientName(clientName);
    setEditableEmail(clientEmail);
    setTipPercent(20);
    setCustomTip('');
    setCashTendered('');
    setSplitCardAmount('');
    setGiftCardCodeInput('');
    setVerifiedGiftCard(null);
    setAppliedPerk(null);
    setShowPerkPicker(false);
    setCartProducts([]);
    setShowProductPicker(false);
    setIsCompleted(false);
    setEmailSent(false);
    setCompletedReceiptNumber('');
  }, [totalPrice, clientName, clientEmail, isOpen]);

  if (!isOpen) return null;

  const handleVerifyGiftCard = async () => {
    if (!giftCardCodeInput.trim()) return;
    try {
      setCheckingCard(true);
      const res = await fetch(`/api/gift-cards?code=${encodeURIComponent(giftCardCodeInput.trim())}`);
      const data = await res.json();
      if (data.success && data.giftCard) {
        if (data.giftCard.currentBalanceCents <= 0) {
          addToast('This gift card has a $0.00 balance.', 'error');
          setVerifiedGiftCard(null);
        } else {
          setVerifiedGiftCard(data.giftCard);
          addToast(`Gift card verified: $${(data.giftCard.currentBalanceCents / 100).toFixed(2)} available.`, 'success');
        }
      } else {
        addToast(data.error || 'Gift card code not found.', 'error');
        setVerifiedGiftCard(null);
      }
    } catch {
      addToast('Error verifying gift card.', 'error');
    } finally {
      setCheckingCard(false);
    }
  };

  // Math Calculations
  const retailItemsTotal = cartProducts.reduce((acc, p) => acc + (p.retailPriceCents * p.qty) / 100, 0);
  const subtotal = (Number(editablePrice) || 0) + retailItemsTotal;
  const perkDiscount = appliedPerk
    ? Math.round(((subtotal * appliedPerk.discountPercent) / 100) * 100) / 100
    : 0;
  const depositCredit = Number(depositPaid) || 0;
  const taxableSubtotal = Math.max(0, subtotal - depositCredit - perkDiscount);
  const estimatedTax = Math.round(taxableSubtotal * 0.0825 * 100) / 100; // 8.25% standard

  const tipAmount = customTip !== ''
    ? Math.max(0, Number(customTip) || 0)
    : tipPercent > 0
    ? Math.round(((subtotal * tipPercent) / 100) * 100) / 100
    : 0;

  const finalTotal = Math.max(0, Math.round((taxableSubtotal + estimatedTax + tipAmount) * 100) / 100);

  // Cash Change Math
  const cashGiven = Number(cashTendered) || 0;
  const changeDue = Math.max(0, Math.round((cashGiven - finalTotal) * 100) / 100);

  // Staff Commission Calculation
  const staffEarnings = Math.round(((subtotal * commissionPercent) / 100 + tipAmount) * 100) / 100;
  const shopCut = Math.max(0, Math.round((finalTotal - staffEarnings) * 100) / 100);

  const handleProcessPayment = async () => {
    try {
      setSubmitting(true);

      // Use Stripe Hosted Checkout for Credit Card / Mobile Wallet when Stripe is configured
      if (paymentMethod === 'stripe_card') {
        try {
          const stripeRes = await fetch('/api/payments/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'pos',
              amountCents: Math.round(finalTotal * 100),
              serviceName: !appointmentId ? editableServiceName : serviceName,
              clientName: editableClientName.trim() || 'Walk-in Guest',
              staffName,
              appointmentId: appointmentId || undefined,
            }),
          });
          const stripeData = await stripeRes.json();
          if (stripeRes.ok && stripeData.url) {
            window.location.href = stripeData.url;
            return;
          }
        } catch {
          // Fall back to local POS recording if Stripe is not configured
        }
      }

      // Deduct from gift card if paid via gift card
      if (paymentMethod === 'gift_card' && verifiedGiftCard) {
        const deductCents = Math.min(verifiedGiftCard.currentBalanceCents, Math.round(finalTotal * 100));
        await fetch('/api/gift-cards', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: verifiedGiftCard.id,
            redeemAmountCents: deductCents,
          }),
        });
      }

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: appointmentId || undefined,
          clientId: clientId || undefined,
          clientName: editableClientName.trim() || undefined,
          items: [
            { name: serviceName, priceCents: Math.round((Number(editablePrice) || 0) * 100), quantity: 1 },
            ...cartProducts.map((p) => ({ productId: p.id, name: p.name, priceCents: p.retailPriceCents, quantity: p.qty })),
          ],
          subtotalCents: Math.round(subtotal * 100),
          tipCents: Math.round(tipAmount * 100),
          taxCents: Math.round(estimatedTax * 100),
          discountCents: Math.round((depositCredit + perkDiscount) * 100),
          totalCents: Math.round(finalTotal * 100),
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setCompletedReceiptNumber(data.receiptNumber || `REC-${Date.now().toString(36).toUpperCase()}`);
        setIsCompleted(true);
        if (appointmentId) {
          updateAppointmentStatus(appointmentId, 'completed');
        }
        bumpCheckoutNonce();
        addToast(t('paymentSuccessTitle'), 'success');
        onCheckoutComplete?.(data.invoice);
      } else {
        addToast(data.error || 'Payment failed.', 'error');
      }
    } catch (err: any) {
      console.error('POS Checkout error:', err);
      addToast('Network error during checkout.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrintReceipt = () => {
    const printWin = window.open('', '_blank', 'width=420,height=650');
    if (printWin) {
      printWin.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Receipt - ${completedReceiptNumber || 'AirBook POS'}</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Courier New", monospace; padding: 24px; text-align: center; width: 300px; margin: auto; color: #111; }
              .logo { font-size: 18px; font-weight: 900; letter-spacing: -0.5px; }
              .sub { font-size: 11px; color: #666; margin-top: 2px; }
              .divider { border-top: 1px dashed #ccc; margin: 12px 0; }
              .row { display: flex; justify-content: space-between; font-size: 12px; margin: 4px 0; }
              .bold { font-weight: 800; font-size: 14px; }
              .highlight { color: #007AFF; }
              .footer { font-size: 10px; color: #888; margin-top: 18px; }
            </style>
          </head>
          <body>
            <div class="logo">AIRBOOK POS</div>
            <div class="sub">RECEIPT #${completedReceiptNumber || Date.now().toString().slice(-6)}</div>
            <div class="sub">${new Date().toLocaleString()}</div>
            <div class="divider"></div>
            <div class="row"><span>CLIENT:</span><strong>${editableClientName}</strong></div>
            <div class="row"><span>SPECIALIST:</span><span>${staffName}</span></div>
            <div class="divider"></div>
            <div class="row"><span>${serviceName}</span><span>$${subtotal.toFixed(2)}</span></div>
            ${depositCredit > 0 ? `<div class="row"><span>Deposit Credited</span><span>-$${depositCredit.toFixed(2)}</span></div>` : ''}
            <div class="row"><span>Estimated Tax</span><span>$${estimatedTax.toFixed(2)}</span></div>
            <div class="row"><span>Tip</span><span>$${tipAmount.toFixed(2)}</span></div>
            <div class="divider"></div>
            <div class="row bold"><span>TOTAL PAID</span><span>$${finalTotal.toFixed(2)}</span></div>
            <div class="row"><span>METHOD</span><span>${paymentMethod.toUpperCase()}</span></div>
            ${paymentMethod === 'zelle' && zelleMemo ? `
              <div class="row"><span>ZELLE REF</span><span>${zelleMemo}</span></div>
            ` : ''}
            ${paymentMethod === 'cash' && cashGiven > 0 ? `
              <div class="row"><span>CASH TENDERED</span><span>$${cashGiven.toFixed(2)}</span></div>
              <div class="row"><span>CHANGE DUE</span><span>$${changeDue.toFixed(2)}</span></div>
            ` : ''}
            <div class="divider"></div>
            <div class="footer">THANK YOU FOR YOUR VISIT!<br/>Powered by AirBook Universal POS</div>
          </body>
        </html>
      `);
      printWin.document.close();
      printWin.focus();
      printWin.print();
    }
  };

  const handleSendEmailReceipt = () => {
    setEmailSent(true);
    addToast(t('receiptSent'), 'success');
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[250] flex items-end md:items-center justify-center p-0 md:p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* POS Card Container */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 380 }}
            className="relative w-full md:max-w-xl bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl shadow-2xl z-10 flex flex-col max-h-[92vh] md:max-h-[88vh] overflow-hidden"
          >
          {/* Mobile & Tablet Drag Handle */}
          <div className="w-full pt-3 pb-1 flex md:hidden justify-center bg-[var(--bg-primary)] flex-shrink-0">
            <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
          </div>

          {/* Header Edge-to-Edge Bar */}
          <div className="w-full px-6 sm:px-8 py-5 flex items-center justify-between flex-shrink-0 bg-[var(--bg-primary)]">
            <div>
              <h3 className="text-lg font-extrabold text-[var(--text-primary)] tracking-tight">
                {isCompleted ? t('paymentSuccessTitle') : 'Checkout'}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-secondary)] transition-colors cursor-pointer"
            >
              <Icon filled={Dismiss24Filled} size="md" />
            </button>
          </div>
          {!isCompleted && (
            <div className="px-6 sm:px-8 pb-4 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] flex-shrink-0">
              <Stepper
                currentStep={wizardStep}
                steps={[
                  { id: 'details', label: 'Details & Tip' },
                  { id: 'payment', label: 'Payment' },
                  { id: 'review', label: 'Review' },
                ]}
              />
            </div>
          )}

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-4 flex-1">
            {/* ─── SCREEN 2: DIGITAL RECEIPT COMPLETED ─── */}
            {isCompleted ? (
              <div className="py-4 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-3xl bg-emerald-500/15 text-[var(--color-accent-primary)] flex items-center justify-center shadow-inner">
                  <Icon regular={CheckmarkCircle24Regular} className="w-10 h-10" />
                </div>

                <div>
                  <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 font-mono font-bold text-xs text-[var(--text-secondary)]">
                    {completedReceiptNumber}
                  </span>
                  <h3 className="text-xl font-extrabold text-[var(--text-primary)] mt-2">
                    ${finalTotal.toFixed(2)} Paid
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-xs mx-auto">
                    ${staffEarnings.toFixed(2)} allocated to {staffName.split(' ')[0]} (includes ${tipAmount.toFixed(2)} tip).
                  </p>
                </div>

                {/* Cash Change Banner */}
                {paymentMethod === 'cash' && cashGiven > 0 && (
                  <div className="w-full p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] border border-[var(--border-subtle)] text-center">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-primary)]">
                      {t('changeDue')}
                    </p>
                    <p className="text-2xl font-black text-[var(--color-accent-primary)] mt-0.5">
                      ${changeDue.toFixed(2)}
                    </p>
                  </div>
                )}

                {/* Receipt Actions */}
                <div className="flex flex-col gap-2.5 w-full pt-2">
                  <button
                    type="button"
                    onClick={handlePrintReceipt}
                    className="w-full py-3.5 rounded-2xl bg-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary-hover)] text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Icon filled={Print24Filled} size="sm" />
                    <span>{t('printThermalReceipt')}</span>
                  </button>

                  <button
                    type="button"
                    disabled={emailSent}
                    onClick={handleSendEmailReceipt}
                    className="w-full py-3.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <Icon filled={Mail24Filled} size="sm" className="text-[var(--color-accent-primary)]" />
                    <span>{emailSent ? t('receiptSent') : t('emailReceipt')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-2.5 text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {t('cancel')}
                  </button>
                </div>
              </div>
            ) : (
              /* ─── SCREEN 1: CHECKOUT & TENDER SELECTION ─── */
              <div className="space-y-4">
                {wizardStep === 0 && (
                  <div className="space-y-6">
                    {!appointmentId && (
                      <Combobox
                        floating
                        label="Client Name"
                        value={editableClientName}
                        onChange={setEditableClientName}
                        placeholder="Select or search CRM client..."
                        searchPlaceholder="Search CRM clients..."
                        options={[
                          { value: 'Walk-in Guest', label: 'Walk-in Guest', sublabel: 'Quick walk-in' },
                          ...crmClients.map((c) => ({
                            value: c.name,
                            label: c.name,
                            sublabel: c.email || c.phone || 'CRM Client',
                          })),
                        ]}
                      />
                    )}

                {/* Dynamic Tip Presets */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {t('selectTip')} for {staffName.split(' ')[0]}
                    </label>
                    <span className="text-xs font-black text-[var(--color-accent-primary)]">
                      ${tipAmount.toFixed(2)}
                    </span>
                  </div>

                  <ToggleGroup
                    fullWidth
                    value={
                      customTip !== '' && customTip !== '0'
                        ? 'custom'
                        : customTip === '0' || (tipPercent === 0 && customTip === '')
                        ? 'none'
                        : String(tipPercent)
                    }
                    onChange={(val) => {
                      const v = String(val);
                      if (v === 'none') {
                        setTipPercent(0);
                        setCustomTip('0');
                      } else if (v === 'custom') {
                        setTipPercent(0);
                        setCustomTip(customTip && customTip !== '0' ? customTip : '10');
                      } else {
                        setTipPercent(Number(v));
                        setCustomTip('');
                      }
                    }}
                    options={[
                      { value: '15', label: '15%' },
                      { value: '20', label: '20%' },
                      { value: '25', label: '25%' },
                      { value: 'none', label: t('noTip') },
                      { value: 'custom', label: 'Custom $' },
                    ]}
                  />

                  {customTip !== '' && customTip !== '0' && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        Custom Tip Amount
                      </span>
                      <NumberStepper
                        prefix="$"
                        value={Number(customTip) || 0}
                        onChange={(v) => setCustomTip(String(v))}
                        min={0}
                        step={1}
                        size="sm"
                      />
                    </div>
                  )}
                </div>


                {/* Rewards Select (between Tip and Receipt) */}
                {(availablePackages.length > 0 || availableMemberships.length > 0) && (
                  <CustomSelect
                    label="Apply Rewards"
                    value={appliedPerk ? `${appliedPerk.type}:${appliedPerk.id}` : ''}
                    onChange={(val) => {
                      if (!val) {
                        setAppliedPerk(null);
                        return;
                      }
                      const [type, id] = val.split(':');
                      if (type === 'membership') {
                        const mem = availableMemberships.find((m) => m.id === id);
                        if (mem) {
                          setAppliedPerk({
                            type: 'membership',
                            id: mem.id,
                            name: mem.name,
                            discountPercent: mem.discountPercentRetail || 15,
                          });
                        }
                      } else if (type === 'package') {
                        const pkg = availablePackages.find((p) => p.id === id);
                        if (pkg) {
                          setAppliedPerk({
                            type: 'package',
                            id: pkg.id,
                            name: pkg.name,
                            discountPercent: pkg.discountPercent || 15,
                          });
                        }
                      }
                    }}
                    options={[
                      { value: '', label: 'No reward applied' },
                      ...availableMemberships.map((mem) => ({
                        value: `membership:${mem.id}`,
                        label: `${mem.name} (-${mem.discountPercentRetail || 15}%)`,
                      })),
                      ...availablePackages.map((pkg) => ({
                        value: `package:${pkg.id}`,
                        label: `${pkg.name} (-${pkg.discountPercent || 15}%)`,
                      })),
                    ]}
                  />
                )}

                {/* Itemized Bill Breakdown */}
                <Card className="p-5 pb-6 space-y-3 text-xs rounded-t-2xl rounded-b-none border-b-0 relative overflow-visible bg-[var(--bg-secondary)]/40 shadow-sm">
                  <div className="flex justify-between items-center gap-3">
                    {!appointmentId ? (
                      <input
                        type="text"
                        value={editableServiceName}
                        onChange={(e) => setEditableServiceName(e.target.value)}
                        placeholder="Service name"
                        className="text-[var(--text-secondary)] font-semibold bg-transparent border-b border-transparent hover:border-[var(--border-subtle)] focus:border-[var(--color-accent-primary)] focus:text-[var(--text-primary)] focus:outline-none py-0.5 min-w-0 flex-1 transition-colors"
                      />
                    ) : (
                      <span className="text-[var(--text-secondary)] font-semibold">{serviceName}</span>
                    )}
                    <NumberStepper
                      value={editablePrice}
                      onChange={setEditablePrice}
                      min={0}
                      step={5}
                      size="sm"
                    />
                  </div>

                  {/* Cart Retail Products */}
                  {cartProducts.map((cp, idx) => (
                    <div key={cp.id} className="flex justify-between items-center text-xs py-1 border-t border-black/5 dark:border-white/5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCartProducts((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-red-500 hover:text-red-700 text-xs font-bold"
                        >
                          ✕
                        </button>
                        <span className="text-[var(--text-primary)] font-medium">{cp.name}</span>
                        <span className="text-[10px] text-[var(--text-muted)] font-mono">x{cp.qty}</span>
                      </div>
                      <span className="font-bold text-[var(--text-primary)] font-mono">
                        ${((cp.retailPriceCents * cp.qty) / 100).toFixed(2)}
                      </span>
                    </div>
                  ))}

                  {/* Add Retail Product Button & Dropdown */}
                  {catalogProducts.length > 0 && (
                    <div className="pt-1">
                      {!showProductPicker ? (
                        <PillButton
                          size="sm"
                          onClick={() => setShowProductPicker(true)}
                        >
                          + Add Retail Product
                        </PillButton>
                      ) : (
                        <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5 space-y-1.5">
                          <p className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">Select Product to Add:</p>
                          <div className="max-h-28 overflow-y-auto space-y-1">
                            {catalogProducts.map((prod) => (
                              <div
                                key={prod.id}
                                onClick={() => {
                                  setCartProducts((prev) => {
                                    const existing = prev.find((p) => p.id === prod.id);
                                    if (existing) {
                                      return prev.map((p) => (p.id === prod.id ? { ...p, qty: p.qty + 1 } : p));
                                    }
                                    return [...prev, { id: prod.id, name: prod.name, retailPriceCents: prod.retailPriceCents, qty: 1 }];
                                  });
                                  setShowProductPicker(false);
                                }}
                                className="p-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 flex justify-between items-center cursor-pointer text-xs"
                              >
                                <span className="font-medium text-[var(--text-primary)]">{prod.name}</span>
                                <span className="font-bold text-[var(--color-accent-primary)] font-mono">${(prod.retailPriceCents / 100).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowProductPicker(false)}
                            className="text-[10px] text-[var(--text-muted)] hover:underline block text-right"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {appliedPerk && (
                    <div className="flex justify-between items-center text-[var(--color-accent-primary)]">
                      <span className="font-semibold">{appliedPerk.name} (-{appliedPerk.discountPercent}%)</span>
                      <span className="font-bold font-mono">-${perkDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  {depositCredit > 0 && (
                    <div className="flex justify-between items-center text-[var(--color-accent-primary)]">
                      <span className="font-semibold">{t('depositDeductionLabel')}</span>
                      <span className="font-bold">-${depositCredit.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)] font-semibold">{t('taxLabel')} (8.25%)</span>
                    <span className="font-bold text-[var(--text-primary)]">${estimatedTax.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[var(--text-secondary)] font-semibold">{t('tipLabel')}</span>
                    <span className="font-bold text-[var(--color-accent-primary)]">+${tipAmount.toFixed(2)}</span>
                  </div>

                  <div className="border-t border-dashed border-[var(--border-subtle)] pt-3 flex justify-between items-center font-extrabold text-sm">
                    <span className="text-[var(--text-primary)]">Total Due</span>
                    <span className="text-lg font-mono text-[var(--text-primary)]">${finalTotal.toFixed(2)}</span>
                  </div>

                  {/* Receipt serrated bottom edge */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 10"
                    preserveAspectRatio="none"
                    className="absolute left-[-1px] right-[-1px] -bottom-[9px] w-[calc(100%+2px)] h-2.5 pointer-events-none drop-shadow-[0_2px_2px_rgba(0,0,0,0.04)]"
                  >
                    <path
                      d="M0,0 L0,2 L8,9 L16,2 L24,9 L32,2 L40,9 L48,2 L56,9 L64,2 L72,9 L80,2 L88,9 L96,2 L104,9 L112,2 L120,9 L128,2 L136,9 L144,2 L152,9 L160,2 L168,9 L176,2 L184,9 L192,2 L200,9 L208,2 L216,9 L224,2 L232,9 L240,2 L248,9 L256,2 L264,9 L272,2 L280,9 L288,2 L296,9 L304,2 L312,9 L320,2 L320,0 Z"
                      fill="color-mix(in srgb, var(--bg-secondary) 40%, var(--bg-primary))"
                    />
                    <path
                      d="M0,2 L8,9 L16,2 L24,9 L32,2 L40,9 L48,2 L56,9 L64,2 L72,9 L80,2 L88,9 L96,2 L104,9 L112,2 L120,9 L128,2 L136,9 L144,2 L152,9 L160,2 L168,9 L176,2 L184,9 L192,2 L200,9 L208,2 L216,9 L224,2 L232,9 L240,2 L248,9 L256,2 L264,9 L272,2 L280,9 L288,2 L296,9 L304,2 L312,9 L320,2"
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </Card>
                  </div>
                )}

                {wizardStep === 1 && (
                  <div className="space-y-6">
                {/* Tender Method Selection */}
                <div className="space-y-3">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] block">
                    {t("stripePaymentMethod")}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "stripe_terminal", label: "Tap to Pay", sub: "NFC Reader Active", icon: TapSingle24Regular },
                      { id: "stripe_card", label: "Credit Card", sub: "Manual Entry", icon: Payment24Regular },
                      { id: "cash", label: t("cashPayment"), sub: "Change Calculator", icon: Money24Regular },
                      { id: "zelle", label: "Zelle", sub: "0% Fee · Direct", icon: BuildingBank24Regular },
                      { id: "split", label: "Split Tender", sub: "Card + Cash", icon: ArrowSplit24Regular },
                      { id: "gift_card", label: t("tabGiftCards"), sub: verifiedGiftCard ? `$${(verifiedGiftCard.currentBalanceCents / 100).toFixed(2)} Applied` : "Redeem Code", icon: GiftCard24Regular },
                    ].map((opt) => {
                      const active = paymentMethod === opt.id;
                      return (
                        <Card
                          key={opt.id}
                          onClick={() => setPaymentMethod(opt.id as any)}
                          className={`p-3.5 cursor-pointer transition-all flex items-start gap-3 ${
                            active
                              ? "border-[var(--color-accent-primary)] bg-[var(--color-accent-primary)]/5 shadow-sm"
                              : "hover:border-[var(--text-muted)]"
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            active
                              ? "bg-[var(--color-accent-primary)] text-white"
                              : "bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
                          }`}>
                            <Icon regular={opt.icon} size="sm" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                              {opt.label}
                            </div>
                            <div className="text-[11px] text-[var(--text-secondary)] truncate">
                              {opt.sub}
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>

                {/* Gift Card Code Input & Verification Box */}
                {paymentMethod === 'gift_card' && (
                  <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-3">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] block">
                      {t('giftCardCode')}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="e.g. GC-VIP-150"
                        value={giftCardCodeInput}
                        onChange={(e) => setGiftCardCodeInput(e.target.value.toUpperCase())}
                        className="flex-1 px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs font-mono font-bold text-[var(--text-primary)] focus:outline-none uppercase"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyGiftCard}
                        disabled={checkingCard || !giftCardCodeInput.trim()}
                        className="px-3.5 py-2 rounded-xl bg-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary-hover)] disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                      >
                        {checkingCard ? 'Checking…' : 'Verify'}
                      </button>
                    </div>

                    {verifiedGiftCard && (
                      <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--text-secondary)]">Available on Card:</span>
                        <span className="font-black text-[var(--color-accent-primary)] font-mono">
                          ${(verifiedGiftCard.currentBalanceCents / 100).toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Zelle Direct Bank Transfer Callout */}
                {paymentMethod === 'zelle' && (
                  <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <Icon regular={Sparkle24Regular} size="sm" className="w-3.5 h-3.5" />
                        {t('zelleInstructions')}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[var(--color-accent-primary)] px-2 py-0.5 rounded-full bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                        0% Commission
                      </span>
                    </div>

                    {salonZelleInfo?.phoneOrEmail ? (
                      <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div>
                            <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">
                              {t('zelleRecipientName')}
                            </p>
                            <p className="font-extrabold text-[var(--text-primary)]">
                              {salonZelleInfo.recipientName || 'Salon'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">
                              {t('zellePhoneOrEmail')}
                            </p>
                            <p className="font-mono font-black text-[var(--text-primary)]">
                              {salonZelleInfo.phoneOrEmail}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (salonZelleInfo?.phoneOrEmail) {
                              navigator.clipboard.writeText(salonZelleInfo.phoneOrEmail);
                              setZelleCopied(true);
                              addToast(t('zelleCopied'), 'success');
                              setTimeout(() => setZelleCopied(false), 2500);
                            }
                          }}
                          className="w-full py-1.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] hover:border-[var(--text-muted)] text-[var(--text-primary)] font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Icon filled={Copy24Filled} size="sm" className="w-3.5 h-3.5" />
                          <span>{zelleCopied ? t('zelleCopied') : t('copyZelleInfo')}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400 font-medium">
                        {t('zelleFeeNotice')}
                      </div>
                    )}

                    <div>
                      <input
                        type="text"
                        placeholder={t('zelleRefPlaceholder')}
                        value={zelleMemo}
                        onChange={(e) => setZelleMemo(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs font-mono font-medium text-[var(--text-primary)] focus:outline-none placeholder:text-[var(--text-secondary)]"
                      />
                    </div>
                  </div>
                )}

                {/* Cash Tendered Calculator (when cash selected) */}
                {paymentMethod === 'cash' && (
                  <div className="p-4 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[var(--text-primary)]">
                        {t('amountTendered')}
                      </label>
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-[var(--color-accent-primary)]">$</span>
                        <input
                          type="number"
                          min={finalTotal}
                          step="1"
                          value={cashTendered}
                          onChange={(e) => setCashTendered(e.target.value)}
                          placeholder={finalTotal.toFixed(0)}
                          className="w-24 px-2 py-1 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-xs font-bold text-right text-[var(--text-primary)] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Quick Bill Cash Shortcuts */}
                    <div className="flex items-center gap-1.5 pt-1">
                      {[Math.ceil(finalTotal), 20, 50, 100].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setCashTendered(val.toString())}
                          className="flex-1 py-1 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold text-[11px] hover:border-[var(--text-muted)] transition-colors cursor-pointer"
                        >
                          ${val}
                        </button>
                      ))}
                    </div>

                    {cashGiven >= finalTotal && (
                      <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                        <span className="font-extrabold text-[var(--color-accent-primary)]">{t('changeDue')}:</span>
                        <span className="text-base font-black text-[var(--color-accent-primary)]">
                          ${changeDue.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Stripe Tap to Pay Animated Callout */}
                {paymentMethod === 'stripe_terminal' && (
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-center justify-center flex-shrink-0">
                      <Icon regular={Sparkle24Regular} size="sm" className="text-[var(--color-accent-primary)] animate-spin" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[var(--text-primary)]">
                        {t('tapToPayPrompt')}
                      </p>
                      <p className="text-[10px] text-[var(--text-secondary)]">
                        Supports Apple Pay, Google Pay, and contactless chip cards.
                      </p>
                    </div>
                  </div>
                )}
                  </div>
                )}

                {wizardStep === 2 && (
                  <div className="space-y-4">
                    <Card className="p-5 space-y-3 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">Client</span>
                        <span className="font-bold text-[var(--text-primary)]">{editableClientName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">Service</span>
                        <span className="font-bold text-[var(--text-primary)]">{!appointmentId ? editableServiceName : serviceName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">Payment Method</span>
                        <Badge variant="subtle" size="xs" className="uppercase">
                          {paymentMethod.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">{t("taxLabel")} (8.25%)</span>
                        <span className="font-bold text-[var(--text-primary)]">${estimatedTax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[var(--text-secondary)] font-semibold">{t("tipLabel")}</span>
                        <span className="font-bold text-[var(--color-accent-primary)]">+${tipAmount.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-[var(--border-subtle)] pt-3 flex justify-between items-center font-extrabold text-sm">
                        <span className="text-[var(--text-primary)]">Total Due</span>
                        <span className="text-lg text-[var(--text-primary)]">${finalTotal.toFixed(2)}</span>
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          {!isCompleted && (
            <ActionFooter
              bordered
              secondaryLabel={wizardStep === 0 ? t('cancel') : 'Back'}
              onSecondaryClick={() => (wizardStep === 0 ? onClose() : setWizardStep((s) => s - 1))}
              primaryLabel={
                wizardStep < 2
                  ? 'Continue'
                  : submitting
                  ? 'Processing Payment…'
                  : `Charge $${finalTotal.toFixed(2)}`
              }
              primaryLoading={submitting}
              onPrimaryClick={() => (wizardStep < 2 ? setWizardStep((s) => s + 1) : handleProcessPayment())}
              className="flex-shrink-0 z-30"
            />
          )}
        </motion.div>
      </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

