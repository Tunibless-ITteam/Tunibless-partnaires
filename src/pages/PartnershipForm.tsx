import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft, ArrowRight, Upload, X } from 'lucide-react';

const PartnershipForm = () => {
  const { t, dir } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { id } = useParams();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    partner_name: '',
    partner_logo_url: '',
    partnership_type: 'other' as string,
    start_date: '',
    end_date: '',
    duration_months: '',
    status: 'draft' as string,
    contract_text: '',
    signature_date: '',
    notes: '',
  });

  useEffect(() => {
    if (isEditing) {
      fetchPartnership();
    }
  }, [id]);

  const fetchPartnership = async () => {
    try {
      const { data, error } = await supabase
        .from('partnerships')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      if (data) {
        setFormData({
          partner_name: data.partner_name || '',
          partner_logo_url: data.partner_logo_url || '',
          partnership_type: data.partnership_type || 'other',
          start_date: data.start_date || '',
          end_date: data.end_date || '',
          duration_months: data.duration_months?.toString() || '',
          status: data.status || 'draft',
          contract_text: data.contract_text || '',
          signature_date: data.signature_date || '',
          notes: data.notes || '',
        });
      }
    } catch (error) {
      console.error('Error fetching partnership:', error);
      toast({
        variant: 'destructive',
        title: t('errorOccurred'),
      });
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `logos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('partner-logos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('partner-logos')
        .getPublicUrl(filePath);

      setFormData({ ...formData, partner_logo_url: data.publicUrl });
    } catch (error) {
      console.error('Error uploading logo:', error);
      toast({
        variant: 'destructive',
        title: t('errorOccurred'),
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        partner_name: formData.partner_name,
        partner_logo_url: formData.partner_logo_url || null,
        partnership_type: formData.partnership_type as "financial" | "technical" | "media" | "strategic" | "educational" | "other",
        start_date: formData.start_date,
        end_date: formData.end_date || null,
        duration_months: formData.duration_months ? parseInt(formData.duration_months) : null,
        status: formData.status as "active" | "expired" | "pending_renewal" | "draft",
        contract_text: formData.contract_text || null,
        signature_date: formData.signature_date || null,
        notes: formData.notes || null,
        created_by: user?.id,
      };

      if (isEditing) {
        const { error } = await supabase
          .from('partnerships')
          .update(payload)
          .eq('id', id);

        if (error) throw error;
        toast({ title: t('partnershipUpdated') });
      } else {
        const { error } = await supabase
          .from('partnerships')
          .insert([payload]);

        if (error) throw error;
        toast({ title: t('partnershipCreated') });
      }

      navigate('/dashboard/partnerships');
    } catch (error) {
      console.error('Error saving partnership:', error);
      toast({
        variant: 'destructive',
        title: t('errorOccurred'),
      });
    } finally {
      setLoading(false);
    }
  };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard/partnerships')}>
          <BackArrow className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold">
          {isEditing ? t('edit') : t('addPartnership')}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>{t('partnershipType')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Partner Name */}
            <div className="space-y-2">
              <Label htmlFor="partner_name">{t('partnerName')} *</Label>
              <Input
                id="partner_name"
                value={formData.partner_name}
                onChange={(e) => setFormData({ ...formData, partner_name: e.target.value })}
                required
              />
            </div>

            {/* Partner Logo */}
            <div className="space-y-2">
              <Label>{t('partnerLogo')}</Label>
              {formData.partner_logo_url ? (
                <div className="relative w-32 h-32">
                  <img
                    src={formData.partner_logo_url}
                    alt="Partner logo"
                    className="w-full h-full object-contain rounded-lg border border-border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute -top-2 -end-2 h-6 w-6"
                    onClick={() => setFormData({ ...formData, partner_logo_url: '' })}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={uploading}
                  />
                  <div className="flex items-center justify-center w-32 h-32 border-2 border-dashed border-border rounded-lg hover:border-primary/50 transition-colors">
                    {uploading ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    ) : (
                      <div className="text-center">
                        <Upload className="h-6 w-6 mx-auto text-muted-foreground" />
                        <span className="text-xs text-muted-foreground mt-1">{t('uploadLogo')}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Partnership Type */}
            <div className="space-y-2">
              <Label>{t('partnershipType')} *</Label>
              <Select
                value={formData.partnership_type}
                onValueChange={(value) => setFormData({ ...formData, partnership_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="financial">{t('financial')}</SelectItem>
                  <SelectItem value="technical">{t('technical')}</SelectItem>
                  <SelectItem value="media">{t('media')}</SelectItem>
                  <SelectItem value="strategic">{t('strategic')}</SelectItem>
                  <SelectItem value="educational">{t('educational')}</SelectItem>
                  <SelectItem value="other">{t('other')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start_date">{t('startDate')} *</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end_date">{t('endDate')}</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                />
              </div>
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <Label htmlFor="duration_months">{t('durationMonths')}</Label>
              <Input
                id="duration_months"
                type="number"
                min="1"
                value={formData.duration_months}
                onChange={(e) => setFormData({ ...formData, duration_months: e.target.value })}
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label>{t('status')} *</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">{t('draft')}</SelectItem>
                  <SelectItem value="active">{t('active')}</SelectItem>
                  <SelectItem value="expired">{t('expired')}</SelectItem>
                  <SelectItem value="pending_renewal">{t('pending_renewal')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Signature Date */}
            <div className="space-y-2">
              <Label htmlFor="signature_date">{t('signatureDate')}</Label>
              <Input
                id="signature_date"
                type="date"
                value={formData.signature_date}
                onChange={(e) => setFormData({ ...formData, signature_date: e.target.value })}
              />
            </div>

            {/* Contract Text */}
            <div className="space-y-2">
              <Label htmlFor="contract_text">{t('contractText')}</Label>
              <Textarea
                id="contract_text"
                rows={6}
                value={formData.contract_text}
                onChange={(e) => setFormData({ ...formData, contract_text: e.target.value })}
                placeholder={t('contractText')}
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">{t('notes')}</Label>
              <Textarea
                id="notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('save')}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard/partnerships')}
              >
                {t('cancel')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default PartnershipForm;
