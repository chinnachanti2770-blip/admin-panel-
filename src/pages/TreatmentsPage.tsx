import React, { useEffect, useState } from 'react';
import { adminService } from '../services/api';
import { Treatment } from '../types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Info, DollarSign, User, Stethoscope } from 'lucide-react';
import { cn } from '@/lib/utils';

export const TreatmentsPage: React.FC = () => {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const data = await adminService.getTreatments();
        setTreatments(data as Treatment[]);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTreatments();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Treatment Monitoring</h1>
        <p className="text-gray-500">Track assigned treatments, pricing, and platform fees</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[250px]">Treatment Details</TableHead>
              <TableHead>Doctor & Patient</TableHead>
              <TableHead>Pricing Breakdown</TableHead>
              <TableHead>Final Price</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><div className="h-12 w-48 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-12 w-40 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-12 w-32 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-6 w-20 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-6 w-20 bg-gray-100 animate-pulse rounded"></div></TableCell>
                </TableRow>
              ))
            ) : (
              treatments.map((treatment) => (
                <TableRow key={treatment.id} className="hover:bg-gray-50/50 transition-colors">
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className={cn(
                          "uppercase text-[10px] font-bold",
                          treatment.type === 'custom' ? "border-purple-200 text-purple-700 bg-purple-50" : "border-blue-200 text-blue-700 bg-blue-50"
                        )}>
                          {treatment.type}
                        </Badge>
                      </div>
                      {treatment.description ? (
                        <p className="text-sm text-gray-600 line-clamp-2">{treatment.description}</p>
                      ) : (
                        <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2 py-1 rounded-md w-fit">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span className="text-[11px] font-semibold">Missing Description</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Stethoscope className="w-3 h-3" />
                        <span className="font-medium text-gray-900">{treatment.doctorName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <User className="w-3 h-3" />
                        <span>{treatment.patientName}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-gray-500">
                        <span>Doctor Set:</span>
                        <span className="font-medium text-gray-900">${treatment.doctorSetPrice}</span>
                      </div>
                      <div className="flex justify-between text-gray-500">
                        <span>Platform Fee (18%):</span>
                        <span className="font-medium text-green-600">+${treatment.platformFee}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <span className={cn(
                        "text-lg font-bold",
                        treatment.doctorSetPrice > 4000 ? "text-red-600" : "text-gray-900"
                      )}>
                        ${treatment.finalPrice}
                      </span>
                      {treatment.doctorSetPrice > 4000 && (
                        <div className="flex items-center gap-1 text-[10px] text-red-500 font-bold uppercase">
                          <Info className="w-3 h-3" />
                          Abnormal Price
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={cn(
                      "rounded-full",
                      treatment.status === 'completed' ? "bg-green-50 text-green-700 border-green-100" : "bg-blue-50 text-blue-700 border-blue-100"
                    )}>
                      {treatment.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
