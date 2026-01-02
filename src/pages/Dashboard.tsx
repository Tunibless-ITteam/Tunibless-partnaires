import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Handshake, CheckCircle2, XCircle, Clock, TrendingUp } from 'lucide-react';

interface Stats {
  total: number;
  active: number;
  expired: number;
  pending: number;
}

interface Partnership {
  id: string;
  partner_name: string;
  partnership_type: string;
  status: string;
  start_date: string;
}

const Dashboard = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>({ total: 0, active: 0, expired: 0, pending: 0 });
  const [recentPartnerships, setRecentPartnerships] = useState<Partnership[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all partnerships
        const { data: partnerships, error } = await supabase
          .from('partnerships')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (partnerships) {
          setStats({
            total: partnerships.length,
            active: partnerships.filter(p => p.status === 'active').length,
            expired: partnerships.filter(p => p.status === 'expired').length,
            pending: partnerships.filter(p => p.status === 'pending_renewal').length,
          });
          setRecentPartnerships(partnerships.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    {
      title: t('totalPartnerships'),
      value: stats.total,
      icon: Handshake,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: t('activePartnerships'),
      value: stats.active,
      icon: CheckCircle2,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: t('expiredPartnerships'),
      value: stats.expired,
      icon: XCircle,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
    },
    {
      title: t('pendingRenewal'),
      value: stats.pending,
      icon: Clock,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success';
      case 'expired':
        return 'bg-destructive/10 text-destructive';
      case 'pending_renewal':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
        <p className="text-muted-foreground mt-1">{t('appDescription')}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="stat-card">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Partnerships */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            {t('recentPartnerships')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentPartnerships.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Handshake className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>{t('noPartnerships')}</p>
              <p className="text-sm">{t('addFirstPartnership')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentPartnerships.map((partnership) => (
                <div
                  key={partnership.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Handshake className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{partnership.partner_name}</p>
                      <p className="text-sm text-muted-foreground">
                        {t(partnership.partnership_type as any)}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(partnership.status)}`}>
                    {t(partnership.status as any)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
