import React, { useEffect, useState } from 'react';
import { adminService } from '../services/api';
import { Simulation } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X, AlertCircle, Maximize2, Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SimulationsPage: React.FC = () => {
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSimulations = async () => {
      try {
        const data = await adminService.getSimulations();
        setSimulations(data as Simulation[]);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSimulations();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Simulation Review</h1>
          <p className="text-gray-500">Approve or flag AI-generated aesthetic simulations</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl">Pending (12)</Button>
          <Button variant="outline" className="rounded-xl">Flagged (3)</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {isLoading ? (
          Array(2).fill(0).map((_, i) => (
            <Card key={i} className="border-none shadow-sm h-[500px] animate-pulse bg-gray-50"></Card>
          ))
        ) : (
          simulations.map((sim) => (
            <Card key={sim.id} className="border-none shadow-sm overflow-hidden group">
              <CardHeader className="bg-white border-b border-gray-100 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold">{sim.patientName}</CardTitle>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>Generated on {sim.date}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={cn(
                    "rounded-full",
                    sim.status === 'pending' ? "bg-yellow-50 text-yellow-700 border-yellow-100" : "bg-green-50 text-green-700 border-green-100"
                  )}>
                    {sim.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-[1px] bg-gray-100 relative">
                  <div className="relative aspect-square bg-gray-50">
                    <img 
                      src={sim.beforeImage} 
                      alt="Before" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                      Before
                    </div>
                  </div>
                  <div className="relative aspect-square bg-gray-50">
                    <img 
                      src={sim.afterImage} 
                      alt="After" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                      AI Simulation
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center z-10 border-4 border-gray-100">
                    <Maximize2 className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
                
                <div className="p-6 bg-white flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-xs font-semibold">Verify realism before approval</span>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="rounded-xl gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-100">
                      <X className="w-4 h-4" />
                      Flag
                    </Button>
                    <Button className="rounded-xl gap-2 bg-black hover:bg-gray-800">
                      <Check className="w-4 h-4" />
                      Approve Simulation
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
