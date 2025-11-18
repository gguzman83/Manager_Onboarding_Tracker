import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar, Package, FileText, CheckCircle2, Clock, Truck } from "lucide-react";

interface OnboardingData {
  firstName: string;
  lastName: string;
  employeeType: string;
  startDate: string;
  daysUntilStart: number;
  hardwareStatus: string;
  trackingNumber: string;
  estimatedDelivery: string;
  onboardingStage: string;
  completionPercentage: number;
}

const mockOnboardingData: Record<string, OnboardingData> = {
  "john smith": {
    firstName: "John",
    lastName: "Smith",
    employeeType: "FTE",
    startDate: "February 3, 2025",
    daysUntilStart: 12,
    hardwareStatus: "In Transit",
    trackingNumber: "1Z999AA10123456784",
    estimatedDelivery: "January 28, 2025",
    onboardingStage: "Equipment Setup",
    completionPercentage: 65
  },
  "sarah johnson": {
    firstName: "Sarah",
    lastName: "Johnson",
    employeeType: "OSP",
    startDate: "January 27, 2025",
    daysUntilStart: 5,
    hardwareStatus: "Delivered",
    trackingNumber: "1Z999AA10123456785",
    estimatedDelivery: "Delivered on January 20, 2025",
    onboardingStage: "Pre-boarding Documents",
    completionPercentage: 85
  },
  "michael chen": {
    firstName: "Michael",
    lastName: "Chen",
    employeeType: "CW",
    startDate: "February 10, 2025",
    daysUntilStart: 19,
    hardwareStatus: "Preparing Shipment",
    trackingNumber: "Pending",
    estimatedDelivery: "Expected January 30, 2025",
    onboardingStage: "Background Check",
    completionPercentage: 45
  }
};

export default function Index() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName.toLowerCase().trim()} ${lastName.toLowerCase().trim()}`;
    const data = mockOnboardingData[fullName];
    
    if (data) {
      setOnboardingData(data);
      setNotFound(false);
    } else {
      setOnboardingData(null);
      setNotFound(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <CheckCircle2 className="w-4 h-4" />
            Manager Portal
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Onboarding Progress
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Tracking Portal
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track real-time onboarding progress for your FTE, OSP, and CW employees. 
            Get instant updates on start dates, hardware delivery, and documentation status.
          </p>
        </div>

        {/* Search Portal */}
        <Card className="max-w-2xl mx-auto shadow-xl border-0 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-2xl">Check Onboarding Status</CardTitle>
            <CardDescription>
              Enter the employee's name to view their onboarding progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="Enter first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="border-gray-300"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Enter last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="border-gray-300"
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                size="lg"
              >
                View Progress
              </Button>
            </form>

            {notFound && (
              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 text-sm">
                  No onboarding record found. Please verify the name and try again.
                  <span className="block mt-2 text-xs text-amber-600">
                    Demo users: John Smith, Sarah Johnson, Michael Chen
                  </span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        {onboardingData && (
          <div className="max-w-5xl mx-auto mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Employee Overview */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl text-white">
                      {onboardingData.firstName} {onboardingData.lastName}
                    </CardTitle>
                    <CardDescription className="text-indigo-100 text-lg mt-2">
                      Employee Type: {onboardingData.employeeType}
                    </CardDescription>
                  </div>
                  <Badge className="bg-white text-indigo-600 hover:bg-white text-lg px-4 py-2">
                    {onboardingData.completionPercentage}% Complete
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-white/20 rounded-lg p-1 mb-2">
                  <div 
                    className="bg-white rounded h-3 transition-all duration-500"
                    style={{ width: `${onboardingData.completionPercentage}%` }}
                  />
                </div>
                <p className="text-indigo-100 text-sm">
                  Current Stage: {onboardingData.onboardingStage}
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Start Date Info */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-100 rounded-lg">
                      <Calendar className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <CardTitle>Official Start Date</CardTitle>
                      <CardDescription>When the employee begins</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-900 mb-2">
                    {onboardingData.startDate}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{onboardingData.daysUntilStart} days until start</span>
                  </div>
                </CardContent>
              </Card>

              {/* Hardware Tracking */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Package className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <CardTitle>Hardware Status</CardTitle>
                      <CardDescription>Laptop delivery tracking</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="w-5 h-5 text-gray-500" />
                      <span className="font-semibold text-gray-900">
                        {onboardingData.hardwareStatus}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Tracking: <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                        {onboardingData.trackingNumber}
                      </code>
                    </p>
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-sm text-gray-600">
                      {onboardingData.estimatedDelivery}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Documentation */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <FileText className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle>Onboarding Resources</CardTitle>
                    <CardDescription>
                      Complete documentation and guides for the onboarding process
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <a 
                    href="#" 
                    className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg hover:shadow-md transition-shadow border border-indigo-100"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">Manager Guide</h4>
                    <p className="text-sm text-gray-600">
                      End-to-end onboarding process for managers
                    </p>
                  </a>
                  <a 
                    href="#" 
                    className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg hover:shadow-md transition-shadow border border-indigo-100"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">New Hire Checklist</h4>
                    <p className="text-sm text-gray-600">
                      Required tasks and documentation checklist
                    </p>
                  </a>
                  <a 
                    href="#" 
                    className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg hover:shadow-md transition-shadow border border-indigo-100"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">IT Setup Guide</h4>
                    <p className="text-sm text-gray-600">
                      Hardware setup and system access instructions
                    </p>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Info Cards */}
        {!onboardingData && !notFound && (
          <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="inline-flex p-4 bg-indigo-100 rounded-full mb-4">
                <Calendar className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Start Dates</h3>
              <p className="text-gray-600 text-sm">
                Monitor official start dates and countdown to employee onboarding
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex p-4 bg-purple-100 rounded-full mb-4">
                <Package className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Hardware Tracking</h3>
              <p className="text-gray-600 text-sm">
                Real-time laptop delivery status with tracking numbers
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Documentation Access</h3>
              <p className="text-gray-600 text-sm">
                Complete onboarding guides and resources in one place
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
