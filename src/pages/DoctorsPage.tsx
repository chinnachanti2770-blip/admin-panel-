import React, { useEffect, useState } from 'react';
import { adminService } from '../services/api';
import { Doctor } from '../types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MoreHorizontal, CheckCircle2, XCircle, Ban, Search, Filter, Plus, Loader2 } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const DoctorsPage: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    qualification: '',
    clinic: '',
    location: ''
  });

  const fetchDoctors = async () => {
    setIsLoading(true);
    try {
      const data = await adminService.getDoctors();
      setDoctors(data as Doctor[]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, specialization: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await adminService.createDoctor(formData);
      if (response.success) {
        setSuccessMessage(response.message);
        setFormData({
          name: '',
          email: '',
          phone: '',
          specialization: '',
          experience: '',
          qualification: '',
          clinic: '',
          location: ''
        });
        // Refresh list
        fetchDoctors();
        // Close modal after a short delay
        setTimeout(() => {
          setIsAddModalOpen(false);
          setSuccessMessage('');
        }, 2000);
      }
    } catch (error: any) {
      setErrorMessage(error.response?.data?.message || 'Failed to add doctor. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-50 text-green-700 border-green-100 hover:bg-green-100">Active</Badge>;
      case 'pending': return <Badge className="bg-yellow-50 text-yellow-700 border-yellow-100 hover:bg-yellow-100">Pending</Badge>;
      case 'blocked': return <Badge className="bg-red-50 text-red-700 border-red-100 hover:bg-red-100">Blocked</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Management</h1>
          <p className="text-gray-500">Manage and monitor medical professionals on the platform</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search doctors..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-black/5 w-64"
            />
          </div>
          <Button variant="outline" className="rounded-xl gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl gap-2 bg-black hover:bg-gray-800">
                <Plus className="w-4 h-4" />
                Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Add New Doctor</DialogTitle>
                <DialogDescription>
                  Enter the doctor's details to create an account and send onboarding instructions.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-6 py-4">
                {successMessage && (
                  <div className="p-3 bg-green-50 text-green-700 rounded-xl border border-green-100 text-sm font-medium">
                    {successMessage}
                  </div>
                )}
                {errorMessage && (
                  <div className="p-3 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm font-medium">
                    {errorMessage}
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" name="name" placeholder="Dr. John Doe" value={formData.name} onChange={handleInputChange} required className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleInputChange} required className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleInputChange} className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization *</Label>
                    <Select onValueChange={handleSelectChange} value={formData.specialization} required>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select specialization" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                        <SelectItem value="Plastic Surgeon">Plastic Surgeon</SelectItem>
                        <SelectItem value="Cosmetologist">Cosmetologist</SelectItem>
                        <SelectItem value="Aesthetic Physician">Aesthetic Physician</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience (Years)</Label>
                    <Input id="experience" name="experience" placeholder="e.g. 10" value={formData.experience} onChange={handleInputChange} className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qualification">Qualification</Label>
                    <Input id="qualification" name="qualification" placeholder="e.g. MBBS, MD" value={formData.qualification} onChange={handleInputChange} className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clinic">Clinic Name</Label>
                    <Input id="clinic" name="clinic" placeholder="Aesthetic Clinic" value={formData.clinic} onChange={handleInputChange} className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" placeholder="City, Country" value={formData.location} onChange={handleInputChange} className="rounded-xl" />
                  </div>
                </div>
                
                <DialogFooter className="pt-4">
                  <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)} className="rounded-xl">
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting} className="rounded-xl bg-black hover:bg-gray-800 min-w-[120px]">
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="w-[300px]">Doctor</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead>Treatments</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><div className="h-10 w-40 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-6 w-20 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-6 w-24 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-6 w-16 bg-gray-100 animate-pulse rounded"></div></TableCell>
                  <TableCell><div className="h-8 w-8 bg-gray-100 animate-pulse rounded ml-auto"></div></TableCell>
                </TableRow>
              ))
            ) : (
              doctors.map((doctor) => (
                <TableRow key={doctor.id} className="hover:bg-gray-50/50 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-gray-100">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${doctor.name}`} />
                        <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{doctor.name}</p>
                        <p className="text-xs text-gray-500">Dermatologist</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(doctor.status)}</TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">{doctor.activity}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium text-gray-900">{doctor.treatmentsCount}</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-xl p-2">
                        <DropdownMenuItem className="rounded-lg gap-2 cursor-pointer">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          Approve Doctor
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg gap-2 cursor-pointer">
                          <XCircle className="w-4 h-4 text-orange-600" />
                          Reject Application
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg gap-2 cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50">
                          <Ban className="w-4 h-4" />
                          Block Account
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
