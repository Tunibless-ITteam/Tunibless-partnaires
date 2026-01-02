import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ArrowLeft, ArrowRight, Download, Printer, Heart } from 'lucide-react';
import { format } from 'date-fns';

interface Partnership {
  id: string;
  partner_name: string;
  partner_logo_url: string | null;
  partnership_type: string;
  start_date: string;
  end_date: string | null;
  duration_months: number | null;
  status: string;
  contract_text: string | null;
  signature_date: string | null;
}

const ContractView = () => {
  const { t, dir, language } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { id } = useParams();
  const contractRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [partnership, setPartnership] = useState<Partnership | null>(null);

  useEffect(() => {
    fetchPartnership();
  }, [id]);

  const fetchPartnership = async () => {
    try {
      const { data, error } = await supabase
        .from('partnerships')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setPartnership(data);
    } catch (error) {
      console.error('Error fetching partnership:', error);
      toast({
        variant: 'destructive',
        title: t('errorOccurred'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!partnership) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t('notFound')}</p>
      </div>
    );
  }

  const defaultContractText = language === 'ar'
    ? `بموجب هذا العقد، يتفق الطرفان على إقامة شراكة ${t(partnership.partnership_type as any)} بين جمعية TuniBless و${partnership.partner_name}.

تبدأ هذه الشراكة من تاريخ ${format(new Date(partnership.start_date), 'yyyy/MM/dd')}${partnership.end_date ? ` وتنتهي في ${format(new Date(partnership.end_date), 'yyyy/MM/dd')}` : ''}.

${partnership.duration_months ? `مدة الشراكة: ${partnership.duration_months} شهر` : ''}

يلتزم الطرفان بالتعاون المشترك وتحقيق الأهداف المتفق عليها في إطار هذه الشراكة.`
    : language === 'fr'
    ? `Par le présent contrat, les deux parties conviennent d'établir un partenariat ${t(partnership.partnership_type as any).toLowerCase()} entre l'association TuniBless et ${partnership.partner_name}.

Ce partenariat commence à partir du ${format(new Date(partnership.start_date), 'dd/MM/yyyy')}${partnership.end_date ? ` et se termine le ${format(new Date(partnership.end_date), 'dd/MM/yyyy')}` : ''}.

${partnership.duration_months ? `Durée du partenariat: ${partnership.duration_months} mois` : ''}

Les deux parties s'engagent à coopérer et à atteindre les objectifs convenus dans le cadre de ce partenariat.`
    : `By this contract, the two parties agree to establish a ${t(partnership.partnership_type as any).toLowerCase()} partnership between TuniBless Association and ${partnership.partner_name}.

This partnership starts from ${format(new Date(partnership.start_date), 'MM/dd/yyyy')}${partnership.end_date ? ` and ends on ${format(new Date(partnership.end_date), 'MM/dd/yyyy')}` : ''}.

${partnership.duration_months ? `Partnership duration: ${partnership.duration_months} months` : ''}

Both parties commit to cooperate and achieve the agreed objectives within this partnership.`;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard/partnerships')}>
            <BackArrow className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">{t('viewContract')}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 me-2" />
            {t('print')}
          </Button>
        </div>
      </div>

      {/* Contract Document */}
      <Card className="max-w-4xl mx-auto print:shadow-none print:border-none">
        <CardContent className="p-8 md:p-12" ref={contractRef}>
          {/* Header with Logos */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-bold">TuniBless</h2>
                <p className="text-sm text-muted-foreground">{t('appDescription')}</p>
              </div>
            </div>
            {partnership.partner_logo_url && (
              <img
                src={partnership.partner_logo_url}
                alt={partnership.partner_name}
                className="h-16 w-auto object-contain"
              />
            )}
          </div>

          {/* Contract Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">{t('contractTitle')}</h1>
            <p className="text-muted-foreground">{t('betweenParties')}</p>
          </div>

          {/* Parties */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">{t('firstParty')}</h3>
              <p className="text-lg font-bold">TuniBless</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">{t('secondParty')}</h3>
              <p className="text-lg font-bold">{partnership.partner_name}</p>
            </div>
          </div>

          {/* Contract Details */}
          <div className="mb-8">
            <h3 className="font-semibold mb-4">{t('contractTerms')}</h3>
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-wrap leading-relaxed">
                {partnership.contract_text || defaultContractText}
              </p>
            </div>
          </div>

          {/* Partnership Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground">{t('partnershipType')}</p>
              <p className="font-medium">{t(partnership.partnership_type as any)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{t('startDate')}</p>
              <p className="font-medium">{format(new Date(partnership.start_date), 'yyyy-MM-dd')}</p>
            </div>
            {partnership.end_date && (
              <div>
                <p className="text-sm text-muted-foreground">{t('endDate')}</p>
                <p className="font-medium">{format(new Date(partnership.end_date), 'yyyy-MM-dd')}</p>
              </div>
            )}
            {partnership.duration_months && (
              <div>
                <p className="text-sm text-muted-foreground">{t('duration')}</p>
                <p className="font-medium">{partnership.duration_months} {language === 'ar' ? 'شهر' : language === 'fr' ? 'mois' : 'months'}</p>
              </div>
            )}
          </div>

          {/* Signatures */}
          <div className="border-t border-border pt-8">
            <h3 className="font-semibold mb-6 text-center">{t('signatures')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="h-24 border-b border-dashed border-border mb-2"></div>
                <p className="font-medium">TuniBless</p>
                {partnership.signature_date && (
                  <p className="text-sm text-muted-foreground">
                    {t('date')}: {format(new Date(partnership.signature_date), 'yyyy-MM-dd')}
                  </p>
                )}
              </div>
              <div className="text-center">
                <div className="h-24 border-b border-dashed border-border mb-2"></div>
                <p className="font-medium">{partnership.partner_name}</p>
                {partnership.signature_date && (
                  <p className="text-sm text-muted-foreground">
                    {t('date')}: {format(new Date(partnership.signature_date), 'yyyy-MM-dd')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContractView;
