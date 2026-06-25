import DashboardLayout from "@/components/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  CircleDollarSign
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChefData } from "@/hooks/useChefData";
import { useMemo } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";

const ChefAnalytics = () => {
  const { activeOrders, loading } = useChefData();

  const analytics = useMemo(() => {
    if (!activeOrders || activeOrders.length === 0) {
      return {
        revenue: 0,
        totalOrders: 0,
        popularItems: [] as { name: string; orders: number; revenue: string }[],
      };
    }

    const totalOrders = activeOrders.length;
    const revenue = activeOrders.reduce((acc, order) => acc + Number(order.totalAmount || 0), 0);

    const itemCounts: Record<string, { orders: number, revenue: number }> = {};
    activeOrders.forEach(order => {
      order.items.forEach((item: any) => {
        if (!itemCounts[item.name]) {
          itemCounts[item.name] = { orders: 0, revenue: 0 };
        }
        itemCounts[item.name].orders += item.quantity;
        itemCounts[item.name].revenue += (item.price * item.quantity);
      });
    });

    const popularItems = Object.entries(itemCounts)
      .map(([name, data]) => ({
        name,
        orders: data.orders,
        revenue: `₦${data.revenue.toLocaleString()}`
      }))
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 4);

    return {
      revenue,
      totalOrders,
      popularItems,
    };
  }, [activeOrders]);

  return (
    <DashboardLayout role="chef">
      <div className="space-y-8">
        <PageHeader
          title="Analytics"
          subtitle="Your performance"
          action={
            <div className="flex gap-4">
              <Button variant="outline" className="border-gold/20 text-gold hover:bg-gold/5 font-bold uppercase tracking-widest px-6 h-12">
                Last 30 Days
              </Button>
              <Button disabled title="Coming soon" className="bg-white/10 text-muted-foreground font-bold uppercase tracking-widest px-6 h-12 cursor-not-allowed">
                DOWNLOAD PDF
              </Button>
            </div>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Real metrics from live order data */}
          <StatCard index={0} label="Revenue" value={`₦${analytics.revenue.toLocaleString()}`} accent="gold" icon={<CircleDollarSign />} />
          <StatCard index={1} label="Total Orders" value={analytics.totalOrders} accent="teal" icon={<ShoppingBag />} />

          {/* TODO: replace sample KPIs with real data from GET /api/vendors/me/analytics */}
          <div className="card-surface relative overflow-hidden p-5 pt-6">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold" />
            <div className="absolute top-4 right-4 text-muted-foreground/70 [&_svg]:size-4"><Users /></div>
            <div className="text-2xl font-bold text-foreground leading-none">68%</div>
            <div className="text-sm text-muted-foreground mt-1.5">Customer Return</div>
            <p className="text-xs italic text-muted-foreground/70 mt-2">(sample data)</p>
          </div>
          <div className="card-surface relative overflow-hidden p-5 pt-6">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold" />
            <div className="absolute top-4 right-4 text-muted-foreground/70 [&_svg]:size-4"><Clock /></div>
            <div className="text-2xl font-bold text-foreground leading-none">18m</div>
            <div className="text-sm text-muted-foreground mt-1.5">Avg. Prep Time</div>
            <p className="text-xs italic text-muted-foreground/70 mt-2">(sample data)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* TODO: replace placeholder with a real revenue chart wired to GET /api/vendors/me/analytics */}
          <Card className="lg:col-span-2 card-surface border border-teal h-80 relative overflow-hidden flex items-center justify-center">
            <CardContent className="text-center px-8">
              <div className="w-12 h-12 rounded-full bg-teal/10 text-teal flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={22} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Revenue chart coming soon</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                Wire to <span className="font-mono text-teal">GET /api/vendors/me/analytics</span>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-dark-surface border-gold/10">
            <CardHeader>
              <CardTitle className="text-xl font-heading font-black text-white uppercase tracking-wider">Popular Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {analytics.popularItems.length > 0 ? analytics.popularItems.map((item) => (
                <div key={item.name} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold/5 border border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-background transition-all">
                      <TrendingUp size={14} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{item.orders} orders</p>
                    </div>
                  </div>
                  <p className="text-sm font-black text-gold">{item.revenue}</p>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No orders yet to calculate popular items.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ChefAnalytics;
