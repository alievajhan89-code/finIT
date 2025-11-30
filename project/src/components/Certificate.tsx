import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Award, Download } from 'lucide-react';

interface CertificateProps {
  courseName: string;
  userName: string;
  completionDate: string;
  score: number;
}

export function Certificate({ courseName, userName, completionDate, score }: CertificateProps) {
  const handleDownload = () => {
    // In a real app, this would generate a PDF
    const certificate = document.getElementById('certificate');
    if (certificate) {
      // Simple implementation - in production use html2canvas + jsPDF
      alert('Certificate download feature. In production, this would generate a PDF certificate.');
    }
  };

  return (
    <div className="space-y-4">
      <Card id="certificate" className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-indigo-300">
        <CardContent className="p-12 text-center space-y-8">
          <div className="flex justify-center">
            <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center">
              <Award className="w-16 h-16 text-white" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl text-indigo-900">Certificate of Completion</h2>
            <p className="text-gray-600">This certifies that</p>
          </div>

          <div className="space-y-1">
            <p className="text-3xl text-indigo-900">{userName}</p>
            <div className="h-1 w-64 bg-indigo-300 mx-auto"></div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-600">has successfully completed the course</p>
            <p className="text-2xl text-indigo-800">{courseName}</p>
          </div>

          <div className="space-y-2">
            <p className="text-gray-600">with a score of</p>
            <p className="text-4xl text-green-600">{score}%</p>
          </div>

          <div className="pt-8 border-t border-indigo-300">
            <p className="text-sm text-gray-600">
              Issued on {new Date(completionDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <div className="mt-4">
              <div className="inline-block px-8 py-2 border-t-2 border-indigo-900">
                <p className="text-sm text-indigo-900">FinIT Financial Literacy Platform</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleDownload} className="w-full" size="lg">
        <Download className="h-4 w-4 mr-2" />
        Download Certificate
      </Button>
    </div>
  );
}
