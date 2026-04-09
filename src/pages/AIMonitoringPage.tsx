import React, { useEffect, useState } from 'react';
import { adminService } from '../services/api';
import { AIUsage } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Cpu, Zap, CheckCircle, AlertTriangle, DollarSign, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export const AIMonitoringPage: React.FC = () => {
  const [usage, setUsage] = useState<AIUsage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const data = await adminService.getAIUsage();
        setUsage(data as AIUsage);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsage();
  }, []);

  if (isLoading) return <div className="flex items-center justify-center h-full">Loading...</div>;

  const models = [
    { 
      name: 'GPT Vision', 
      requests: usage?.gptVision.requests, 
      success: usage?.gptVision.successRate, 
      cost: usage?.gptVision.cost,
      icon: Cpu,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    { 
      name: 'Gemini Simulation', 
      requests: usage?.gemini.requests, 
      success: usage?.gemini.successRate, 
      cost: usage?.gemini.cost,
      icon: Zap,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Monitoring Panel</h1>
        <p className="text-gray-500">Track model performance, costs, and usage trends</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model) => (
          <Card key={model.name} className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", model.bg)}>
                  <model.icon className={cn("w-5 h-5", model.color)} />
                </div>
                <CardTitle className="text-lg font-bold">{model.name}</CardTitle>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-100">Healthy</Badge>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Requests</p>
                  <p className="text-xl font-bold">{model.requests?.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Success Rate</p>
                  <p className="text-xl font-bold text-green-600">{model.success}%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Est. Cost</p>
                  <p className="text-xl font-bold text-gray-900">${model.cost}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Request Volume Trends</CardTitle>
          <p className="text-sm text-gray-500">Daily AI processing activity</p>
        </CardHeader>
        <CardContent className="h-[400px] pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usage?.trends}>
              <defs>
                <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#000" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="requests" stroke="#000" strokeWidth={3} fillOpacity={1} fill="url(#colorRequests)" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-blue-50/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900">Uptime</p>
              <p className="text-2xl font-bold text-blue-900">99.98%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-amber-50/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-amber-100 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-amber-900">Latency (Avg)</p>
              <p className="text-2xl font-bold text-amber-900">1.2s</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-green-50/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-900">Efficiency</p>
              <p className="text-2xl font-bold text-green-900">+14.2%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

import { Badge } from '@/components/ui/badge';
